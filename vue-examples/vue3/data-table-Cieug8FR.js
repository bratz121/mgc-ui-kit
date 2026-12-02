import { $ as e, It as t, Q as n, Sn as r, X as i, bt as a, it as o, q as s, qt as c, tn as l, tt as u } from "./PopperRoot-C2lkHtXO.js";
import { Ca as d, Hi as f, It as p, L as m, Sa as h, pi as g, ys as _ } from "./isolated-Bg_zYGkT.js";
// packages/ui-vue/examples/tables/data-table.vue?vue&type=script&setup=true&lang.ts
var v = { class: "mgc:flex mgc:w-full mgc:flex-col mgc:gap-3" }, y = { class: "mgc:text-sm mgc:text-muted-foreground" }, b = /* @__PURE__ */ u({
	__name: "data-table",
	setup(u) {
		let b = [
			"Прессовый цех",
			"Сварочный цех",
			"Окрасочный цех"
		], x = [
			"Замена гидроцилиндра",
			"Течь масла",
			"Калибровка датчика",
			"Сбой ЧПУ"
		], S = c(Array.from({ length: 23 }, (e, t) => ({
			id: `ЗН-2026-${481 + t}`,
			title: x[t % 4],
			workshop: b[t % 3],
			status: g[t % g.length].key,
			hours: t * 7 % 19 + .5
		}))), C = c("—"), w = [
			h(),
			{
				accessorKey: "id",
				header: d("Номер"),
				meta: {
					label: "Номер",
					mobile: "subtitle"
				}
			},
			{
				accessorKey: "title",
				header: d("Работа"),
				meta: {
					label: "Работа",
					mobile: "title",
					grow: !0,
					filter: "text"
				},
				cell: (e) => o("span", { class: "mgc:block mgc:truncate" }, e.getValue())
			},
			{
				accessorKey: "workshop",
				header: d("Цех"),
				meta: {
					label: "Цех",
					priority: 2,
					filter: "select"
				}
			},
			{
				accessorKey: "status",
				header: d("Статус"),
				meta: {
					label: "Статус",
					mobile: "badge"
				},
				cell: (e) => o(f, { status: e.getValue() })
			},
			{
				accessorKey: "hours",
				header: d("Часы"),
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
		return (o, c) => (a(), i("div", v, [e(l(p), {
			columns: w,
			data: S.value,
			caption: "Заявки на ремонт",
			"search-placeholder": "Поиск по заявкам",
			onRowClick: c[0] ||= (e) => C.value = e.id
		}, {
			"toolbar-actions": t(() => [e(l(m), null, {
				default: t(() => [e(l(_), { "data-icon": "inline-start" }), c[1] ||= n("Новая", -1)]),
				_: 1
			})]),
			"bulk-actions": t(({ rows: i, clear: a }) => [e(l(m), {
				variant: "outline",
				size: "sm",
				onClick: a
			}, {
				default: t(() => [n("Закрыть заявки: " + r(i.length), 1)]),
				_: 2
			}, 1032, ["onClick"])]),
			_: 1
		}, 8, ["data"]), s("p", y, "Открыта заявка: " + r(C.value), 1)]));
	}
});
export { b as default };
