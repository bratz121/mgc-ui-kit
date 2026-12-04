import { Ga as e, Xa as t, ea as n, na as r, ta as i } from "./dist-CfeU8Hgd.js";
import { t as a } from "./_plugin-vue2_normalizer-BsQCPe9D.js";
var o = (/* @__PURE__ */ a({
	__name: "progress",
	setup(a) {
		return {
			__sfc: !0,
			Progress: n,
			ProgressLabel: i,
			ProgressValue: r,
			Skeleton: e,
			Spinner: t
		};
	}
}, function() {
	var e = this, t = e._self._c, n = e._self._setupProxy;
	return t("div", { staticClass: "mgc:grid mgc:w-full mgc:gap-6 mgc:md:grid-cols-3" }, [
		t(n.Progress, { attrs: { value: 64 } }, [t(n.ProgressLabel, [e._v("Загрузка отчёта")]), t(n.ProgressValue)], 1),
		t("div", { staticClass: "mgc:flex mgc:flex-col mgc:gap-2" }, [t(n.Skeleton, { staticClass: "mgc:h-4 mgc:w-3/4" }), t(n.Skeleton, { staticClass: "mgc:h-4 mgc:w-1/2" })], 1),
		t("div", { staticClass: "mgc:flex mgc:items-center mgc:gap-2 mgc:text-sm" }, [t(n.Spinner), e._v("Загрузка")], 1)
	], 1);
}, [], !1, null, null, null, null)).exports;
export { o as default };
