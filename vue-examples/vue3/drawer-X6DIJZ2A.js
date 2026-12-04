import { $ as e, Cn as t, Ct as n, Jt as r, Lt as i, V as a, X as o, et as s, nn as c, nt as l, q as u, xt as d } from "./PopperRoot-B1MCp0uD.js";
import { Cn as f, Dn as p, En as m, G as h, Sn as g, Tn as _, bn as v, wn as y, xn as b } from "./isolated-C-c7tuuM.js";
// packages/ui-vue/examples/overlays/drawer.vue?vue&type=script&setup=true&lang.ts
var x = { class: "mgc:flex mgc:flex-wrap mgc:items-center mgc:gap-3" }, S = { class: "mgc:grid mgc:grid-cols-2 mgc:gap-2 mgc:p-4" }, C = { class: "mgc:text-sm mgc:text-muted-foreground" }, w = /* @__PURE__ */ l({
	__name: "drawer",
	setup(l) {
		let w = [
			"Нет заготовок",
			"Наладка",
			"Поломка",
			"Нет оператора"
		], T = r(!1), E = r("");
		return (r, l) => (d(), o("div", x, [s(c(p), {
			open: T.value,
			"onUpdate:open": l[1] ||= (e) => T.value = e,
			"show-swipe-handle": ""
		}, {
			default: i(() => [s(c(m), { "as-child": "" }, {
				default: i(() => [s(c(h), { size: "lg" }, {
					default: i(() => [...l[2] ||= [e("Зафиксировать простой", -1)]]),
					_: 1
				})]),
				_: 1
			}), s(c(b), null, {
				default: i(() => [
					s(c(y), null, {
						default: i(() => [s(c(_), null, {
							default: i(() => [...l[3] ||= [e("Причина простоя", -1)]]),
							_: 1
						}), s(c(g), null, {
							default: i(() => [...l[4] ||= [e("Линия сборки №2", -1)]]),
							_: 1
						})]),
						_: 1
					}),
					u("div", S, [(d(), o(a, null, n(w, (n) => s(c(h), {
						key: n,
						variant: n === E.value ? "default" : "outline",
						class: "mgc:h-14",
						onClick: (e) => E.value = n
					}, {
						default: i(() => [e(t(n), 1)]),
						_: 2
					}, 1032, ["variant", "onClick"])), 64))]),
					s(c(f), null, {
						default: i(() => [s(c(h), {
							size: "lg",
							class: "mgc:h-12",
							disabled: !E.value,
							onClick: l[0] ||= (e) => T.value = !1
						}, {
							default: i(() => [...l[5] ||= [e("Сохранить", -1)]]),
							_: 1
						}, 8, ["disabled"]), s(c(v), { "as-child": "" }, {
							default: i(() => [s(c(h), {
								variant: "outline",
								size: "lg",
								class: "mgc:h-12"
							}, {
								default: i(() => [...l[6] ||= [e("Отмена", -1)]]),
								_: 1
							})]),
							_: 1
						})]),
						_: 1
					})
				]),
				_: 1
			})]),
			_: 1
		}, 8, ["open"]), u("span", C, "Причина: " + t(E.value || "не выбрана"), 1)]));
	}
});
export { w as default };
