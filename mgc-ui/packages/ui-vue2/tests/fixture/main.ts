/*
 * Тестовая страница моста: настоящий Vue 2.7 + компоненты кита.
 * Здесь собраны случаи, на которых мост может сломаться; проверяет tests/e2e/bridge.spec.ts.
 */
import Vue from "vue2/dist/vue.esm.js"

import * as VueKit from "@mgc/ui-vue"
import { wrap } from "../../src/bridge"
import "./style.css"

const K: Record<string, unknown> = {}
for (const [name, c] of Object.entries(VueKit)) if (/^[A-Z][a-z]/.test(name)) K[name === "Switch" ? "MgcSwitch" : name] = wrap(name, c as never)

/** Чужой компонент Vue 2: свой ключ inject, своё состояние, свой слот. */
const ForeignButton = {
  name: "ForeignButton",
  inject: ["plant"],
  data: () => ({ n: 0 }),
  template: `<button type="button" class="foreign" v-bind="$attrs" v-on="$listeners" @click="n++">{{ plant }} · {{ n }} <slot /></button>`,
}
/** Чужой компонент, внутри которого снова части кита: им нужен контекст Dialog. */
const ForeignDialogBody = {
  components: K,
  props: ["order"],
  template: `<div class="foreign-body"><DialogTitle>Заказ {{ order }}</DialogTitle><DialogDescription>Из чужого компонента</DialogDescription><slot /></div>`,
}

;(window as never as { destroyed: number }).destroyed = 0
const Tracker = {
  template: "<i class='tracker'>жив</i>",
  destroyed: () => (window as never as { destroyed: number }).destroyed++,
}

new Vue({
  components: { ...K, ForeignButton, ForeignDialogBody, Tracker } as never,
  directives: { mark: { bind: (el: HTMLElement, b: { value: string }) => (el.dataset.mark = b.value), update: (el: HTMLElement, b: { value: string }) => (el.dataset.mark = b.value) } },
  provide: { plant: "Цех 1" },
  data: () => ({
    text: "Насос",
    native: "",
    checked: false,
    size: "m",
    tab: "one",
    open: false,
    foreignOpen: false,
    picked: "",
    count: 0,
    shown: true,
    visible: true,
    tags: ["а"],
    rows: [{ id: 1, name: "Пресс" }],
    log: [] as string[],
  }),
  template: `
  <main style="display:grid;gap:16px;padding:16px">
    <h1>Мост Vue 2</h1>
    <section id="button"><Button variant="outline" class="my-class" data-testid="btn" @click="count++"><svg viewBox="0 0 1 1" /> Нажато {{ count }}</Button></section>

    <section id="model">
      <Input v-model="text" aria-label="Название" /><output>{{ text }}</output>
      <Checkbox v-model="checked" aria-label="Готово" /><output class="c">{{ checked }}</output>
      <button id="set-text" @click="text = 'Станок'">задать</button>
    </section>

    <section id="slot-native">
      <Card><CardHeader><CardTitle>Карточка {{ count }}</CardTitle></CardHeader>
        <CardContent>
          <input v-model="native" aria-label="Своё поле" v-mark="native" ref="nativeInput" />
          <span class="echo">{{ native }}</span>
          <p v-show="shown" class="show">Виден</p>
          <p v-if="count > 1" class="vif">Больше одного</p>
          <ul><li v-for="r in rows" :key="r.id">{{ r.name }}</li></ul>
          <b class="html" v-html="'<i>html</i>'"></b>
        </CardContent>
      </Card>
      <button id="push" @click="rows.push({ id: rows.length + 1, name: 'Линия ' + rows.length })">строка</button>
      <button id="rename" @click="rows[0].name = 'Прокат'">имя</button>
      <button id="toggle" @click="shown = !shown">скрыть</button>
      <button id="ref" @click="log.push($refs.nativeInput.tagName)">ref</button><output class="log">{{ log.join() }}</output>
    </section>

    <section id="tabs">
      <Tabs v-model="tab"><TabsList><TabsTrigger value="one">Один</TabsTrigger><TabsTrigger value="two">Два</TabsTrigger></TabsList>
        <TabsContent value="one">Первая</TabsContent><TabsContent value="two">Вторая {{ count }}</TabsContent></Tabs>
      <output>{{ tab }}</output>
    </section>

    <section id="dialog">
      <Dialog :open.sync="open">
        <DialogTrigger as-child><Button>Открыть окно</Button></DialogTrigger>
        <DialogContent><DialogTitle>Окно {{ count }}</DialogTitle><DialogDescription>Описание</DialogDescription>
          <Input v-model="text" aria-label="Поле окна" />
          <ForeignButton>внутри</ForeignButton>
        </DialogContent>
      </Dialog><output>{{ open }}</output>
    </section>

    <section id="foreign-dialog">
      <Dialog :open.sync="foreignOpen">
        <DialogTrigger as-child><ForeignButton class="ext">чужой триггер</ForeignButton></DialogTrigger>
        <DialogContent><ForeignDialogBody :order="count"><DialogClose as-child><Button variant="outline">Готово</Button></DialogClose></ForeignDialogBody></DialogContent>
      </Dialog>
    </section>

    <section id="menu">
      <DropdownMenu>
        <DropdownMenuTrigger as-child><ForeignButton>меню</ForeignButton></DropdownMenuTrigger>
        <DropdownMenuContent><DropdownMenuItem v-for="r in rows" :key="r.id" @select="picked = r.name">{{ r.name }}</DropdownMenuItem></DropdownMenuContent>
      </DropdownMenu><output>{{ picked }}</output>
    </section>

    <section id="select">
      <Select v-model="size"><SelectTrigger aria-label="Размер"><SelectValue /></SelectTrigger>
        <SelectContent><SelectItem value="m">Средний</SelectItem><SelectItem value="l">Большой</SelectItem></SelectContent></Select>
      <output>{{ size }}</output>
    </section>

    <section id="tags">
      <TagInput v-model="tags" aria-label="Метки" /><output>{{ tags.join() }}</output>
      <button id="push-tag" @click="tags.push('б')">метка</button>
    </section>

    <section id="life">
      <Card v-if="visible"><CardContent><Tracker /></CardContent></Card>
      <button id="destroy" @click="visible = false">удалить</button>
    </section>
  </main>`,
} as never).$mount("#app")
