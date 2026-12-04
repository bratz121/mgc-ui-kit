import { $a as e, Go as t, Jo as n, Xo as r, in as i, ul as a } from "./dist-CgV6gopk.js";
import { t as o } from "./h-BguL3Hme.js";
import { t as s } from "./_plugin-vue2_normalizer-BsQCPe9D.js";
var c = (/* @__PURE__ */ s({
	__name: "server",
	setup(s) {
		let c = [
			"Прессовый цех",
			"Сварочный цех",
			"Окрасочный цех"
		], l = [
			"Замена гидроцилиндра",
			"Течь масла",
			"Калибровка датчика",
			"Сбой ЧПУ"
		], u = Array.from({ length: 2400 }, (e, n) => ({
			id: `ЗН-2026-${String(2400 - n).padStart(5, "0")}`,
			title: l[n % 4],
			workshop: c[n % 3],
			status: t[n % t.length].key,
			hours: n * 7 % 19 + .5
		})), d = (e) => e.id, f = a({
			rows: [],
			rowCount: 0
		}), p = a(!0), m = a("…"), h = a(0);
		function g(e, { signal: t }) {
			m.value = JSON.stringify(e), p.value = !0;
			let r = setTimeout(() => {
				f.value = n(u, e, {
					value: (e, t) => e[t],
					filterKinds: {
						workshop: "select",
						hours: "range"
					},
					searchIn: ["id", "title"]
				}), p.value = !1;
			}, 450);
			t.addEventListener("abort", () => {
				clearTimeout(r), h.value++;
			});
		}
		return {
			__sfc: !0,
			WORKSHOPS: c,
			WORKS: l,
			SERVER: u,
			rowId: d,
			page: f,
			loading: p,
			last: m,
			aborted: h,
			load: g,
			columns: [
				{
					accessorKey: "id",
					header: r("Номер"),
					meta: {
						label: "Номер",
						mobile: "subtitle"
					}
				},
				{
					accessorKey: "title",
					header: r("Работа"),
					meta: {
						label: "Работа",
						mobile: "title",
						grow: !0
					}
				},
				{
					accessorKey: "workshop",
					header: r("Цех"),
					meta: {
						label: "Цех",
						priority: 2,
						filter: "select",
						filterOptions: c.map((e) => ({
							value: e,
							label: e,
							count: 800
						}))
					}
				},
				{
					accessorKey: "status",
					header: r("Статус"),
					meta: {
						label: "Статус",
						mobile: "badge"
					},
					cell: (t) => o(e, { status: t.getValue() })
				},
				{
					accessorKey: "hours",
					header: r("Часы"),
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
			DataTable: i
		};
	}
}, function() {
	var e = this, t = e._self._c, n = e._self._setupProxy;
	return t("div", { staticClass: "mgc:flex mgc:w-full mgc:flex-col mgc:gap-3" }, [t(n.DataTable, {
		attrs: {
			columns: n.columns,
			data: n.page.rows,
			"row-count": n.page.rowCount,
			loading: n.loading,
			"get-row-id": n.rowId,
			caption: "Заявки с сервера",
			"search-placeholder": "Номер или работа"
		},
		on: { "query-change": n.load }
	}), t("pre", {
		staticClass: "mgc:rounded-lg mgc:bg-muted/40 mgc:break-all mgc:whitespace-pre-wrap mgc:px-3 mgc:py-2 mgc:font-mono mgc:text-xs mgc:text-muted-foreground",
		attrs: {
			"aria-label": "Последний запрос к серверу",
			"data-aborted": n.aborted
		}
	}, [e._v(e._s(n.last))])], 1);
}, [], !1, null, null, null, null)).exports;
export { c as default };
