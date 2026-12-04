import { Pi as e, ll as t } from "./dist-CfeU8Hgd.js";
import { t as n } from "./_plugin-vue2_normalizer-BsQCPe9D.js";
var r = (/* @__PURE__ */ n({
	__name: "ok-nok",
	setup(n) {
		return {
			__sfc: !0,
			bolts: t("ok"),
			leaks: t(null),
			OkNok: e
		};
	}
}, function() {
	var e = this, t = e._self._c, n = e._self._setupProxy;
	return t("div", { staticClass: "mgc:flex mgc:w-full mgc:max-w-xl mgc:flex-col mgc:gap-3 mgc:text-sm" }, [t("div", { staticClass: "mgc:flex mgc:items-center mgc:justify-between mgc:gap-4" }, [e._v("Затяжка болтов М12 "), t(n.OkNok, {
		attrs: { label: "Затяжка болтов М12" },
		model: {
			value: n.bolts,
			callback: function(e) {
				n.bolts = e;
			},
			expression: "bolts"
		}
	})], 1), t("div", { staticClass: "mgc:flex mgc:items-center mgc:justify-between mgc:gap-4" }, [e._v("Утечки масла "), t(n.OkNok, {
		attrs: {
			label: "Утечки масла",
			"allow-na": ""
		},
		model: {
			value: n.leaks,
			callback: function(e) {
				n.leaks = e;
			},
			expression: "leaks"
		}
	})], 1)]);
}, [], !1, null, null, null, null)).exports;
export { r as default };
