import { $ as e, It as t, Q as n, X as r, bt as i, q as a, tn as o, tt as s } from "./PopperRoot-C2lkHtXO.js";
import { Ii as c, ai as l, ii as u, ri as d, zi as f } from "./isolated-Bg_zYGkT.js";
// packages/ui-vue/examples/feedback/progress.vue?vue&type=script&setup=true&lang.ts
var p = { class: "mgc:grid mgc:w-full mgc:gap-6 mgc:md:grid-cols-3" }, m = { class: "mgc:flex mgc:flex-col mgc:gap-2" }, h = { class: "mgc:flex mgc:items-center mgc:gap-2 mgc:text-sm" }, g = /* @__PURE__ */ s({
	__name: "progress",
	setup(s) {
		return (s, g) => (i(), r("div", p, [
			e(o(l), { value: 64 }, {
				default: t(() => [e(o(d), null, {
					default: t(() => [...g[0] ||= [n("Загрузка отчёта", -1)]]),
					_: 1
				}), e(o(u))]),
				_: 1
			}),
			a("div", m, [e(o(c), { class: "mgc:h-4 mgc:w-3/4" }), e(o(c), { class: "mgc:h-4 mgc:w-1/2" })]),
			a("div", h, [e(o(f)), g[1] ||= n("Загрузка", -1)])
		]));
	}
});
export { g as default };
