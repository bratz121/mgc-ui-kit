import { Cn as e, Jt as t, X as n, at as r, et as i, nn as a, nt as o, q as s, xt as c } from "./PopperRoot-B1MCp0uD.js";
import { $o as l, Ca as u, Zo as d, an as f, io as p } from "./isolated-B8xG9IF4.js";
// packages/ui-vue/examples/tables/server.vue?vue&type=script&setup=true&lang.ts
var m = { class: "mgc:flex mgc:w-full mgc:flex-col mgc:gap-3" }, h = ["data-aborted"], g = /* @__PURE__ */ o({
	__name: "server",
	setup(o) {
		let g = [
			"Прессовый цех",
			"Сварочный цех",
			"Окрасочный цех"
		], _ = [
			"Замена гидроцилиндра",
			"Течь масла",
			"Калибровка датчика",
			"Сбой ЧПУ"
		], v = Array.from({ length: 2400 }, (e, t) => ({
			id: `ЗН-2026-${String(2400 - t).padStart(5, "0")}`,
			title: _[t % 4],
			workshop: g[t % 3],
			status: u[t % u.length].key,
			hours: t * 7 % 19 + .5
		})), y = (e) => e.id, b = t({
			rows: [],
			rowCount: 0
		}), x = t(!0), S = t("…"), C = t(0);
		function w(e, { signal: t }) {
			S.value = JSON.stringify(e), x.value = !0;
			let n = setTimeout(() => {
				b.value = d(v, e, {
					value: (e, t) => e[t],
					filterKinds: {
						workshop: "select",
						hours: "range"
					},
					searchIn: ["id", "title"]
				}), x.value = !1;
			}, 450);
			t.addEventListener("abort", () => {
				clearTimeout(n), C.value++;
			});
		}
		let T = [
			{
				accessorKey: "id",
				header: l("Номер"),
				meta: {
					label: "Номер",
					mobile: "subtitle"
				}
			},
			{
				accessorKey: "title",
				header: l("Работа"),
				meta: {
					label: "Работа",
					mobile: "title",
					grow: !0
				}
			},
			{
				accessorKey: "workshop",
				header: l("Цех"),
				meta: {
					label: "Цех",
					priority: 2,
					filter: "select",
					filterOptions: g.map((e) => ({
						value: e,
						label: e,
						count: 800
					}))
				}
			},
			{
				accessorKey: "status",
				header: l("Статус"),
				meta: {
					label: "Статус",
					mobile: "badge"
				},
				cell: (e) => r(p, { status: e.getValue() })
			},
			{
				accessorKey: "hours",
				header: l("Часы"),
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
		return (t, r) => (c(), n("div", m, [i(a(f), {
			columns: T,
			data: b.value.rows,
			"row-count": b.value.rowCount,
			loading: x.value,
			"get-row-id": y,
			caption: "Заявки с сервера",
			"search-placeholder": "Номер или работа",
			onQueryChange: w
		}, null, 8, [
			"data",
			"row-count",
			"loading"
		]), s("pre", {
			"aria-label": "Последний запрос к серверу",
			"data-aborted": C.value,
			class: "mgc:rounded-lg mgc:bg-muted/40 mgc:break-all mgc:whitespace-pre-wrap mgc:px-3 mgc:py-2 mgc:font-mono mgc:text-xs mgc:text-muted-foreground"
		}, e(S.value), 9, h)]));
	}
});
export { g as default };
