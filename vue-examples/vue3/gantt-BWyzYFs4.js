import { $ as e, Cn as t, Jt as n, Lt as r, X as i, et as a, nn as o, nt as s, q as c, xt as l } from "./PopperRoot-B1MCp0uD.js";
import { Ao as u, jo as d, pr as f } from "./isolated-CwRmNRyr.js";
// packages/ui-vue/examples/timelines/gantt.vue?vue&type=script&setup=true&lang.ts
var p = { class: "mgc:flex mgc:w-full mgc:min-w-0 mgc:flex-col mgc:gap-4" }, m = { class: "mgc:text-sm mgc:text-muted-foreground" }, h = /* @__PURE__ */ s({
	__name: "gantt",
	setup(s) {
		let h = [
			{
				id: "1",
				group: "Подготовка",
				title: "Чертежи оснастки",
				description: "Петрова А. С.",
				start: "2026-11-02",
				end: "2026-11-13",
				progress: 100
			},
			{
				id: "2",
				group: "Подготовка",
				title: "Закупка комплектующих",
				description: "Сидоров П. К.",
				start: "2026-11-09",
				end: "2026-11-27",
				progress: 70
			},
			{
				id: "3",
				group: "Монтаж",
				title: "Монтаж оснастки",
				description: "Иванов И. И.",
				start: "2026-11-23",
				end: "2026-12-11",
				progress: 35
			},
			{
				id: "4",
				group: "Монтаж",
				title: "Пробная партия",
				description: "Участок сборки",
				start: "2026-12-14",
				end: "2026-12-18"
			},
			{
				id: "5",
				group: "Монтаж",
				title: "Запуск линии",
				start: "2026-12-21"
			}
		], g = n("week"), _ = n(""), v = (e) => {
			e && (g.value = e);
		};
		return (n, s) => (l(), i("div", p, [
			a(o(d), {
				type: "single",
				variant: "outline",
				"model-value": g.value,
				"aria-label": "Масштаб графика",
				"onUpdate:modelValue": v
			}, {
				default: r(() => [
					a(o(u), { value: "day" }, {
						default: r(() => [...s[1] ||= [e("Дни", -1)]]),
						_: 1
					}),
					a(o(u), { value: "week" }, {
						default: r(() => [...s[2] ||= [e("Недели", -1)]]),
						_: 1
					}),
					a(o(u), { value: "month" }, {
						default: r(() => [...s[3] ||= [e("Месяцы", -1)]]),
						_: 1
					})
				]),
				_: 1
			}, 8, ["model-value"]),
			a(o(f), {
				tasks: h,
				scale: g.value,
				today: "2026-11-30",
				label: "План запуска линии",
				clickable: "",
				onTaskClick: s[0] ||= (e) => _.value = e.title
			}, null, 8, ["scale"]),
			c("p", m, "Открыта задача: " + t(_.value || "не выбрана"), 1)
		]));
	}
});
export { h as default };
