import { an as e, is as t } from "./dist-DqEHP8pP.js";
import { t as n } from "./_plugin-vue2_normalizer-BsQCPe9D.js";
var r = (/* @__PURE__ */ n({
	__name: "virtual",
	setup(n) {
		let r = [
			"Линия сборки №1",
			"Линия сборки №2",
			"Линия окраски",
			"Прессовый участок"
		], i = [
			"Пуск",
			"Остановка",
			"Переналадка",
			"Нет комплектующих",
			"Авария",
			"Работа"
		], a = (e) => String(e).padStart(2, "0");
		return {
			__sfc: !0,
			LINES: r,
			EVENTS: i,
			pad: a,
			events: Array.from({ length: 5e3 }, (e, t) => {
				let n = /* @__PURE__ */ new Date(Date.UTC(2026, 10, 27, 8) - t * 97e3);
				return {
					n: 5e3 - t,
					time: `${a(n.getUTCDate())}.${a(n.getUTCMonth() + 1)} ${a(n.getUTCHours())}:${a(n.getUTCMinutes())}:${a(n.getUTCSeconds())}`,
					line: r[t * 7 % r.length],
					event: i[t * 5 % i.length],
					minutes: t * 13 % 47
				};
			}),
			rowId: (e) => String(e.n),
			columns: [
				{
					accessorKey: "n",
					header: t("№"),
					meta: {
						label: "№",
						align: "right",
						mobile: "subtitle"
					}
				},
				{
					accessorKey: "time",
					header: "Время",
					meta: { label: "Время" }
				},
				{
					accessorKey: "line",
					header: t("Линия"),
					meta: {
						label: "Линия",
						filter: "select",
						priority: 1
					}
				},
				{
					accessorKey: "event",
					header: t("Событие"),
					meta: {
						label: "Событие",
						mobile: "title",
						grow: !0,
						filter: "select"
					}
				},
				{
					accessorKey: "minutes",
					header: t("Длительность"),
					meta: {
						label: "Длительность",
						align: "right",
						filter: "range",
						unit: "мин"
					},
					cell: (e) => `${e.getValue()} мин`
				}
			],
			DataTable: e
		};
	}
}, function() {
	var e = this, t = e._self._c, n = e._self._setupProxy;
	return t(n.DataTable, {
		staticClass: "mgc:w-full",
		attrs: {
			columns: n.columns,
			data: n.events,
			"get-row-id": n.rowId,
			virtual: "",
			"max-height": "28rem",
			"initial-density": "compact",
			caption: "Журнал событий линии",
			"search-placeholder": "Поиск по журналу"
		}
	});
}, [], !1, null, null, null, null)).exports;
export { r as default };
