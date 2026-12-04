import { f as e } from "./icons-DAkQK5nm.js";
import { Fa as t, H as n, Ia as r, La as i, Ma as a, Na as o, Pa as s, Ra as c, Zn as l, mi as u, nr as d, tr as f, ul as p, za as m } from "./dist-CgV6gopk.js";
import { t as h } from "./_plugin-vue2_normalizer-BsQCPe9D.js";
var g = (/* @__PURE__ */ h({
	__name: "sheet",
	setup(h) {
		return {
			__sfc: !0,
			done: p(!0),
			FilterIcon: e,
			Button: n,
			Field: l,
			FieldGroup: f,
			FieldLabel: d,
			Sheet: a,
			SheetClose: o,
			SheetContent: s,
			SheetDescription: t,
			SheetFooter: r,
			SheetHeader: i,
			SheetTitle: c,
			SheetTrigger: m,
			MgcSwitch: u
		};
	}
}, function() {
	var e = this, t = e._self._c, n = e._self._setupProxy;
	return t(n.Sheet, [t(n.SheetTrigger, { attrs: { "as-child": "" } }, [t(n.Button, { attrs: { variant: "outline" } }, [t(n.FilterIcon, { attrs: { "data-icon": "inline-start" } }), e._v("Фильтры")], 1)], 1), t(n.SheetContent, [
		t(n.SheetHeader, [t(n.SheetTitle, [e._v("Фильтры")]), t(n.SheetDescription, [e._v("Отбор заявок в списке")])], 1),
		t(n.FieldGroup, { staticClass: "mgc:px-4" }, [t(n.Field, { attrs: { orientation: "horizontal" } }, [t(n.MgcSwitch, {
			attrs: { id: "sh-done" },
			model: {
				value: n.done,
				callback: function(e) {
					n.done = e;
				},
				expression: "done"
			}
		}), t(n.FieldLabel, { attrs: { for: "sh-done" } }, [e._v("Показывать выполненные")])], 1)], 1),
		t(n.SheetFooter, [t(n.SheetClose, { attrs: { "as-child": "" } }, [t(n.Button, [e._v("Применить")])], 1)], 1)
	], 1)], 1);
}, [], !1, null, null, null, null)).exports;
export { g as default };
