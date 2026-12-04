import { Lt as e, X as t, et as n, nn as r, nt as i, xt as a } from "./PopperRoot-B1MCp0uD.js";
import { t as o } from "./wrench-BNI2xKFK.js";
import { Za as s } from "./isolated-B96tTngu.js";
// packages/ui-vue/examples/cards/stat.vue?vue&type=script&setup=true&lang.ts
var c = { class: "mgc:grid mgc:w-full mgc:gap-4 mgc:sm:grid-cols-2 mgc:lg:grid-cols-3" }, l = /* @__PURE__ */ i({
	__name: "stat",
	setup(i) {
		return (i, l) => (a(), t("div", c, [
			n(r(s), {
				label: "Выпуск за смену",
				value: 1284,
				unit: "шт",
				delta: 4.2,
				chart: {
					type: "bars",
					data: [
						980,
						1100,
						1050,
						1284
					]
				},
				emphasis: ""
			}),
			n(r(s), {
				label: "Простои",
				value: 47,
				unit: "мин",
				delta: 12,
				"higher-is-better": !1,
				chart: {
					type: "area",
					data: [
						30,
						42,
						28,
						47
					]
				}
			}),
			n(r(s), {
				label: "OEE",
				value: 78.4,
				unit: "%",
				delta: -1.3,
				chart: {
					type: "meter",
					value: 78.4,
					target: 85
				}
			}),
			n(r(s), {
				label: "Открытые заявки",
				value: 12,
				tone: "rose",
				share: {
					value: 12,
					total: 187,
					of: "заявок"
				}
			}, {
				icon: e(() => [n(r(o))]),
				_: 1
			})
		]));
	}
});
export { l as default };
