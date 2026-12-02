import { $ as e, It as t, Q as n, Sn as r, St as i, V as a, X as o, bt as s, q as c, qt as l, tn as u, tt as d } from "./PopperRoot-C2lkHtXO.js";
import { $t as f, L as p, Qt as m, Xt as h, Zt as g, en as _, nn as v, rn as y, tn as b } from "./isolated-Bg_zYGkT.js";
// packages/ui-vue/examples/overlays/drawer.vue?vue&type=script&setup=true&lang.ts
var x = { class: "mgc:flex mgc:flex-wrap mgc:items-center mgc:gap-3" }, S = { class: "mgc:grid mgc:grid-cols-2 mgc:gap-2 mgc:p-4" }, C = { class: "mgc:text-sm mgc:text-muted-foreground" }, w = /* @__PURE__ */ d({
	__name: "drawer",
	setup(d) {
		let w = [
			"Нет заготовок",
			"Наладка",
			"Поломка",
			"Нет оператора"
		], T = l(!1), E = l("");
		return (l, d) => (s(), o("div", x, [e(u(y), {
			open: T.value,
			"onUpdate:open": d[1] ||= (e) => T.value = e,
			"show-swipe-handle": ""
		}, {
			default: t(() => [e(u(v), { "as-child": "" }, {
				default: t(() => [e(u(p), { size: "lg" }, {
					default: t(() => [...d[2] ||= [n("Зафиксировать простой", -1)]]),
					_: 1
				})]),
				_: 1
			}), e(u(g), null, {
				default: t(() => [
					e(u(_), null, {
						default: t(() => [e(u(b), null, {
							default: t(() => [...d[3] ||= [n("Причина простоя", -1)]]),
							_: 1
						}), e(u(m), null, {
							default: t(() => [...d[4] ||= [n("Линия сборки №2", -1)]]),
							_: 1
						})]),
						_: 1
					}),
					c("div", S, [(s(), o(a, null, i(w, (i) => e(u(p), {
						key: i,
						variant: i === E.value ? "default" : "outline",
						class: "mgc:h-14",
						onClick: (e) => E.value = i
					}, {
						default: t(() => [n(r(i), 1)]),
						_: 2
					}, 1032, ["variant", "onClick"])), 64))]),
					e(u(f), null, {
						default: t(() => [e(u(p), {
							size: "lg",
							class: "mgc:h-12",
							disabled: !E.value,
							onClick: d[0] ||= (e) => T.value = !1
						}, {
							default: t(() => [...d[5] ||= [n("Сохранить", -1)]]),
							_: 1
						}, 8, ["disabled"]), e(u(h), { "as-child": "" }, {
							default: t(() => [e(u(p), {
								variant: "outline",
								size: "lg",
								class: "mgc:h-12"
							}, {
								default: t(() => [...d[6] ||= [n("Отмена", -1)]]),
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
		}, 8, ["open"]), c("span", C, "Причина: " + r(E.value || "не выбрана"), 1)]));
	}
});
export { w as default };
