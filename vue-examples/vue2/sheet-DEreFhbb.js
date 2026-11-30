import { d as e } from "./icons-C30hOJV-.js";
import { Ci as t, En as n, P as r, Si as i, Tn as a, _i as o, _r as s, bi as c, gi as l, ps as u, vi as d, xi as f, xn as p, yi as m } from "./dist-DuoICDEY.js";
import { t as h } from "./_plugin-vue2_normalizer-BsQCPe9D.js";
var g = (/* @__PURE__ */ h({
	__name: "sheet",
	setup(h) {
		return {
			__sfc: !0,
			done: u(!0),
			FilterIcon: e,
			Button: r,
			Field: p,
			FieldGroup: a,
			FieldLabel: n,
			Sheet: l,
			SheetClose: o,
			SheetContent: d,
			SheetDescription: m,
			SheetFooter: c,
			SheetHeader: f,
			SheetTitle: i,
			SheetTrigger: t,
			MgcSwitch: s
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
