import { v as e } from "./icons-DdSNVCsN.js";
import { Gn as t, H as n, Jn as r, Kn as i, Xn as a, Yn as o, qn as s } from "./dist-DqEHP8pP.js";
import { t as c } from "./_plugin-vue2_normalizer-BsQCPe9D.js";
var l = (/* @__PURE__ */ c({
	__name: "empty",
	setup(c) {
		return {
			__sfc: !0,
			InboxIcon: e,
			Button: n,
			Empty: t,
			EmptyContent: i,
			EmptyDescription: s,
			EmptyHeader: r,
			EmptyMedia: o,
			EmptyTitle: a
		};
	}
}, function() {
	var e = this, t = e._self._c, n = e._self._setupProxy;
	return t(n.Empty, { staticClass: "mgc:w-full mgc:border" }, [t(n.EmptyHeader, [
		t(n.EmptyMedia, { attrs: { variant: "icon" } }, [t(n.InboxIcon)], 1),
		t(n.EmptyTitle, [e._v("Заявок нет")]),
		t(n.EmptyDescription, [e._v("Новые заявки появятся здесь.")])
	], 1), t(n.EmptyContent, [t(n.Button, [e._v("Создать заявку")])], 1)], 1);
}, [], !1, null, null, null, null)).exports;
export { l as default };
