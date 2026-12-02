import { $ as e, It as t, Q as n, X as r, bt as i, q as a, tn as o, tt as s } from "./PopperRoot-C2lkHtXO.js";
import { L as c, a as l, wn as u, ys as d } from "./isolated-Bg_zYGkT.js";
// packages/ui-vue/examples/mobile-components/actions.vue?vue&type=script&setup=true&lang.ts
var f = { class: "mgc:grid mgc:w-full mgc:gap-6 mgc:md:grid-cols-2" }, p = { class: "mgc:flex mgc:h-40 mgc:flex-col mgc:overflow-hidden mgc:rounded-xl mgc:border" }, m = { class: "mgc:relative mgc:h-40 mgc:overflow-hidden mgc:rounded-xl mgc:border" }, h = /* @__PURE__ */ s({
	__name: "actions",
	setup(s) {
		return (s, h) => (i(), r("div", f, [a("div", p, [h[2] ||= a("div", { class: "mgc:flex-1" }, null, -1), e(o(l), null, {
			default: t(() => [e(o(c), {
				variant: "outline",
				size: "lg"
			}, {
				default: t(() => [...h[0] ||= [n("Назначить", -1)]]),
				_: 1
			}), e(o(c), { size: "lg" }, {
				default: t(() => [...h[1] ||= [n("Взять в работу", -1)]]),
				_: 1
			})]),
			_: 1
		})]), a("div", m, [e(o(u), {
			icon: o(d),
			label: "Новая заявка",
			extended: "",
			class: "mgc:bottom-4"
		}, null, 8, ["icon"])])]));
	}
});
export { h as default };
