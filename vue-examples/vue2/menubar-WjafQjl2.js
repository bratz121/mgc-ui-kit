import { $r as e, Qr as t, ai as n, ci as r, di as i, ei as a, fi as o, ii as s, li as c, ni as l, oi as u, ri as d, si as f, ti as p, ui as m, ul as h } from "./dist-CgV6gopk.js";
import { t as g } from "./_plugin-vue2_normalizer-BsQCPe9D.js";
var _ = (/* @__PURE__ */ g({
	__name: "menubar",
	setup(g) {
		return {
			__sfc: !0,
			grid: h(!0),
			scale: h("100"),
			Menubar: t,
			MenubarCheckboxItem: e,
			MenubarContent: a,
			MenubarGroup: p,
			MenubarItem: l,
			MenubarLabel: d,
			MenubarMenu: s,
			MenubarRadioGroup: n,
			MenubarRadioItem: u,
			MenubarSeparator: f,
			MenubarShortcut: r,
			MenubarSub: c,
			MenubarSubContent: m,
			MenubarSubTrigger: i,
			MenubarTrigger: o
		};
	}
}, function() {
	var e = this, t = e._self._c, n = e._self._setupProxy;
	return t(n.Menubar, [t(n.MenubarMenu, [t(n.MenubarTrigger, [e._v("Файл")]), t(n.MenubarContent, [
		t(n.MenubarGroup, [t(n.MenubarItem, [e._v("Новый отчёт"), t(n.MenubarShortcut, [e._v("Ctrl+N")])], 1), t(n.MenubarSub, [t(n.MenubarSubTrigger, [e._v("Экспорт")]), t(n.MenubarSubContent, [t(n.MenubarItem, [e._v("Excel")]), t(n.MenubarItem, [e._v("PDF")])], 1)], 1)], 1),
		t(n.MenubarSeparator),
		t(n.MenubarItem, { attrs: { "data-variant": "destructive" } }, [e._v("Удалить")])
	], 1)], 1), t(n.MenubarMenu, [t(n.MenubarTrigger, [e._v("Вид")]), t(n.MenubarContent, [
		t(n.MenubarCheckboxItem, { model: {
			value: n.grid,
			callback: function(e) {
				n.grid = e;
			},
			expression: "grid"
		} }, [e._v("Показывать сетку")]),
		t(n.MenubarSeparator),
		t(n.MenubarLabel, [e._v("Масштаб")]),
		t(n.MenubarRadioGroup, { model: {
			value: n.scale,
			callback: function(e) {
				n.scale = e;
			},
			expression: "scale"
		} }, [t(n.MenubarRadioItem, { attrs: { value: "100" } }, [e._v("100%")]), t(n.MenubarRadioItem, { attrs: { value: "150" } }, [e._v("150%")])], 1)
	], 1)], 1)], 1);
}, [], !1, null, null, null, null)).exports;
export { _ as default };
