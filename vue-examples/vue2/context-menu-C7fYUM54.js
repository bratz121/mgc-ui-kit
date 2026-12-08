import { $t as e, Gt as t, Jt as n, Kt as r, Qt as i, Ut as a, Wt as o, Xt as s, Yt as c, Zt as l, qt as u, vl as d } from "./dist-BeDrfJxo.js";
import { t as f } from "./_plugin-vue2_normalizer-BsQCPe9D.js";
var p = (/* @__PURE__ */ f({
	__name: "context-menu",
	setup(f) {
		return {
			__sfc: !0,
			watching: d(!0),
			priority: d("normal"),
			ContextMenu: a,
			ContextMenuCheckboxItem: o,
			ContextMenuContent: t,
			ContextMenuItem: r,
			ContextMenuRadioGroup: u,
			ContextMenuRadioItem: n,
			ContextMenuSeparator: c,
			ContextMenuSub: s,
			ContextMenuSubContent: l,
			ContextMenuSubTrigger: i,
			ContextMenuTrigger: e
		};
	}
}, function() {
	var e = this, t = e._self._c, n = e._self._setupProxy;
	return t(n.ContextMenu, [t(n.ContextMenuTrigger, { staticClass: "mgc:flex mgc:h-28 mgc:w-full mgc:items-center mgc:justify-center mgc:rounded-lg mgc:border mgc:border-dashed mgc:text-sm mgc:text-muted-foreground" }, [e._v(" Правый клик по строке ")]), t(n.ContextMenuContent, [
		t(n.ContextMenuItem, [e._v("Открыть")]),
		t(n.ContextMenuCheckboxItem, { model: {
			value: n.watching,
			callback: function(e) {
				n.watching = e;
			},
			expression: "watching"
		} }, [e._v("Следить")]),
		t(n.ContextMenuSub, [t(n.ContextMenuSubTrigger, [e._v("Приоритет")]), t(n.ContextMenuSubContent, [t(n.ContextMenuRadioGroup, { model: {
			value: n.priority,
			callback: function(e) {
				n.priority = e;
			},
			expression: "priority"
		} }, [t(n.ContextMenuRadioItem, { attrs: { value: "normal" } }, [e._v("Обычный")]), t(n.ContextMenuRadioItem, { attrs: { value: "high" } }, [e._v("Высокий")])], 1)], 1)], 1),
		t(n.ContextMenuSeparator),
		t(n.ContextMenuItem, { attrs: { "data-variant": "destructive" } }, [e._v("Удалить")])
	], 1)], 1);
}, [], !1, null, null, null, null)).exports;
export { p as default };
