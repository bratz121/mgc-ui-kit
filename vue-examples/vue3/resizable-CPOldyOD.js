import { Lt as e, X as t, et as n, nn as r, nt as i, q as a, xt as o } from "./PopperRoot-B1MCp0uD.js";
import { da as s, fa as c, pa as l } from "./isolated-CyEpcHjm.js";
// packages/ui-vue/examples/layout/resizable.vue?vue&type=script&setup=true&lang.ts
var u = { class: "mgc:h-64 mgc:w-full mgc:overflow-hidden mgc:rounded-lg mgc:border" }, d = /* @__PURE__ */ i({
	__name: "resizable",
	setup(i) {
		return (i, d) => (o(), t("div", u, [n(r(l), { orientation: "horizontal" }, {
			default: e(() => [
				n(r(c), {
					"default-size": 35,
					"min-size": 20
				}, {
					default: e(() => [...d[0] ||= [a("div", { class: "mgc:p-4 mgc:text-sm" }, "Список заявок", -1)]]),
					_: 1
				}),
				n(r(s), { "with-handle": "" }),
				n(r(c), {
					"default-size": 65,
					"min-size": 30
				}, {
					default: e(() => [...d[1] ||= [a("div", { class: "mgc:p-4 mgc:text-sm" }, "Карточка заявки", -1)]]),
					_: 1
				})
			]),
			_: 1
		})]));
	}
});
export { d as default };
