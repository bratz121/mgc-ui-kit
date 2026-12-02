import { S as e } from "./icons-DUHXw6Kw.js";
import { C as t, H as n, Xa as r, al as i, mr as a } from "./dist-BQobIqa8.js";
import { t as o } from "./_plugin-vue2_normalizer-BsQCPe9D.js";
var s = (/* @__PURE__ */ o({
	__name: "behaviour",
	setup(o) {
		return {
			__sfc: !0,
			save: () => new Promise((e) => setTimeout(e, 900)),
			stop: () => i.error("Линия остановлена"),
			SaveIcon: e,
			AsyncButton: t,
			Button: n,
			HoldButton: a,
			Spinner: r
		};
	}
}, function() {
	var e = this, t = e._self._c, n = e._self._setupProxy;
	return t("div", { staticClass: "mgc:flex mgc:flex-wrap mgc:items-center mgc:gap-2" }, [
		t(n.AsyncButton, { attrs: { action: n.save } }, [t(n.SaveIcon, { attrs: { "data-icon": "inline-start" } }), e._v("Сохранить")], 1),
		t(n.HoldButton, { on: { confirm: n.stop } }, [e._v("Остановить линию")]),
		t(n.Button, { attrs: {
			variant: "outline",
			disabled: ""
		} }, [t(n.Spinner), e._v("Загрузка")], 1)
	], 1);
}, [], !1, null, null, null, null)).exports;
export { s as default };
