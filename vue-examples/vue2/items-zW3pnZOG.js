import { E as e, d as t } from "./icons-Cfhz7ZZY.js";
import { $n as n, Hi as r, P as i, ar as a, er as o, ir as s, mi as c, nr as l, rr as u, tr as d, wi as f } from "./dist-DUBfymC9.js";
import { t as p } from "./_plugin-vue2_normalizer-BsQCPe9D.js";
var m = (/* @__PURE__ */ p({
	__name: "items",
	setup(p) {
		return {
			__sfc: !0,
			FactoryIcon: t,
			WrenchIcon: e,
			Button: i,
			Item: n,
			ItemActions: o,
			ItemContent: d,
			ItemDescription: l,
			ItemGroup: u,
			ItemMedia: s,
			ItemTitle: a,
			ScrollArea: c,
			Separator: f,
			StatusBadge: r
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
