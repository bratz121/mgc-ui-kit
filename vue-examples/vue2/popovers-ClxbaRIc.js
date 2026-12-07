import { y as e } from "./icons-DdSNVCsN.js";
import { $i as t, Fo as n, H as r, Mo as i, No as a, Po as o, Qi as s, _r as c, ea as l, na as u, ra as d, ta as f, vr as p, yr as m } from "./dist-DqEHP8pP.js";
import { t as h } from "./_plugin-vue2_normalizer-BsQCPe9D.js";
var g = (/* @__PURE__ */ h({
	__name: "popovers",
	setup(h) {
		return {
			__sfc: !0,
			InfoIcon: e,
			Button: r,
			HoverCard: c,
			HoverCardContent: p,
			HoverCardTrigger: m,
			Popover: s,
			PopoverContent: t,
			PopoverDescription: l,
			PopoverHeader: f,
			PopoverTitle: u,
			PopoverTrigger: d,
			Tooltip: i,
			TooltipContent: a,
			TooltipProvider: o,
			TooltipTrigger: n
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
