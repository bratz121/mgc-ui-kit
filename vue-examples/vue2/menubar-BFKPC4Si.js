import { Cr as e, Fs as t, Sr as n, _r as r, br as i, dr as a, fr as o, gr as s, hr as c, lr as l, mr as u, pr as d, ur as f, vr as p, xr as m, yr as h } from "./dist-DUBfymC9.js";
import { t as g } from "./_plugin-vue2_normalizer-BsQCPe9D.js";
var _ = (/* @__PURE__ */ g({
	__name: "menubar",
	setup(g) {
		return {
			__sfc: !0,
			grid: t(!0),
			scale: t("100"),
			Menubar: l,
			MenubarCheckboxItem: f,
			MenubarContent: a,
			MenubarGroup: o,
			MenubarItem: d,
			MenubarLabel: u,
			MenubarMenu: c,
			MenubarRadioGroup: s,
			MenubarRadioItem: r,
			MenubarSeparator: p,
			MenubarShortcut: h,
			MenubarSub: i,
			MenubarSubContent: m,
			MenubarSubTrigger: n,
			MenubarTrigger: e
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
