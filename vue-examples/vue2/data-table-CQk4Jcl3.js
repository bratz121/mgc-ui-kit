import { v as e } from "./icons-CMdU5ViU.js";
import { Ft as t, Mi as n, P as r, aa as i, la as a, ps as o, sa as s, ua as c } from "./dist-BV4JR96J.js";
import { t as l } from "./_plugin-vue2_normalizer-BsQCPe9D.js";
import { it as u } from "./PopperContent-DU5zgYLn.js";
// packages/ui-vue2/dist/lib/ui-vue2/src/h.js
var d = ((e, ...t) => u(i(e), ...t)), f = (/* @__PURE__ */ l({
	__name: "data-table",
	setup(i) {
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
			orders: o(Array.from({ length: 23 }, (e, t) => ({
				id: `ЗН-2026-${481 + t}`,
				title: u[t % 4],
				workshop: l[t % 3],
				status: s[t % s.length].key,
				hours: t * 7 % 19 + .5
			}))),
			opened: o("—"),
			columns: [
				a(),
				{
					accessorKey: "id",
					header: c("Номер"),
					meta: {
						label: "Номер",
						mobile: "subtitle"
					}
				},
				{
					accessorKey: "title",
					header: c("Работа"),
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
					header: c("Цех"),
					meta: {
						label: "Цех",
						priority: 2,
						filter: "select"
					}
				},
				{
					accessorKey: "status",
					header: c("Статус"),
					meta: {
						label: "Статус",
						mobile: "badge"
					},
					cell: (e) => d(n, { status: e.getValue() })
				},
				{
					accessorKey: "hours",
					header: c("Часы"),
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
			DataTable: t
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
