import { T as e } from "./icons-DdSNVCsN.js";
import { t } from "./h-3ihYtPnx.js";
import { H as n, Qo as r, an as i, io as a, is as o, rs as s, vl as c } from "./dist-DqEHP8pP.js";
import { t as l } from "./_plugin-vue2_normalizer-BsQCPe9D.js";
var u = (/* @__PURE__ */ l({
	__name: "data-table",
	setup(l) {
		let u = [
			"Прессовый цех",
			"Сварочный цех",
			"Окрасочный цех"
		], d = [
			"Замена гидроцилиндра",
			"Течь масла",
			"Калибровка датчика",
			"Сбой ЧПУ"
		];
		return {
			__sfc: !0,
			WORKSHOPS: u,
			WORKS: d,
			orders: c(Array.from({ length: 23 }, (e, t) => ({
				id: `ЗН-2026-${481 + t}`,
				title: d[t % 4],
				workshop: u[t % 3],
				status: r[t % r.length].key,
				hours: t * 7 % 19 + .5
			}))),
			opened: c("—"),
			columns: [
				s(),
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
					cell: (e) => t("span", { class: "mgc:block mgc:truncate" }, e.getValue())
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
					cell: (e) => t(a, { status: e.getValue() })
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
			Button: n,
			DataTable: i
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
export { u as default };
