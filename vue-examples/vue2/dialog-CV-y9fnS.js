import { An as e, Fs as t, Gt as n, Ht as r, Jt as i, Kt as a, P as o, Tn as s, Ut as c, Vn as l, Vt as u, Wt as d, qt as f } from "./dist-DUBfymC9.js";
import { t as p } from "./_plugin-vue2_normalizer-BsQCPe9D.js";
var m = (/* @__PURE__ */ p({
	__name: "dialog",
	setup(p) {
		return {
			__sfc: !0,
			open: t(!1),
			reason: t(""),
			Button: o,
			Dialog: u,
			DialogClose: r,
			DialogContent: c,
			DialogDescription: d,
			DialogFooter: n,
			DialogHeader: a,
			DialogTitle: f,
			DialogTrigger: i,
			Field: s,
			FieldLabel: e,
			Input: l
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
