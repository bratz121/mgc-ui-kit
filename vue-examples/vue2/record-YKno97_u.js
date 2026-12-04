import { Ai as e, ll as t, ot as n, w as r } from "./dist-CfeU8Hgd.js";
import { t as i } from "./_plugin-vue2_normalizer-BsQCPe9D.js";
var a = (/* @__PURE__ */ i({
	__name: "record",
	setup(i) {
		let a = [{
			id: "status",
			label: "Статус",
			before: "На осмотре",
			after: "В работе"
		}, {
			id: "owner",
			label: "Исполнитель",
			before: null,
			after: "Мастер смены"
		}], o = t([{
			id: "n1",
			title: "Назначен исполнитель",
			unread: !0,
			timeLabel: "09:20"
		}, {
			id: "n2",
			title: "Подготовлена карта осмотра",
			unread: !0,
			timeLabel: "09:16"
		}]), s = t([{
			id: "report",
			name: "Карта осмотра.pdf",
			detail: "1,2 МБ"
		}, {
			id: "meter",
			name: "Показания.csv",
			detail: "14 КБ"
		}]);
		function c(e, t) {
			o.value = o.value.map((n) => n.id === e ? {
				...n,
				unread: !t
			} : n);
		}
		function l() {
			o.value = o.value.map((e) => ({
				...e,
				unread: !1
			}));
		}
		function u(e) {
			s.value = s.value.filter((t) => t.id !== e);
		}
		return {
			__sfc: !0,
			changes: a,
			notifications: o,
			attachments: s,
			read: c,
			readAll: l,
			remove: u,
			AttachmentList: r,
			ChangeList: n,
			NotificationInbox: e
		};
	}
}, function() {
	var e = this, t = e._self._c, n = e._self._setupProxy;
	return t("div", { staticClass: "mgc:grid mgc:w-full mgc:min-w-0 mgc:items-start mgc:gap-4 mgc:lg:grid-cols-2" }, [t(n.NotificationInbox, { attrs: {
		items: n.notifications,
		"on-read-change": n.read,
		"on-read-all": n.readAll
	} }), t("div", { staticClass: "mgc:grid mgc:min-w-0 mgc:gap-3" }, [t(n.ChangeList, { attrs: { changes: n.changes } }), t(n.AttachmentList, { attrs: {
		items: n.attachments,
		"on-remove": n.remove
	} })], 1)], 1);
}, [], !1, null, null, null, null)).exports;
export { a as default };
