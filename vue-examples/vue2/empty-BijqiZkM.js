import { m as e } from "./icons-BPZGK4V1.js";
import { Gn as t, H as n, Jn as r, Kn as i, Un as a, Wn as o, qn as s } from "./dist-C3A6L5VY.js";
import { t as c } from "./_plugin-vue2_normalizer-BsQCPe9D.js";
var l = (/* @__PURE__ */ c({
	__name: "empty",
	setup(c) {
		return {
			__sfc: !0,
			InboxIcon: e,
			Button: n,
			Empty: a,
			EmptyContent: o,
			EmptyDescription: t,
			EmptyHeader: i,
			EmptyMedia: s,
			EmptyTitle: r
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
