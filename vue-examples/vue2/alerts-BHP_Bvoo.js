import { A as e, c as t, u as n } from "./icons-DAQqA3wV.js";
import { c as r, l as i, x as a } from "./dist-BeDrfJxo.js";
import { t as o } from "./_plugin-vue2_normalizer-BsQCPe9D.js";
var s = (/* @__PURE__ */ o({
	__name: "alerts",
	setup(o) {
		return {
			__sfc: !0,
			CircleCheckIcon: t,
			ClockIcon: n,
			TriangleAlertIcon: e,
			Alert: r,
			AlertDescription: i,
			AlertTitle: a
		};
	}
}, function() {
	var e = this, t = e._self._c, n = e._self._setupProxy;
	return t("div", { staticClass: "mgc:grid mgc:w-full mgc:gap-3 mgc:md:grid-cols-2" }, [
		t(n.Alert, { attrs: { variant: "success" } }, [
			t(n.CircleCheckIcon),
			t(n.AlertTitle, [e._v("План выполнен")]),
			t(n.AlertDescription, [e._v("Смена 2 выпустила 1 284 детали.")])
		], 1),
		t(n.Alert, { attrs: { variant: "info" } }, [
			t(n.ClockIcon),
			t(n.AlertTitle, [e._v("Плановая остановка")]),
			t(n.AlertDescription, [e._v("Линия 3 — 01.12.2026, 08:00–12:00.")])
		], 1),
		t(n.Alert, { attrs: { variant: "warning" } }, [
			t(n.TriangleAlertIcon),
			t(n.AlertTitle, [e._v("Срок ППР истекает")]),
			t(n.AlertDescription, [e._v("Пресс П-400 — до 30.11.2026.")])
		], 1),
		t(n.Alert, { attrs: { variant: "critical" } }, [
			t(n.TriangleAlertIcon),
			t(n.AlertTitle, [e._v("Аварийная остановка")]),
			t(n.AlertDescription, [e._v("Линия 1 стоит 14 минут.")])
		], 1)
	], 1);
}, [], !1, null, null, null, null)).exports;
export { s as default };
