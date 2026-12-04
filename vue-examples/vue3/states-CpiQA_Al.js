import { Cn as e, Jt as t, X as n, et as r, nn as i, nt as a, q as o, xt as s } from "./PopperRoot-B1MCp0uD.js";
import { Qa as c } from "./isolated-CnIcWZmI.js";
// packages/ui-vue/examples/timelines/states.vue?vue&type=script&setup=true&lang.ts
var l = { class: "mgc:flex mgc:w-full mgc:flex-col mgc:gap-4" }, u = { class: "mgc:text-sm mgc:text-muted-foreground" }, d = /* @__PURE__ */ a({
	__name: "states",
	setup(a) {
		let d = (e) => `2026-11-30T${e}:00`, f = {
			work: {
				label: "Работа",
				tone: "success"
			},
			stop: {
				label: "Авария",
				tone: "critical"
			},
			setup: {
				label: "Наладка",
				color: "var(--chart-1)"
			},
			parts: {
				label: "Нет комплектующих",
				color: "var(--chart-3)"
			},
			model: { label: "Модель" }
		}, p = [{
			id: "line",
			label: "Линия сборки №1",
			segments: [
				{
					id: "1",
					state: "work",
					start: d("08:00"),
					end: d("09:40")
				},
				{
					id: "2",
					state: "setup",
					start: d("09:40"),
					end: d("10:05"),
					description: "Переналадка на ГМ-41"
				},
				{
					id: "3",
					state: "work",
					start: d("10:05"),
					end: d("12:10")
				},
				{
					id: "4",
					state: "stop",
					start: d("12:10"),
					end: d("12:24"),
					description: "Течь гидравлики, пресс ПР-114"
				},
				{
					id: "5",
					state: "work",
					start: d("12:24"),
					end: d("14:18")
				},
				{
					id: "6",
					state: "parts",
					start: d("14:18"),
					description: "Ждём корпуса со склада"
				}
			]
		}, {
			id: "models",
			label: "Модели",
			showLabels: !0,
			segments: [{
				id: "1",
				state: "model",
				label: "ПР-114",
				start: d("08:00"),
				end: d("09:40")
			}, {
				id: "2",
				state: "model",
				label: "ГМ-41",
				start: d("10:05")
			}]
		}], m = t(""), h = (e) => m.value = e.description ?? "без комментария";
		return (t, a) => (s(), n("div", l, [r(i(c), {
			rows: p,
			states: f,
			start: d("08:00"),
			end: d("20:00"),
			now: d("14:42"),
			label: "Смена 30.11.2026",
			onSegmentClick: h
		}, null, 8, [
			"start",
			"end",
			"now"
		]), o("p", u, "Открыт отрезок: " + e(m.value || "не выбран"), 1)]));
	}
});
export { d as default };
