import { $ as e, It as t, Q as n, X as r, bt as i, tn as a, tt as o } from "./PopperRoot-C2lkHtXO.js";
import { $i as s, A as c, Gr as l, Hr as u, Kr as d, M as f, N as p, O as m, Ur as h, Vr as g, Wr as _, ea as v, j as y, k as b, na as x, qr as S, ta as C } from "./isolated-Bg_zYGkT.js";
// packages/ui-vue/examples/navigation/path.vue?vue&type=script&setup=true&lang.ts
var w = { class: "mgc:flex mgc:w-full mgc:flex-col mgc:items-start mgc:gap-6" }, T = /* @__PURE__ */ o({
	__name: "path",
	setup(o) {
		return (o, T) => (i(), r("div", w, [
			e(a(m), null, {
				default: t(() => [e(a(y), null, {
					default: t(() => [
						e(a(b), null, {
							default: t(() => [e(a(c), { href: "#navigation" }, {
								default: t(() => [...T[0] ||= [n("Оборудование", -1)]]),
								_: 1
							})]),
							_: 1
						}),
						e(a(p)),
						e(a(b), null, {
							default: t(() => [e(a(f), null, {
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
			e(a(s), { "default-value": "shift" }, {
				default: t(() => [
					e(a(C), { variant: "line" }, {
						default: t(() => [e(a(x), { value: "shift" }, {
							default: t(() => [...T[2] ||= [n("Смена", -1)]]),
							_: 1
						}), e(a(x), { value: "day" }, {
							default: t(() => [...T[3] ||= [n("Сутки", -1)]]),
							_: 1
						})]),
						_: 1
					}),
					e(a(v), {
						value: "shift",
						class: "mgc:pt-2 mgc:text-sm"
					}, {
						default: t(() => [...T[4] ||= [n("Выпуск за смену: 1 284 шт.", -1)]]),
						_: 1
					}),
					e(a(v), {
						value: "day",
						class: "mgc:pt-2 mgc:text-sm"
					}, {
						default: t(() => [...T[5] ||= [n("Выпуск за сутки: 3 902 шт.", -1)]]),
						_: 1
					})
				]),
				_: 1
			}),
			e(a(g), { class: "mgc:mx-0 mgc:w-auto" }, {
				default: t(() => [e(a(u), null, {
					default: t(() => [
						e(a(_), null, {
							default: t(() => [e(a(S))]),
							_: 1
						}),
						e(a(_), null, {
							default: t(() => [e(a(l), null, {
								default: t(() => [...T[6] ||= [n("1", -1)]]),
								_: 1
							})]),
							_: 1
						}),
						e(a(_), null, {
							default: t(() => [e(a(l), { "is-active": "" }, {
								default: t(() => [...T[7] ||= [n("2", -1)]]),
								_: 1
							})]),
							_: 1
						}),
						e(a(_), null, {
							default: t(() => [e(a(h))]),
							_: 1
						}),
						e(a(_), null, {
							default: t(() => [e(a(d))]),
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
