import { B as e, C as t, G as n, H as r, Mi as i, P as a, S as o, U as s, V as c, W as l, Yr as u, w as d, x as f, z as p } from "./dist-DuoICDEY.js";
import { t as m } from "./_plugin-vue2_normalizer-BsQCPe9D.js";
var h = (/* @__PURE__ */ m({
	__name: "card",
	setup(m) {
		return {
			__sfc: !0,
			Avatar: f,
			AvatarFallback: o,
			AvatarGroup: t,
			AvatarGroupCount: d,
			Button: a,
			Card: p,
			CardAction: e,
			CardContent: c,
			CardDescription: r,
			CardFooter: s,
			CardHeader: l,
			CardTitle: n,
			Progress: u,
			StatusBadge: i
		};
	}
}, function() {
	var e = this, t = e._self._c, n = e._self._setupProxy;
	return t(n.Card, { staticClass: "mgc:w-full mgc:max-w-md" }, [
		t(n.CardHeader, [
			t(n.CardTitle, [e._v("Пресс П-400")]),
			t(n.CardDescription, [e._v("Прессовый цех · инв. ПР-0042")]),
			t(n.CardAction, [t(n.StatusBadge, { attrs: { status: "in_progress" } })], 1)
		], 1),
		t(n.CardContent, { staticClass: "mgc:flex mgc:flex-col mgc:gap-4" }, [t(n.Progress, { attrs: {
			value: 64,
			label: "Выполнение ППР",
			"show-value": ""
		} }), t("div", { staticClass: "mgc:flex mgc:items-center mgc:justify-between mgc:gap-2" }, [t("span", { staticClass: "mgc:text-sm mgc:text-muted-foreground" }, [e._v("Исполнители")]), t(n.AvatarGroup, [
			t(n.Avatar, [t(n.AvatarFallback, [e._v("ИИ")])], 1),
			t(n.Avatar, [t(n.AvatarFallback, [e._v("ПП")])], 1),
			t(n.AvatarGroupCount, [e._v("+2")])
		], 1)], 1)], 1),
		t(n.CardFooter, { staticClass: "mgc:justify-end" }, [t(n.Button, { attrs: { variant: "outline" } }, [e._v("Открыть карточку")])], 1)
	], 1);
}, [], !1, null, null, null, null)).exports;
export { h as default };
