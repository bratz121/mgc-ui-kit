import { _a as e, va as t, ya as n } from "./dist-BeDrfJxo.js";
import { t as r } from "./_plugin-vue2_normalizer-BsQCPe9D.js";
var i = (/* @__PURE__ */ r({
	__name: "resizable",
	setup(r) {
		return {
			__sfc: !0,
			ResizableHandle: e,
			ResizablePanel: t,
			ResizablePanelGroup: n
		};
	}
}, function() {
	var e = this, t = e._self._c, n = e._self._setupProxy;
	return t("div", { staticClass: "mgc:h-64 mgc:w-full mgc:overflow-hidden mgc:rounded-lg mgc:border" }, [t(n.ResizablePanelGroup, { attrs: { orientation: "horizontal" } }, [
		t(n.ResizablePanel, { attrs: {
			"default-size": 35,
			"min-size": 20
		} }, [t("div", { staticClass: "mgc:p-4 mgc:text-sm" }, [e._v("Список заявок")])]),
		t(n.ResizableHandle, { attrs: { "with-handle": "" } }),
		t(n.ResizablePanel, { attrs: {
			"default-size": 65,
			"min-size": 30
		} }, [t("div", { staticClass: "mgc:p-4 mgc:text-sm" }, [e._v("Карточка заявки")])])
	], 1)], 1);
}, [], !1, null, null, null, null)).exports;
export { i as default };
