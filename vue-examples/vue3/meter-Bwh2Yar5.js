import { J as e, bt as t, tn as n, tt as r } from "./PopperRoot-C2lkHtXO.js";
import { wr as i } from "./isolated-Bg_zYGkT.js";
// packages/ui-vue/examples/cards/meter.vue
var a = /* @__PURE__ */ r({
	__name: "meter",
	setup(r) {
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
		return (r, o) => (t(), e(n(i), {
			segments: a,
			total: 480,
			unit: "мин",
			label: "Потери смены, 480 минут"
		}));
	}
});
export { a as default };
