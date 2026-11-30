import { $ as e, Ft as t, Kt as n, Q as r, X as i, bt as a, en as o, it as s, q as c, tt as l, xn as u } from "./PopperRoot-DIwaw-Cj.js";
import { t as d } from "./plus-BtlY5zxk.js";
import { Ft as f, L as p, Mi as m, ii as h, oa as g, sa as _ } from "./isolated-CWv4uJsU.js";
// packages/ui-vue/examples/tables/data-table.vue?vue&type=script&setup=true&lang.ts
var v = { class: "mgc:flex mgc:w-full mgc:flex-col mgc:gap-3" }, y = { class: "mgc:text-sm mgc:text-muted-foreground" }, b = /* @__PURE__ */ l({
	__name: "data-table",
	setup(l) {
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
			status: h[t % h.length].key,
			hours: t * 7 % 19 + .5
		}))), C = n("—"), w = [
			g(),
			{
				accessorKey: "id",
				header: _("Номер"),
				meta: {
					label: "Номер",
					mobile: "subtitle"
				}
			},
			{
				accessorKey: "title",
				header: _("Работа"),
				meta: {
					label: "Работа",
					mobile: "title",
					grow: !0,
					filter: "text"
				},
				cell: (e) => s("span", { class: "mgc:block mgc:truncate" }, e.getValue())
			},
			{
				accessorKey: "workshop",
				header: _("Цех"),
				meta: {
					label: "Цех",
					priority: 2,
					filter: "select"
				}
			},
			{
				accessorKey: "status",
				header: _("Статус"),
				meta: {
					label: "Статус",
					mobile: "badge"
				},
				cell: (e) => s(m, { status: e.getValue() })
			},
			{
				accessorKey: "hours",
				header: _("Часы"),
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
		return (n, s) => (a(), i("div", v, [e(o(f), {
			columns: w,
			data: S.value,
			caption: "Заявки на ремонт",
			"search-placeholder": "Поиск по заявкам",
			onRowClick: s[0] ||= (e) => C.value = e.id
		}, {
			"toolbar-actions": t(() => [e(o(p), null, {
				default: t(() => [e(o(d), { "data-icon": "inline-start" }), s[1] ||= r("Новая", -1)]),
				_: 1
			})]),
			"bulk-actions": t(({ rows: n, clear: i }) => [e(o(p), {
				variant: "outline",
				size: "sm",
				onClick: i
			}, {
				default: t(() => [r("Закрыть заявки: " + u(n.length), 1)]),
				_: 2
			}, 1032, ["onClick"])]),
			_: 1
		}, 8, ["data"]), c("p", y, "Открыта заявка: " + u(C.value), 1)]));
	}
});
export { b as default };
