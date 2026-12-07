import { g as e } from "./icons-DdSNVCsN.js";
import { $n as t, Ba as n, H as r, Ha as i, La as a, Ra as o, Ua as s, Va as c, Wa as l, _i as u, ir as d, rr as f, vl as p, za as m } from "./dist-DqEHP8pP.js";
import { t as h } from "./_plugin-vue2_normalizer-BsQCPe9D.js";
var g = (/* @__PURE__ */ h({
	__name: "sheet",
	setup(h) {
		return {
			__sfc: !0,
			done: p(!0),
			FilterIcon: e,
			Button: r,
			Field: t,
			FieldGroup: f,
			FieldLabel: d,
			Sheet: a,
			SheetClose: o,
			SheetContent: m,
			SheetDescription: n,
			SheetFooter: c,
			SheetHeader: i,
			SheetTitle: s,
			SheetTrigger: l,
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
