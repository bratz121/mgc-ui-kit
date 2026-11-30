import { m as e } from "./icons-CMdU5ViU.js";
import { $i as t, Gr as n, Jr as r, Kr as i, Mn as a, Nn as o, P as s, Qi as c, Ur as l, Wr as u, ea as d, jn as f, qr as p, ta as m } from "./dist-BV4JR96J.js";
import { t as h } from "./_plugin-vue2_normalizer-BsQCPe9D.js";
var g = (/* @__PURE__ */ h({
	__name: "popovers",
	setup(h) {
		return {
			__sfc: !0,
			InfoIcon: e,
			Button: s,
			HoverCard: f,
			HoverCardContent: a,
			HoverCardTrigger: o,
			Popover: l,
			PopoverContent: u,
			PopoverDescription: n,
			PopoverHeader: i,
			PopoverTitle: p,
			PopoverTrigger: r,
			Tooltip: c,
			TooltipContent: t,
			TooltipProvider: d,
			TooltipTrigger: m
		};
	}
}, function() {
	var e = this, t = e._self._c, n = e._self._setupProxy;
	return t("div", { staticClass: "mgc:flex mgc:flex-wrap mgc:items-center mgc:gap-4" }, [
		t(n.TooltipProvider, [t(n.Tooltip, [t(n.TooltipTrigger, { attrs: { "as-child": "" } }, [t(n.Button, { attrs: {
			variant: "outline",
			size: "icon"
		} }, [t(n.InfoIcon), t("span", { staticClass: "mgc:sr-only" }, [e._v("Справка")])], 1)], 1), t(n.TooltipContent, [e._v("Короткая подсказка")])], 1)], 1),
		t(n.Popover, [t(n.PopoverTrigger, { attrs: { "as-child": "" } }, [t(n.Button, { attrs: { variant: "outline" } }, [e._v("Смена 2")])], 1), t(n.PopoverContent, { attrs: { "aria-label": "Смена 2" } }, [t(n.PopoverHeader, [t(n.PopoverTitle, [e._v("Смена 2")]), t(n.PopoverDescription, [e._v("08:00–20:00, мастер — Сидорова А. В.")])], 1)], 1)], 1),
		t(n.HoverCard, [t(n.HoverCardTrigger, {
			staticClass: "mgc:text-sm mgc:font-medium mgc:underline mgc:underline-offset-4",
			attrs: { href: "#overlays" }
		}, [e._v("ЗН-2026-00481")]), t(n.HoverCardContent, [t("span", { staticClass: "mgc:text-sm" }, [e._v("Течь масла, пресс П-400")])])], 1)
	], 1);
}, [], !1, null, null, null, null)).exports;
export { g as default };
