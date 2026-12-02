import { m as e } from "./icons-Cfhz7ZZY.js";
import { P as t, Sn as n, _n as r, bn as i, vn as a, xn as o, yn as s } from "./dist-DUBfymC9.js";
import { t as c } from "./_plugin-vue2_normalizer-BsQCPe9D.js";
var l = (/* @__PURE__ */ c({
	__name: "empty",
	setup(c) {
		return {
			__sfc: !0,
			InboxIcon: e,
			Button: t,
			Empty: r,
			EmptyContent: a,
			EmptyDescription: s,
			EmptyHeader: i,
			EmptyMedia: o,
			EmptyTitle: n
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
