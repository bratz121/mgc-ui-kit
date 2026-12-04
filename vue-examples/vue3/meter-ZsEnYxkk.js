import { J as e, nn as t, nt as n, xt as r } from "./PopperRoot-B1MCp0uD.js";
import { pi as i } from "./isolated-CnIcWZmI.js";
// packages/ui-vue/examples/cards/meter.vue
var a = /* @__PURE__ */ n({
	__name: "meter",
	setup(n) {
		let a = [
			{
				id: "breakdown",
				label: "Поломки",
				value: 47
			},
			{
				id: "setup",
				label: "Наладка",
				value: 35
			},
			{
				id: "parts",
				label: "Нет комплектующих",
				value: 18
			},
			{
				id: "staff",
				label: "Нет людей",
				value: 3
			}
		];
		return (n, o) => (r(), e(t(i), {
			segments: a,
			total: 480,
			unit: "мин",
			label: "Потери смены, 480 минут"
		}));
	}
});
export { a as default };
