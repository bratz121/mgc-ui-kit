import { $ as e, D as t, E as n, H as r, J as i, O as a, Q as o, X as s, Y as c, Z as l, et as u, ia as d, io as f, k as p } from "./dist-DqEHP8pP.js";
import { t as m } from "./_plugin-vue2_normalizer-BsQCPe9D.js";
var h = (/* @__PURE__ */ m({
	__name: "card",
	setup(m) {
		return {
			__sfc: !0,
			Avatar: n,
			AvatarFallback: t,
			AvatarGroup: a,
			AvatarGroupCount: p,
			Button: r,
			Card: i,
			CardAction: c,
			CardContent: s,
			CardDescription: l,
			CardFooter: o,
			CardHeader: e,
			CardTitle: u,
			Progress: d,
			StatusBadge: f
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
