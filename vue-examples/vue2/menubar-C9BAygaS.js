import { ar as e, cr as t, dr as n, fr as r, gr as i, hr as a, ir as o, lr as s, mr as c, nr as l, or as u, pr as d, ps as f, rr as p, sr as m, ur as h } from "./dist-DuoICDEY.js";
import { t as g } from "./_plugin-vue2_normalizer-BsQCPe9D.js";
var _ = (/* @__PURE__ */ g({
	__name: "menubar",
	setup(g) {
		return {
			__sfc: !0,
			grid: f(!0),
			scale: f("100"),
			Menubar: l,
			MenubarCheckboxItem: p,
			MenubarContent: o,
			MenubarGroup: e,
			MenubarItem: u,
			MenubarLabel: m,
			MenubarMenu: t,
			MenubarRadioGroup: s,
			MenubarRadioItem: h,
			MenubarSeparator: n,
			MenubarShortcut: r,
			MenubarSub: d,
			MenubarSubContent: c,
			MenubarSubTrigger: a,
			MenubarTrigger: i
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
