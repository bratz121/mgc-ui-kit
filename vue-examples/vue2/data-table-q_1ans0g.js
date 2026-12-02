import { x as e } from "./icons-DUHXw6Kw.js";
import { $a as t, Go as n, H as r, Jo as i, Uo as a, Yo as o, in as s, ll as c } from "./dist-BQobIqa8.js";
import { t as l } from "./_plugin-vue2_normalizer-BsQCPe9D.js";
import { it as u } from "./PopperContent-C2PoOZ0T.js";
// packages/ui-vue2/dist/lib/ui-vue2/src/h.js
var d = ((e, ...t) => u(a(e), ...t)), f = (/* @__PURE__ */ l({
	__name: "data-table",
	setup(a) {
		let l = [
			"Прессовый цех",
			"Сварочный цех",
			"Окрасочный цех"
		], u = [
			"Замена гидроцилиндра",
			"Течь масла",
			"Калибровка датчика",
			"Сбой ЧПУ"
		];
		return {
			__sfc: !0,
			WORKSHOPS: l,
			WORKS: u,
			orders: c(Array.from({ length: 23 }, (e, t) => ({
				id: `ЗН-2026-${481 + t}`,
				title: u[t % 4],
				workshop: l[t % 3],
				status: n[t % n.length].key,
				hours: t * 7 % 19 + .5
			}))),
			opened: c("—"),
			columns: [
				i(),
				{
					accessorKey: "id",
					header: o("Номер"),
					meta: {
						label: "Номер",
						mobile: "subtitle"
					}
				},
				{
					accessorKey: "title",
					header: o("Работа"),
					meta: {
						label: "Работа",
						mobile: "title",
						grow: !0,
						filter: "text"
					},
					cell: (e) => d("span", { class: "mgc:block mgc:truncate" }, e.getValue())
				},
				{
					accessorKey: "workshop",
					header: o("Цех"),
					meta: {
						label: "Цех",
						priority: 2,
						filter: "select"
					}
				},
				{
					accessorKey: "status",
					header: o("Статус"),
					meta: {
						label: "Статус",
						mobile: "badge"
					},
					cell: (e) => d(t, { status: e.getValue() })
				},
				{
					accessorKey: "hours",
					header: o("Часы"),
					meta: {
						label: "Часы",
						align: "right",
						priority: 1,
						filter: "range",
						unit: "ч"
					},
					cell: (e) => e.getValue().toLocaleString("ru-RU")
				}
			],
			PlusIcon: e,
			Button: r,
			DataTable: s
		};
	}
}, function() {
	var e = this, t = e._self._c, n = e._self._setupProxy;
	return t("div", { staticClass: "mgc:flex mgc:w-full mgc:flex-col mgc:gap-3" }, [t(n.DataTable, {
		attrs: {
			columns: n.columns,
			data: n.orders,
			caption: "Заявки на ремонт",
			"search-placeholder": "Поиск по заявкам"
		},
		on: { "row-click": function(e) {
			n.opened = e.id;
		} },
		scopedSlots: e._u([{
			key: "toolbar-actions",
			fn: function() {
				return [t(n.Button, [t(n.PlusIcon, { attrs: { "data-icon": "inline-start" } }), e._v("Новая")], 1)];
			},
			proxy: !0
		}, {
			key: "bulk-actions",
			fn: function({ rows: r, clear: i }) {
				return [t(n.Button, {
					attrs: {
						variant: "outline",
						size: "sm"
					},
					on: { click: i }
				}, [e._v("Закрыть заявки: " + e._s(r.length))])];
			}
		}])
	}), t("p", { staticClass: "mgc:text-sm mgc:text-muted-foreground" }, [e._v("Открыта заявка: " + e._s(n.opened))])], 1);
}, [], !1, null, null, null, null)).exports;
export { f as default };
