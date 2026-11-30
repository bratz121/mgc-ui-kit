import { $ as e, Ft as t, X as n, bt as r, en as i, tt as a } from "./PopperRoot-DIwaw-Cj.js";
import { t as o } from "./wrench-BxZtS_N9.js";
import { ji as s } from "./isolated-S2RZvPgx.js";
// packages/ui-vue/examples/cards/stat.vue?vue&type=script&setup=true&lang.ts
var c = { class: "mgc:grid mgc:w-full mgc:gap-4 mgc:sm:grid-cols-2 mgc:lg:grid-cols-3" }, l = /* @__PURE__ */ a({
	__name: "stat",
	setup(a) {
		return (a, l) => (r(), n("div", c, [
			e(i(s), {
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
			e(i(s), {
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
			e(i(s), {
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
			e(i(s), {
				label: "Открытые заявки",
				value: 12,
				tone: "rose",
				share: {
					value: 12,
					total: 187,
					of: "заявок"
				}
			}, {
				icon: t(() => [e(i(o))]),
				_: 1
			})
		]));
	}
});
export { l as default };
