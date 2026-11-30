import { p as e } from "./icons-C30hOJV-.js";
import { P as t, _n as n, gn as r, hn as i, mn as a, pn as o, vn as s } from "./dist-DuoICDEY.js";
import { t as c } from "./_plugin-vue2_normalizer-BsQCPe9D.js";
var l = (/* @__PURE__ */ c({
	__name: "empty",
	setup(c) {
		return {
			__sfc: !0,
			InboxIcon: e,
			Button: t,
			Empty: o,
			EmptyContent: a,
			EmptyDescription: i,
			EmptyHeader: r,
			EmptyMedia: n,
			EmptyTitle: s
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
