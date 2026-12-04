import { J as e, nn as t, nt as n, xt as r } from "./PopperRoot-B1MCp0uD.js";
import { Ko as i, in as a } from "./isolated-C-c7tuuM.js";
// packages/ui-vue/examples/tables/virtual.vue
var o = /* @__PURE__ */ n({
	__name: "virtual",
	setup(n) {
		let o = [
			"Линия сборки №1",
			"Линия сборки №2",
			"Линия окраски",
			"Прессовый участок"
		], s = [
			"Пуск",
			"Остановка",
			"Переналадка",
			"Нет комплектующих",
			"Авария",
			"Работа"
		], c = (e) => String(e).padStart(2, "0"), l = Array.from({ length: 5e3 }, (e, t) => {
			let n = /* @__PURE__ */ new Date(Date.UTC(2026, 10, 27, 8) - t * 97e3);
			return {
				n: 5e3 - t,
				time: `${c(n.getUTCDate())}.${c(n.getUTCMonth() + 1)} ${c(n.getUTCHours())}:${c(n.getUTCMinutes())}:${c(n.getUTCSeconds())}`,
				line: o[t * 7 % o.length],
				event: s[t * 5 % s.length],
				minutes: t * 13 % 47
			};
		}), u = (e) => String(e.n), d = [
			{
				accessorKey: "n",
				header: i("№"),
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
				header: i("Линия"),
				meta: {
					label: "Линия",
					filter: "select",
					priority: 1
				}
			},
			{
				accessorKey: "event",
				header: i("Событие"),
				meta: {
					label: "Событие",
					mobile: "title",
					grow: !0,
					filter: "select"
				}
			},
			{
				accessorKey: "minutes",
				header: i("Длительность"),
				meta: {
					label: "Длительность",
					align: "right",
					filter: "range",
					unit: "мин"
				},
				cell: (e) => `${e.getValue()} мин`
			}
		];
		return (n, i) => (r(), e(t(a), {
			class: "mgc:w-full",
			columns: d,
			data: t(l),
			"get-row-id": u,
			virtual: "",
			"max-height": "28rem",
			"initial-density": "compact",
			caption: "Журнал событий линии",
			"search-placeholder": "Поиск по журналу"
		}, null, 8, ["data"]));
	}
});
export { o as default };
