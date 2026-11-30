import { E as e, Mi as t, sa as n } from "./dist-BV4JR96J.js";
import { t as r } from "./_plugin-vue2_normalizer-BsQCPe9D.js";
var i = (/* @__PURE__ */ r({
	__name: "statuses",
	setup(r) {
		return {
			__sfc: !0,
			Badge: e,
			STATUS_LIST: n,
			StatusBadge: t
		};
	}
}, function() {
	var e = this, t = e._self._c, n = e._self._setupProxy;
	return t("div", { staticClass: "mgc:flex mgc:flex-col mgc:gap-4" }, [t("div", { staticClass: "mgc:flex mgc:flex-wrap mgc:items-center mgc:gap-2" }, e._l(n.STATUS_LIST, function(e) {
		return t(n.StatusBadge, {
			key: e.key,
			attrs: { status: e.key }
		});
	}), 1), t("div", { staticClass: "mgc:flex mgc:flex-wrap mgc:items-center mgc:gap-2" }, [
		t(n.Badge, [e._v("Основной")]),
		t(n.Badge, { attrs: { variant: "secondary" } }, [e._v("Вторичный")]),
		t(n.Badge, { attrs: { variant: "outline" } }, [e._v("Сварка")]),
		t(n.Badge, { attrs: { variant: "success" } }, [e._v("+2,4%")]),
		t(n.Badge, { attrs: { variant: "warning" } }, [e._v("Внимание")]),
		t(n.Badge, { attrs: { variant: "destructive" } }, [e._v("Авария")]),
		t(n.Badge, { attrs: { variant: "module" } }, [e._v("Модуль")])
	], 1)]);
}, [], !1, null, null, null, null)).exports;
export { i as default };
