import { E as e, d as t } from "./icons-DUHXw6Kw.js";
import { $a as n, Fr as r, H as i, Ir as a, Lr as o, Mr as s, Nr as c, Pr as l, Rr as u, ba as d, ja as f } from "./dist-BQobIqa8.js";
import { t as p } from "./_plugin-vue2_normalizer-BsQCPe9D.js";
var m = (/* @__PURE__ */ p({
	__name: "items",
	setup(p) {
		return {
			__sfc: !0,
			FactoryIcon: t,
			WrenchIcon: e,
			Button: i,
			Item: s,
			ItemActions: c,
			ItemContent: l,
			ItemDescription: r,
			ItemGroup: a,
			ItemMedia: o,
			ItemTitle: u,
			ScrollArea: d,
			Separator: f,
			StatusBadge: n
		};
	}
}, function() {
	var e = this, t = e._self._c, n = e._self._setupProxy;
	return t("div", { staticClass: "mgc:grid mgc:w-full mgc:gap-6 mgc:md:grid-cols-2" }, [t(n.ItemGroup, [t(n.Item, { attrs: {
		variant: "outline",
		role: "listitem"
	} }, [
		t(n.ItemMedia, { attrs: { variant: "icon" } }, [t(n.FactoryIcon)], 1),
		t(n.ItemContent, [t(n.ItemTitle, [e._v("Линия окраски №2")]), t(n.ItemDescription, [e._v("Работает, OEE 82 %")])], 1),
		t(n.ItemActions, [t(n.Button, { attrs: {
			size: "sm",
			variant: "outline"
		} }, [e._v("Открыть")])], 1)
	], 1), t(n.Item, { attrs: {
		variant: "outline",
		role: "listitem"
	} }, [
		t(n.ItemMedia, { attrs: { variant: "icon" } }, [t(n.WrenchIcon)], 1),
		t(n.ItemContent, [t(n.ItemTitle, [e._v("Сварочный робот R-12")]), t(n.ItemDescription, [e._v("На обслуживании до 14:00")])], 1),
		t(n.ItemActions, [t(n.StatusBadge, { attrs: { status: "waiting" } })], 1)
	], 1)], 1), t(n.ScrollArea, { staticClass: "mgc:h-40 mgc:rounded-lg mgc:border" }, [t("div", { staticClass: "mgc:p-3 mgc:text-sm" }, e._l(12, function(r) {
		return t("div", { key: r }, [t("p", { staticClass: "mgc:py-2" }, [e._v("Событие " + e._s(r))]), t(n.Separator)], 1);
	}), 0)])], 1);
}, [], !1, null, null, null, null)).exports;
export { m as default };
