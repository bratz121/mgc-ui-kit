import { x as e } from "./icons-DUHXw6Kw.js";
import { H as t, Xn as n, a as r } from "./dist-BQobIqa8.js";
import { t as i } from "./_plugin-vue2_normalizer-BsQCPe9D.js";
var a = (/* @__PURE__ */ i({
	__name: "actions",
	setup(i) {
		return {
			__sfc: !0,
			PlusIcon: e,
			ActionBar: r,
			Button: t,
			Fab: n
		};
	}
}, function() {
	var e = this, t = e._self._c, n = e._self._setupProxy;
	return t("div", { staticClass: "mgc:grid mgc:w-full mgc:gap-6 mgc:md:grid-cols-2" }, [t("div", { staticClass: "mgc:flex mgc:h-40 mgc:flex-col mgc:overflow-hidden mgc:rounded-xl mgc:border" }, [t("div", { staticClass: "mgc:flex-1" }), t(n.ActionBar, [t(n.Button, { attrs: {
		variant: "outline",
		size: "lg"
	} }, [e._v("Назначить")]), t(n.Button, { attrs: { size: "lg" } }, [e._v("Взять в работу")])], 1)], 1), t("div", { staticClass: "mgc:relative mgc:h-40 mgc:overflow-hidden mgc:rounded-xl mgc:border" }, [t(n.Fab, {
		staticClass: "mgc:bottom-4",
		attrs: {
			icon: n.PlusIcon,
			label: "Новая заявка",
			extended: ""
		}
	})], 1)]);
}, [], !1, null, null, null, null)).exports;
export { a as default };
