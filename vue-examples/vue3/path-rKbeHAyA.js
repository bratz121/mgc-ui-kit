import { $ as e, Ft as t, Q as n, X as r, bt as i, en as a, tt as o } from "./PopperRoot-DIwaw-Cj.js";
import { A as s, Fr as c, Gi as l, Hi as u, Ir as d, Lr as f, M as p, Mr as m, N as h, Nr as g, O as _, Pr as v, Rr as y, Ui as b, Wi as x, j as S, k as C } from "./isolated-S2RZvPgx.js";
// packages/ui-vue/examples/navigation/path.vue?vue&type=script&setup=true&lang.ts
var w = { class: "mgc:flex mgc:w-full mgc:flex-col mgc:items-start mgc:gap-6" }, T = /* @__PURE__ */ o({
	__name: "path",
	setup(o) {
		return (o, T) => (i(), r("div", w, [
			e(a(_), null, {
				default: t(() => [e(a(S), null, {
					default: t(() => [
						e(a(C), null, {
							default: t(() => [e(a(s), { href: "#navigation" }, {
								default: t(() => [...T[0] ||= [n("Оборудование", -1)]]),
								_: 1
							})]),
							_: 1
						}),
						e(a(h)),
						e(a(C), null, {
							default: t(() => [e(a(p), null, {
								default: t(() => [...T[1] ||= [n("Пресс П-400", -1)]]),
								_: 1
							})]),
							_: 1
						})
					]),
					_: 1
				})]),
				_: 1
			}),
			e(a(u), { "default-value": "shift" }, {
				default: t(() => [
					e(a(x), { variant: "line" }, {
						default: t(() => [e(a(l), { value: "shift" }, {
							default: t(() => [...T[2] ||= [n("Смена", -1)]]),
							_: 1
						}), e(a(l), { value: "day" }, {
							default: t(() => [...T[3] ||= [n("Сутки", -1)]]),
							_: 1
						})]),
						_: 1
					}),
					e(a(b), {
						value: "shift",
						class: "mgc:pt-2 mgc:text-sm"
					}, {
						default: t(() => [...T[4] ||= [n("Выпуск за смену: 1 284 шт.", -1)]]),
						_: 1
					}),
					e(a(b), {
						value: "day",
						class: "mgc:pt-2 mgc:text-sm"
					}, {
						default: t(() => [...T[5] ||= [n("Выпуск за сутки: 3 902 шт.", -1)]]),
						_: 1
					})
				]),
				_: 1
			}),
			e(a(m), { class: "mgc:mx-0 mgc:w-auto" }, {
				default: t(() => [e(a(g), null, {
					default: t(() => [
						e(a(c), null, {
							default: t(() => [e(a(y))]),
							_: 1
						}),
						e(a(c), null, {
							default: t(() => [e(a(d), null, {
								default: t(() => [...T[6] ||= [n("1", -1)]]),
								_: 1
							})]),
							_: 1
						}),
						e(a(c), null, {
							default: t(() => [e(a(d), { "is-active": "" }, {
								default: t(() => [...T[7] ||= [n("2", -1)]]),
								_: 1
							})]),
							_: 1
						}),
						e(a(c), null, {
							default: t(() => [e(a(v))]),
							_: 1
						}),
						e(a(c), null, {
							default: t(() => [e(a(f))]),
							_: 1
						})
					]),
					_: 1
				})]),
				_: 1
			})
		]));
	}
});
export { T as default };
