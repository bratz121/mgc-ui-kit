import { ro as e, vl as t } from "./dist-BeDrfJxo.js";
import { t as n } from "./_plugin-vue2_normalizer-BsQCPe9D.js";
var r = (/* @__PURE__ */ n({
	__name: "states",
	setup(n) {
		let r = (e) => `2026-11-30T${e}:00`, i = {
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
		}, a = [{
			id: "line",
			label: "Линия сборки №1",
			segments: [
				{
					id: "1",
					state: "work",
					start: r("08:00"),
					end: r("09:40")
				},
				{
					id: "2",
					state: "setup",
					start: r("09:40"),
					end: r("10:05"),
					description: "Переналадка на ГМ-41"
				},
				{
					id: "3",
					state: "work",
					start: r("10:05"),
					end: r("12:10")
				},
				{
					id: "4",
					state: "stop",
					start: r("12:10"),
					end: r("12:24"),
					description: "Течь гидравлики, пресс ПР-114"
				},
				{
					id: "5",
					state: "work",
					start: r("12:24"),
					end: r("14:18")
				},
				{
					id: "6",
					state: "parts",
					start: r("14:18"),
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
				start: r("08:00"),
				end: r("09:40")
			}, {
				id: "2",
				state: "model",
				label: "ГМ-41",
				start: r("10:05")
			}]
		}], o = t("");
		return {
			__sfc: !0,
			at: r,
			states: i,
			rows: a,
			opened: o,
			open: (e) => o.value = e.description ?? "без комментария",
			StateTimeline: e
		};
	}
}, function() {
	var e = this, t = e._self._c, n = e._self._setupProxy;
	return t("div", { staticClass: "mgc:flex mgc:w-full mgc:flex-col mgc:gap-4" }, [t(n.StateTimeline, {
		attrs: {
			rows: n.rows,
			states: n.states,
			start: n.at("08:00"),
			end: n.at("20:00"),
			now: n.at("14:42"),
			label: "Смена 30.11.2026"
		},
		on: { "segment-click": n.open }
	}), t("p", { staticClass: "mgc:text-sm mgc:text-muted-foreground" }, [e._v("Открыт отрезок: " + e._s(n.opened || "не выбран"))])], 1);
}, [], !1, null, null, null, null)).exports;
export { r as default };
