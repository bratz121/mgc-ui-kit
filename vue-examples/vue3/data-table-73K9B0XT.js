import { $ as e, Cn as t, Jt as n, Lt as r, X as i, at as a, et as o, nn as s, nt as c, q as l, xt as u } from "./PopperRoot-B1MCp0uD.js";
import { $a as d, G as f, Go as p, Ko as m, Wc as h, in as g, va as _ } from "./isolated-C-c7tuuM.js";
// packages/ui-vue/examples/tables/data-table.vue?vue&type=script&setup=true&lang.ts
var v = { class: "mgc:flex mgc:w-full mgc:flex-col mgc:gap-3" }, y = { class: "mgc:text-sm mgc:text-muted-foreground" }, b = /* @__PURE__ */ c({
	__name: "data-table",
	setup(c) {
		let b = [
			"Прессовый цех",
			"Сварочный цех",
			"Окрасочный цех"
		], x = [
			"Замена гидроцилиндра",
			"Течь масла",
			"Калибровка датчика",
			"Сбой ЧПУ"
		], S = n(Array.from({ length: 23 }, (e, t) => ({
			id: `ЗН-2026-${481 + t}`,
			title: x[t % 4],
			workshop: b[t % 3],
			status: _[t % _.length].key,
			hours: t * 7 % 19 + .5
		}))), C = n("—"), w = [
			p(),
			{
				accessorKey: "id",
				header: m("Номер"),
				meta: {
					label: "Номер",
					mobile: "subtitle"
				}
			},
			{
				accessorKey: "title",
				header: m("Работа"),
				meta: {
					label: "Работа",
					mobile: "title",
					grow: !0,
					filter: "text"
				},
				cell: (e) => a("span", { class: "mgc:block mgc:truncate" }, e.getValue())
			},
			{
				accessorKey: "workshop",
				header: m("Цех"),
				meta: {
					label: "Цех",
					priority: 2,
					filter: "select"
				}
			},
			{
				accessorKey: "status",
				header: m("Статус"),
				meta: {
					label: "Статус",
					mobile: "badge"
				},
				cell: (e) => a(d, { status: e.getValue() })
			},
			{
				accessorKey: "hours",
				header: m("Часы"),
				meta: {
					label: "Часы",
					align: "right",
					priority: 1,
					filter: "range",
					unit: "ч"
				},
				cell: (e) => e.getValue().toLocaleString("ru-RU")
			}
		];
		return (n, a) => (u(), i("div", v, [o(s(g), {
			columns: w,
			data: S.value,
			caption: "Заявки на ремонт",
			"search-placeholder": "Поиск по заявкам",
			onRowClick: a[0] ||= (e) => C.value = e.id
		}, {
			"toolbar-actions": r(() => [o(s(f), null, {
				default: r(() => [o(s(h), { "data-icon": "inline-start" }), a[1] ||= e("Новая", -1)]),
				_: 1
			})]),
			"bulk-actions": r(({ rows: n, clear: i }) => [o(s(f), {
				variant: "outline",
				size: "sm",
				onClick: i
			}, {
				default: r(() => [e("Закрыть заявки: " + t(n.length), 1)]),
				_: 2
			}, 1032, ["onClick"])]),
			_: 1
		}, 8, ["data"]), l("p", y, "Открыта заявка: " + t(C.value), 1)]));
	}
});
export { b as default };
