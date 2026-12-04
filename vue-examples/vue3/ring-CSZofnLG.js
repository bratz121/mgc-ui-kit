import { Lt as e, X as t, et as n, nn as r, nt as i, q as a, xt as o } from "./PopperRoot-B1MCp0uD.js";
import { _a as s } from "./isolated-_j-c-Yq-.js";
// packages/ui-vue/examples/states/ring.vue?vue&type=script&setup=true&lang.ts
var c = { class: "mgc:flex mgc:flex-wrap mgc:items-center mgc:gap-8" }, l = /* @__PURE__ */ i({
	__name: "ring",
	setup(i) {
		return (i, l) => (o(), t("div", c, [
			n(r(s), {
				"aria-label": "Выполнение плана смены",
				value: 1248,
				max: 1800,
				target: 1530,
				sublabel: "план 1 800"
			}),
			n(r(s), {
				"aria-label": "OEE участка",
				value: 86,
				tone: "success",
				sublabel: "OEE"
			}),
			n(r(s), {
				"aria-label": "Брак за смену",
				value: 4.2,
				max: 5,
				tone: "warning",
				sublabel: "порог 5%"
			}, {
				label: e(() => [...l[0] ||= [a("span", { class: "mgc:text-lg mgc:font-semibold mgc:tabular-nums" }, "4,2%", -1)]]),
				_: 1
			}),
			n(r(s), {
				"aria-label": "Заполненность склада",
				value: 37,
				size: 72,
				thickness: 7
			})
		]));
	}
});
export { l as default };
