import { $ as e, Ft as t, Q as n, X as r, bt as i, en as a, q as o, tt as s } from "./PopperRoot-DIwaw-Cj.js";
import { Ai as c, Di as l, Jr as u, Xr as d, Yr as f } from "./isolated-CWv4uJsU.js";
// packages/ui-vue/examples/feedback/progress.vue?vue&type=script&setup=true&lang.ts
var p = { class: "mgc:grid mgc:w-full mgc:gap-6 mgc:md:grid-cols-3" }, m = { class: "mgc:flex mgc:flex-col mgc:gap-2" }, h = { class: "mgc:flex mgc:items-center mgc:gap-2 mgc:text-sm" }, g = /* @__PURE__ */ s({
	__name: "progress",
	setup(s) {
		return (s, g) => (i(), r("div", p, [
			e(a(d), { value: 64 }, {
				default: t(() => [e(a(u), null, {
					default: t(() => [...g[0] ||= [n("Загрузка отчёта", -1)]]),
					_: 1
				}), e(a(f))]),
				_: 1
			}),
			o("div", m, [e(a(l), { class: "mgc:h-4 mgc:w-3/4" }), e(a(l), { class: "mgc:h-4 mgc:w-1/2" })]),
			o("div", h, [e(a(c)), g[1] ||= n("Загрузка", -1)])
		]));
	}
});
export { g as default };
