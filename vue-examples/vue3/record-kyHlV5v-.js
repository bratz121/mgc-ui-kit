import { Jt as e, X as t, et as n, nn as r, nt as i, q as a, xt as o } from "./PopperRoot-B1MCp0uD.js";
import { ki as s, ot as c, w as l } from "./isolated-B96tTngu.js";
// packages/ui-vue/examples/workflow-records/record.vue?vue&type=script&setup=true&lang.ts
var u = { class: "mgc:grid mgc:w-full mgc:min-w-0 mgc:items-start mgc:gap-4 mgc:lg:grid-cols-2" }, d = { class: "mgc:grid mgc:min-w-0 mgc:gap-3" }, f = /* @__PURE__ */ i({
	__name: "record",
	setup(i) {
		let f = [{
			id: "status",
			label: "Статус",
			before: "На осмотре",
			after: "В работе"
		}, {
			id: "owner",
			label: "Исполнитель",
			before: null,
			after: "Мастер смены"
		}], p = e([{
			id: "n1",
			title: "Назначен исполнитель",
			unread: !0,
			timeLabel: "09:20"
		}, {
			id: "n2",
			title: "Подготовлена карта осмотра",
			unread: !0,
			timeLabel: "09:16"
		}]), m = e([{
			id: "report",
			name: "Карта осмотра.pdf",
			detail: "1,2 МБ"
		}, {
			id: "meter",
			name: "Показания.csv",
			detail: "14 КБ"
		}]);
		function h(e, t) {
			p.value = p.value.map((n) => n.id === e ? {
				...n,
				unread: !t
			} : n);
		}
		function g() {
			p.value = p.value.map((e) => ({
				...e,
				unread: !1
			}));
		}
		function _(e) {
			m.value = m.value.filter((t) => t.id !== e);
		}
		return (e, i) => (o(), t("div", u, [n(r(s), {
			items: p.value,
			"on-read-change": h,
			"on-read-all": g
		}, null, 8, ["items"]), a("div", d, [n(r(c), { changes: f }), n(r(l), {
			items: m.value,
			"on-remove": _
		}, null, 8, ["items"])])]));
	}
});
export { f as default };
