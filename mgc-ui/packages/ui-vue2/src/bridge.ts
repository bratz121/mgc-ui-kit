/*
 * Мост Vue 2.7 → Vue 3: компоненты @mgc/ui-vue работают в шаблонах Vue 2.
 *
 * Как устроено:
 *   1. wrap(Компонент) возвращает обычный компонент Vue 2. Он ставит в страницу узел-держатель
 *      (display: contents — своей рамки у него нет) и рисует в нём компонент Vue 3.
 *   2. Содержимое слотов переводится из узлов Vue 2 в узлы Vue 3 (convert): теги остаются тегами,
 *      компоненты кита — компонентами кита. Разметка получается та же, что во Vue 3, поэтому работают
 *      as-child, стили вида [&>svg] и связь частей (Dialog → DialogContent).
 *   3. Чужой компонент Vue 2 внутри слота (v-btn, router-link, свой) живёт «островом» (Island):
 *      рисует его сам Vue 2, с его родителем, provide/inject, стором и роутером.
 *      Компоненты кита внутри острова получают контекст Vue 3 через provide → inject.
 *   4. Данные, прочитанные в слоте, отслеживает watcher Vue 2; изменились — перерисовывается
 *      тот компонент Vue 3, который этот слот нарисовал.
 *
 * Внутренние поля Vue 2 (componentOptions, $vnode, _setupState) стабильны: Vue 2.7 больше не развивается.
 * Спецификация: docs/10-vue2.md.
 */
import {
  camelize,
  createApp,
  createCommentVNode,
  createTextVNode,
  createVNode,
  defineComponent,
  getCurrentInstance,
  h,
  onBeforeUpdate,
  onUnmounted,
  render,
  shallowRef,
  toHandlerKey,
  toRaw,
  vShow,
  withDirectives,
  type AppContext,
  type Component,
  type ComponentInternalInstance,
  type VNode,
} from "vue"

/* eslint-disable @typescript-eslint/no-explicit-any -- узлы и экземпляры Vue 2 без типов */
type Any = any
type Props = Record<string, unknown>
type SlotFn = (props?: unknown) => Any

/** Метка на опциях компонента Vue 2: какой компонент Vue 3 он представляет. */
const KIT = "__mgcKit"
/** Ключ provide/inject Vue 2: ближайший экземпляр Vue 3. */
export const BRIDGE = "__mgcBridge"

const baseContext: AppContext = createApp({})._context

/** Контекст для корневого узла: provide ближайшего компонента Vue 3 (если кит вложен в «остров»). */
export function contextFor(parent: ComponentInternalInstance | null, idPrefix: string): AppContext {
  const base = parent ? { ...parent.appContext, provides: (parent as Any).provides } : baseContext
  // наследуем, а не копируем: у config есть геттеры, чтение которых вызывает предупреждения Vue
  return { ...base, config: Object.create(base.config, { idPrefix: { value: idPrefix } }) }
}

let roots = 0
/**
 * Префикс id своего корня. useId() Vue 3 считает с нуля в каждом корне, а у моста корень — каждый компонент:
 * без префикса id на странице повторяются, и подписи связываются с чужими полями.
 */
export const nextIdPrefix = () => `mgc${++roots}`

/* ── Пропсы, события, классы ──────────────────────────────────────────────── */

/** Имя события Vue 2 → ключ пропса Vue 3. Префиксы Vue 2: & — passive, ~ — once, ! — capture. */
function handlerKey(raw: string) {
  let name = raw
  let suffix = ""
  if (name[0] === "&") [name, suffix] = [name.slice(1), suffix + "Passive"]
  if (name[0] === "~") [name, suffix] = [name.slice(1), suffix + "Once"]
  if (name[0] === "!") [name, suffix] = [name.slice(1), suffix + "Capture"]
  return toHandlerKey(camelize(name)) + suffix
}

function addListeners(out: Props, on: Record<string, Any> | undefined) {
  for (const raw in on) {
    const value = on[raw]
    if (!value) continue
    const key = handlerKey(raw)
    // :column-filters.sync даёт два события (camelCase и через дефис) — оставляем одно
    if (key in out && raw.startsWith("update:")) continue
    const list = (Array.isArray(value) ? value : [value]) as ((...a: unknown[]) => unknown)[]
    // наружу отдаём исходные объекты, а не Proxy из Vue 3
    const fns = list.map((fn) => (...args: unknown[]) => fn(...args.map((a) => toRaw(a))))
    out[key] = key in out ? [out[key], ...fns].flat() : fns.length === 1 ? fns[0] : fns
  }
}

/** Массивы Vue 2 меняют на месте (push, splice) — Vue 3 такого не видит, поэтому передаём копию. */
const snapshot = (value: unknown) => (Array.isArray(value) && !Object.isFrozen(value) ? value.slice() : value)

function commonProps(v: Any): Props {
  const d = v.data ?? {}
  const out: Props = {}
  for (const k in d.attrs) if (k !== "slot") out[k] = d.attrs[k]
  if (d.staticClass || d.class) out.class = [d.staticClass, d.class]
  if (d.staticStyle || d.style) out.style = [d.staticStyle, d.style]
  const scopeId = v.fnScopeId ?? v.context?.$options?._scopeId
  if (scopeId) out[scopeId] = ""
  if (v.key !== undefined) out.key = v.key
  return out
}

/* ── ref Vue 2 ────────────────────────────────────────────────────────────── */

function setRef(v: Any, value: unknown, previous?: unknown) {
  const name = v.data?.ref
  const ctx = v.context
  if (name == null || !ctx) return
  const put = (get: () => Any, set: (x: unknown) => void) => {
    if (v.data.refInFor) {
      const list = Array.isArray(get()) ? get().filter((x: unknown) => x !== previous) : []
      if (value && !list.includes(value)) list.push(value)
      set(list)
    } else if (value || get() === previous) set(value)
  }
  if (typeof name === "object" && name && "value" in name) return put(() => name.value, (x) => (name.value = x))
  if (typeof name === "function") return name(value)
  put(() => ctx.$refs[name], (x) => (ctx.$refs[name] = x))
  const setup = ctx._setupState
  if (setup && Object.prototype.hasOwnProperty.call(setup, name)) {
    const target = setup[name]
    const isRef = target && target.__v_isRef
    put(
      () => (isRef ? target.value : target),
      (x) => (isRef ? (target.value = x) : (setup[name] = x))
    )
  }
}

/* ── Директивы Vue 2 на обычных тегах (v-model у <input>, свои директивы) ──── */

function directivesOf(v: Any) {
  const list = (v.data?.directives ?? []).filter((d: Any) => d.name !== "show")
  return list
    .map((d: Any) => {
      const all = v.context?.$options?.directives ?? {}
      const def = d.def ?? all[d.name] ?? all[camelize(d.name)]
      return { binding: { modifiers: {}, ...d, def }, def: typeof def === "function" ? { bind: def, update: def } : def }
    })
    .filter((d: Any) => d.def)
}

function callHooks(hook: string, el: Element, v: Any, old: Any) {
  const before = old ? directivesOf(old) : []
  for (const { binding, def } of directivesOf(v)) {
    const prev = before.find((b: Any) => b.binding.rawName === binding.rawName)
    if (prev) Object.assign(binding, { oldValue: prev.binding.value, oldArg: prev.binding.arg })
    def[hook]?.(el, binding, v, old ?? { data: {}, context: v.context })
  }
}

/** Жизненный цикл обычного тега: ref и директивы Vue 2. */
function elementHooks(v: Any): Props {
  if (!v.data?.ref && !v.data?.directives?.length) return {}
  return {
    __v2: v,
    onVnodeBeforeMount: (n: VNode) => {
      v.elm = n.el
      callHooks("bind", n.el as Element, v, null)
    },
    onVnodeMounted: (n: VNode) => {
      setRef(v, n.el)
      callHooks("inserted", n.el as Element, v, null)
    },
    onVnodeBeforeUpdate: (n: VNode, o: VNode) => {
      v.elm = n.el ?? o.el
      callHooks("update", v.elm, v, o.props?.__v2)
    },
    onVnodeUpdated: (n: VNode, o: VNode) => {
      setRef(v, n.el, n.el)
      callHooks("componentUpdated", n.el as Element, v, o.props?.__v2)
    },
    onVnodeUnmounted: (n: VNode) => {
      callHooks("unbind", n.el as Element, v, null)
      setRef(v, undefined, n.el)
    },
  }
}

/* ── Слоты ────────────────────────────────────────────────────────────────── */

type Watch = () => void
const watches = new WeakMap<ComponentInternalInstance, Set<Watch>>()

/** Наблюдения слотов живут до следующей перерисовки того компонента Vue 3, который слот нарисовал. */
function watchesOf(inst: ComponentInternalInstance) {
  let set = watches.get(inst)
  if (!set) {
    const created = new Set<Watch>()
    const clear = () => {
      created.forEach((stop) => stop())
      created.clear()
    }
    onBeforeUpdate(clear, inst)
    onUnmounted(clear, inst)
    watches.set(inst, (set = created))
  }
  return set
}

function tracked(host: Any, fn: SlotFn) {
  return (props?: unknown): VNode[] => {
    let result: VNode[] = []
    const inst = getCurrentInstance()
    const changed = shallowRef(0)
    void changed.value // подписываем рисующий компонент
    const stop: Watch = host.$watch(
      () => {
        result = convertAll(fn(props ?? {}), host)
        return {} // новый объект: любое изменение зависимостей вызывает обработчик
      },
      () => {
        stop()
        changed.value++
      }
    )
    if (inst) watchesOf(inst).add(stop)
    return result
  }
}

const slotNames = (slots: Props | undefined) => Object.keys(slots ?? {}).filter((k) => !/^[$_]/.test(k) && typeof slots![k] === "function")

function slotsFrom(scoped: Record<string, Any> | undefined, host: Any) {
  return Object.fromEntries(slotNames(scoped).map((name) => [name, tracked(host, scoped![name])]))
}

/** Слоты компонента кита, который сам лежит в слоте: v-slot + обычные дочерние узлы (и старый slot="…"). */
function slotsOfVNode(v: Any, host: Any) {
  const out: Record<string, SlotFn> = slotsFrom(v.data?.scopedSlots, host)
  const groups: Record<string, Any[]> = {}
  for (const child of flat(v.componentOptions.children)) {
    const name = child.data?.slot ?? "default"
    const list = (groups[name] ??= [])
    if (child.tag === "template") list.push(...flat(child.children))
    else list.push(child)
  }
  for (const name in groups) {
    const list = groups[name]
    if (list.every((c) => (c.isComment && !c.asyncFactory) || (!c.tag && c.text?.trim() === ""))) continue
    out[name] ??= () => convertAll(list, host)
  }
  return out
}

/* ── Узлы Vue 2 → узлы Vue 3 ──────────────────────────────────────────────── */

const flat = (nodes: Any): Any[] =>
  nodes == null ? [] : Array.isArray(nodes) ? (nodes.flat(Infinity) as Any[]).filter((n) => n != null && typeof n !== "boolean") : [nodes]

export function convertAll(nodes: Any, host: Any): VNode[] {
  return flat(nodes).map((n) => convert(n, host))
}

function withShow(v: Any, node: VNode) {
  const show = v.data?.directives?.find((d: Any) => d.name === "show")
  return show ? withDirectives(node, [[vShow, show.value]]) : node
}

function convert(v: Any, host: Any): VNode {
  if (typeof v !== "object") return createTextVNode(String(v))
  if (v.asyncFactory) return island(v, host)
  if (v.isComment) return createCommentVNode(v.text ?? "")
  if (v.componentOptions) {
    const kit = v.componentOptions.Ctor.options[KIT] as Component | undefined
    return kit ? withShow(v, convertKit(v, kit, host)) : island(v, host)
  }
  if (!v.tag) return createTextVNode(v.text ?? "")

  const props: Props = { ...commonProps(v), ...v.data?.domProps, ...elementHooks(v) }
  addListeners(props, v.data?.on)
  const hasOwnContent = v.data?.domProps && ("innerHTML" in v.data.domProps || "textContent" in v.data.domProps)
  return withShow(v, createVNode(v.tag, props, hasOwnContent ? null : convertAll(v.children, host)))
}

function convertKit(v: Any, kit: Component, host: Any): VNode {
  const props = commonProps(v)
  for (const k in props) props[k] = k === "class" || k === "style" ? props[k] : tracedSnapshot(props[k])
  addListeners(props, v.componentOptions.listeners)
  addListeners(props, v.data?.on) // .native
  if (v.data?.ref != null) {
    let last: unknown
    props.ref = (x: unknown) => {
      setRef(v, x ?? undefined, last)
      last = x
    }
  }
  return createVNode(kit as Any, props, slotsOfVNode(v, host))
}

/** Чтение внутри watcher слота: изменение массива или его строк перерисует слот. */
function tracedSnapshot(value: unknown) {
  touch(value)
  return snapshot(value)
}

/** Прочитать все реактивные поля (как deep-watch Vue 2), чтобы подписаться на них. */
function touch(value: Any, seen = new Set<unknown>()) {
  if (!value || typeof value !== "object" || Object.isFrozen(value) || !value.__ob__ || seen.has(value)) return
  seen.add(value)
  value.__ob__.dep.depend()
  if (Array.isArray(value)) for (const item of value) touch(item, seen)
  else for (const k of Object.keys(value)) touch(value[k], seen)
}

/* ── «Остров»: чужой компонент Vue 2 внутри слота ─────────────────────────── */

const Island = defineComponent({
  name: "MgcVue2Island",
  inheritAttrs: false,
  props: { vnode: { type: null, required: true }, host: { type: null, required: true } },
  setup(props, { attrs }) {
    const el = shallowRef<HTMLElement>()
    const inst = getCurrentInstance()
    let vm: Any

    /** Атрибуты и события от as-child (например, триггера меню) передаём самому компоненту Vue 2. */
    const merged = () => {
      const v = props.vnode as Any
      const extra: Any = { attrs: {}, on: {} }
      for (const k in attrs) {
        if (/^on[^a-z]/.test(k)) extra.on[k[2].toLowerCase() + k.slice(3)] = attrs[k]
        else if (k !== "class" && k !== "style") extra.attrs[k] = attrs[k]
      }
      if (!Object.keys(extra.on).length && !Object.keys(extra.attrs).length && !attrs.class) return v
      const d = v.data ?? {}
      const copy = Object.assign(Object.create(Object.getPrototypeOf(v)), v)
      const on = { ...d.on }
      for (const k in extra.on) on[k] = on[k] ? [on[k], extra.on[k]].flat() : extra.on[k]
      copy.data = { ...d, attrs: { ...d.attrs, ...extra.attrs }, on, class: attrs.class ? [d.class, attrs.class] : d.class }
      return copy
    }

    // Хуки узла, а не компонента: внутри onMounted Vue 3 считает остров «текущим компонентом»
    // и предупреждает о слотах вложенных компонентов кита.
    const onVnodeMounted = () => {
      const host = props.host as Any
      const Base = host.$options._base
      vm = new Base({ parent: host, provide: { [BRIDGE]: inst }, render: () => merged() })
      vm.$mount()
      const holder = el.value!
      holder.appendChild(vm.$el)
      // у держателя нет рамки (display: contents): место и фокус берём у настоящего элемента
      holder.getBoundingClientRect = () => vm.$el.getBoundingClientRect()
      holder.getClientRects = () => vm.$el.getClientRects()
      holder.focus = (o?: FocusOptions) => vm.$el.focus?.(o)
    }
    const onVnodeUpdated = () => vm?.$forceUpdate()
    const onVnodeBeforeUnmount = () => {
      vm?.$destroy()
      vm = undefined
    }
    return () => {
      // перерисовка острова при новом узле Vue 2 и при смене атрибутов от as-child
      void props.vnode
      void Object.keys(attrs).length
      return h("span", { ref: el, style: { display: "contents" }, "data-mgc-island": "", onVnodeMounted, onVnodeUpdated, onVnodeBeforeUnmount })
    }
  },
})

const island = (v: Any, host: Any) => createVNode(Island, { vnode: v, host, key: v.key })

/* ── Компонент Vue 2, который рисует компонент кита ───────────────────────── */

/**
 * Компонент Vue 3 → компонент Vue 2. v-model работает через modelValue, остальные — :open.sync и т. п.
 *
 * Обёртка — рабочий компонент и для Vue 3: значок или компонент кита можно передать пропсом
 * (:icon="PlusIcon"), и компонент Vue 3 нарисует его напрямую. Для этого setup() различает, кто его вызвал.
 */
export function wrap(name: string, kit: Component) {
  return {
    name,
    [KIT]: kit,
    __v_skip: true, // не делать обёртку реактивной, если она лежит в data()
    inheritAttrs: false,
    model: { prop: "modelValue", event: "update:modelValue" },
    inject: { mgcBridge: { from: BRIDGE, default: null } },
    setup(_: unknown, ctx: Any) {
      // внутри setup() Vue 2 текущего экземпляра Vue 3 нет
      if (getCurrentInstance()) return () => h(kit as Any, ctx.attrs, ctx.slots)
    },
    render(this: Any, create: Any) {
      // подписка Vue 2: пропсы (и строки внутри массивов), события, слоты
      for (const k in this.$attrs) touch(this.$attrs[k])
      void this.$listeners
      void this.$scopedSlots
      return create("span", { style: { display: "contents" }, attrs: { "data-mgc": name } })
    },
    mounted(this: Any) {
      if (this._isVue) this.mgcPaint()
    },
    updated(this: Any) {
      if (this._isVue) this.mgcPaint()
    },
    beforeDestroy(this: Any) {
      render(null, this.$el)
    },
    methods: {
      mgcPaint(this: Any) {
        const v = this.$vnode
        const el = this.$el as HTMLElement
        el.removeAttribute("class") // класс — у самого компонента, держателю он не нужен
        const props = v ? commonProps(v) : {}
        delete props.key
        for (const k in this.$attrs) props[k] = snapshot(this.$attrs[k])
        addListeners(props, this.$listeners)
        addListeners(props, v?.data?.on)
        const node = createVNode(kit as Any, props, slotsFrom(this.$scopedSlots, this))
        node.appContext = contextFor(this.mgcBridge, (this.mgcIdPrefix ??= nextIdPrefix()))
        render(node, el)
      },
    },
  }
}

/** Компонент Vue 3, который представляет обёртка (для h() и своих рендер-функций). */
export const unwrap = (component: Any): Component => component?.[KIT] ?? component?.options?.[KIT] ?? component
