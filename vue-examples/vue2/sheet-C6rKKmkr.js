import { f as e } from "./icons-Cfhz7ZZY.js";
import { Ai as t, An as n, Di as r, Ei as i, Fs as a, Mi as o, Oi as s, P as c, Ti as l, Tn as u, Tr as d, ji as f, ki as p, kn as m } from "./dist-DUBfymC9.js";
import { t as h } from "./_plugin-vue2_normalizer-BsQCPe9D.js";
var g = (/* @__PURE__ */ h({
	__name: "sheet",
	setup(h) {
		return {
			__sfc: !0,
			done: a(!0),
			FilterIcon: e,
			Button: c,
			Field: u,
			FieldGroup: m,
			FieldLabel: n,
			Sheet: l,
			SheetClose: i,
			SheetContent: r,
			SheetDescription: s,
			SheetFooter: p,
			SheetHeader: t,
			SheetTitle: f,
			SheetTrigger: o,
			MgcSwitch: d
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
