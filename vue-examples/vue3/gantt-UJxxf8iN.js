import { $ as e, It as t, Q as n, Sn as r, X as i, bt as a, q as o, qt as s, tn as c, tt as l } from "./PopperRoot-C2lkHtXO.js";
import { Fn as u, da as d, fa as f } from "./isolated-Bg_zYGkT.js";
// packages/ui-vue/examples/timelines/gantt.vue?vue&type=script&setup=true&lang.ts
var p = { class: "mgc:flex mgc:w-full mgc:min-w-0 mgc:flex-col mgc:gap-4" }, m = { class: "mgc:text-sm mgc:text-muted-foreground" }, h = /* @__PURE__ */ l({
	__name: "gantt",
	setup(l) {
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
		], g = s("week"), _ = s(""), v = (e) => {
			e && (g.value = e);
		};
		return (s, l) => (a(), i("div", p, [
			e(c(f), {
				type: "single",
				variant: "outline",
				"model-value": g.value,
				"aria-label": "Масштаб графика",
				"onUpdate:modelValue": v
			}, {
				default: t(() => [
					e(c(d), { value: "day" }, {
						default: t(() => [...l[1] ||= [n("Дни", -1)]]),
						_: 1
					}),
					e(c(d), { value: "week" }, {
						default: t(() => [...l[2] ||= [n("Недели", -1)]]),
						_: 1
					}),
					e(c(d), { value: "month" }, {
						default: t(() => [...l[3] ||= [n("Месяцы", -1)]]),
						_: 1
					})
				]),
				_: 1
			}, 8, ["model-value"]),
			e(c(u), {
				tasks: h,
				scale: g.value,
				today: "2026-11-30",
				label: "План запуска линии",
				clickable: "",
				onTaskClick: l[0] ||= (e) => _.value = e.title
			}, null, 8, ["scale"]),
			o("p", m, "Открыта задача: " + r(_.value || "не выбрана"), 1)
		]));
	}
});
export { h as default };
