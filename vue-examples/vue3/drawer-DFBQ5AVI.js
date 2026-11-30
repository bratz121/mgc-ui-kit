import { $ as e, Ft as t, Kt as n, Q as r, St as i, V as a, X as o, bt as s, en as c, q as l, tt as u, xn as d } from "./PopperRoot-DIwaw-Cj.js";
import { $t as f, Jt as p, L as m, Qt as h, Xt as g, Yt as _, Zt as v, en as y, qt as b } from "./isolated-CWv4uJsU.js";
// packages/ui-vue/examples/overlays/drawer.vue?vue&type=script&setup=true&lang.ts
var x = { class: "mgc:flex mgc:flex-wrap mgc:items-center mgc:gap-3" }, S = { class: "mgc:grid mgc:grid-cols-2 mgc:gap-2 mgc:p-4" }, C = { class: "mgc:text-sm mgc:text-muted-foreground" }, w = /* @__PURE__ */ u({
	__name: "drawer",
	setup(u) {
		let w = [
			"Нет заготовок",
			"Наладка",
			"Поломка",
			"Нет оператора"
		], T = n(!1), E = n("");
		return (n, u) => (s(), o("div", x, [e(c(y), {
			open: T.value,
			"onUpdate:open": u[1] ||= (e) => T.value = e,
			"show-swipe-handle": ""
		}, {
			default: t(() => [e(c(f), { "as-child": "" }, {
				default: t(() => [e(c(m), { size: "lg" }, {
					default: t(() => [...u[2] ||= [r("Зафиксировать простой", -1)]]),
					_: 1
				})]),
				_: 1
			}), e(c(p), null, {
				default: t(() => [
					e(c(v), null, {
						default: t(() => [e(c(h), null, {
							default: t(() => [...u[3] ||= [r("Причина простоя", -1)]]),
							_: 1
						}), e(c(_), null, {
							default: t(() => [...u[4] ||= [r("Линия сборки №2", -1)]]),
							_: 1
						})]),
						_: 1
					}),
					l("div", S, [(s(), o(a, null, i(w, (n) => e(c(m), {
						key: n,
						variant: n === E.value ? "default" : "outline",
						class: "mgc:h-14",
						onClick: (e) => E.value = n
					}, {
						default: t(() => [r(d(n), 1)]),
						_: 2
					}, 1032, ["variant", "onClick"])), 64))]),
					e(c(g), null, {
						default: t(() => [e(c(m), {
							size: "lg",
							class: "mgc:h-12",
							disabled: !E.value,
							onClick: u[0] ||= (e) => T.value = !1
						}, {
							default: t(() => [...u[5] ||= [r("Сохранить", -1)]]),
							_: 1
						}, 8, ["disabled"]), e(c(b), { "as-child": "" }, {
							default: t(() => [e(c(m), {
								variant: "outline",
								size: "lg",
								class: "mgc:h-12"
							}, {
								default: t(() => [...u[6] ||= [r("Отмена", -1)]]),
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
		}, 8, ["open"]), l("span", C, "Причина: " + d(E.value || "не выбрана"), 1)]));
	}
});
export { w as default };
