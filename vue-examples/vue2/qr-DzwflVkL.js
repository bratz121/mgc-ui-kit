import { Si as e, Zn as t, br as n, ll as r, nr as i, ra as a } from "./dist-C3A6L5VY.js";
import { t as o } from "./_plugin-vue2_normalizer-BsQCPe9D.js";
var s = (/* @__PURE__ */ o({
	__name: "qr",
	setup(o) {
		return {
			__sfc: !0,
			value: r("ПР-114 · Пресс гидравлический · Участок сборки"),
			level: r("M"),
			Field: t,
			FieldLabel: i,
			Input: n,
			NativeSelect: e,
			QrCode: a
		};
	}
}, function() {
	var e = this, t = e._self._c, n = e._self._setupProxy;
	return t("div", { staticClass: "mgc:flex mgc:w-full mgc:flex-wrap mgc:items-start mgc:gap-6" }, [t("div", { staticClass: "mgc:flex mgc:min-w-64 mgc:flex-1 mgc:flex-col mgc:gap-3" }, [t(n.Field, [t(n.FieldLabel, { attrs: { for: "vue-qr-value" } }, [e._v("Что зашифровать")]), t(n.Input, {
		attrs: { id: "vue-qr-value" },
		model: {
			value: n.value,
			callback: function(e) {
				n.value = e;
			},
			expression: "value"
		}
	})], 1), t(n.Field, [t(n.FieldLabel, { attrs: { for: "vue-qr-level" } }, [e._v("Запас на повреждение этикетки")]), t(n.NativeSelect, {
		staticClass: "mgc:w-full",
		attrs: { id: "vue-qr-level" },
		model: {
			value: n.level,
			callback: function(e) {
				n.level = e;
			},
			expression: "level"
		}
	}, [
		t("option", { attrs: { value: "L" } }, [e._v("L — 7%, самый компактный")]),
		t("option", { attrs: { value: "M" } }, [e._v("M — 15%, по умолчанию")]),
		t("option", { attrs: { value: "Q" } }, [e._v("Q — 25%")]),
		t("option", { attrs: { value: "H" } }, [e._v("H — 30%, для цеха с грязью и маслом")])
	])], 1)], 1), t(n.QrCode, { attrs: {
		value: n.value,
		"error-level": n.level,
		caption: "ПР-114"
	} })], 1);
}, [], !1, null, null, null, null)).exports;
export { s as default };
