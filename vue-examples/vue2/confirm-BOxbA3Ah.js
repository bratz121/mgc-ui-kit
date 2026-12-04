import { $a as e, H as t, Vt as n, ll as r } from "./dist-CfeU8Hgd.js";
import { t as i } from "./_plugin-vue2_normalizer-BsQCPe9D.js";
var a = (/* @__PURE__ */ i({
	__name: "confirm",
	setup(i) {
		let a = r(!1);
		return {
			__sfc: !0,
			deleted: a,
			remove: () => new Promise((e) => setTimeout(() => {
				a.value = !0, e();
			}, 600)),
			Button: t,
			ConfirmPopover: n,
			StatusBadge: e
		};
	}
}, function() {
	var e = this, t = e._self._c, n = e._self._setupProxy;
	return t("div", { staticClass: "mgc:flex mgc:flex-wrap mgc:items-center mgc:gap-3" }, [
		t(n.ConfirmPopover, { attrs: {
			title: "Удалить заявку ЗН-2026-00481?",
			description: "Восстановить можно из корзины в течение 30 дней.",
			"confirm-label": "Удалить",
			destructive: "",
			"on-confirm": n.remove
		} }, [t(n.Button, { attrs: {
			variant: "outline",
			disabled: n.deleted
		} }, [e._v("Удалить заявку")])], 1),
		t("p", {
			staticClass: "mgc:text-sm mgc:text-muted-foreground",
			attrs: { role: "status" }
		}, [n.deleted ? t(n.StatusBadge, { attrs: {
			status: "cancelled",
			label: "Заявка удалена"
		} }) : [e._v("Нажмите — подтверждение появится рядом с кнопкой.")]], 2),
		n.deleted ? t(n.Button, {
			attrs: {
				variant: "ghost",
				size: "sm"
			},
			on: { click: function(e) {
				n.deleted = !1;
			} }
		}, [e._v("Вернуть")]) : e._e()
	], 1);
}, [], !1, null, null, null, null)).exports;
export { a as default };
