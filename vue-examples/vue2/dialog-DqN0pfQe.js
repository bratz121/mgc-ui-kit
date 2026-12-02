import { H as e, Zn as t, _n as n, br as r, dn as i, fn as a, gn as o, hn as s, ll as c, mn as l, nr as u, pn as d, un as f } from "./dist-BQobIqa8.js";
import { t as p } from "./_plugin-vue2_normalizer-BsQCPe9D.js";
var m = (/* @__PURE__ */ p({
	__name: "dialog",
	setup(p) {
		return {
			__sfc: !0,
			open: c(!1),
			reason: c(""),
			Button: e,
			Dialog: f,
			DialogClose: i,
			DialogContent: a,
			DialogDescription: d,
			DialogFooter: l,
			DialogHeader: s,
			DialogTitle: o,
			DialogTrigger: n,
			Field: t,
			FieldLabel: u,
			Input: r
		};
	}
}, function() {
	var e = this, t = e._self._c, n = e._self._setupProxy;
	return t(n.Dialog, {
		attrs: { open: n.open },
		on: { "update:open": function(e) {
			n.open = e;
		} }
	}, [t(n.DialogTrigger, { attrs: { "as-child": "" } }, [t(n.Button, { attrs: { variant: "outline" } }, [e._v("Закрыть заявку")])], 1), t(n.DialogContent, [
		t(n.DialogHeader, [t(n.DialogTitle, [e._v("Закрыть заявку?")]), t(n.DialogDescription, [e._v("Заявка ЗН-2026-00481 перейдёт в статус «Выполнена».")])], 1),
		t(n.Field, [t(n.FieldLabel, { attrs: { for: "dlg-reason" } }, [e._v("Что сделано")]), t(n.Input, {
			attrs: { id: "dlg-reason" },
			model: {
				value: n.reason,
				callback: function(e) {
					n.reason = e;
				},
				expression: "reason"
			}
		})], 1),
		t(n.DialogFooter, [t(n.DialogClose, { attrs: { "as-child": "" } }, [t(n.Button, { attrs: { variant: "outline" } }, [e._v("Отмена")])], 1), t(n.Button, {
			attrs: { disabled: !n.reason },
			on: { click: function(e) {
				n.open = !1;
			} }
		}, [e._v("Закрыть заявку")])], 1)
	], 1)], 1);
}, [], !1, null, null, null, null)).exports;
export { m as default };
