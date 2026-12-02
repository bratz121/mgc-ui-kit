import { T as e, w as t } from "./icons-Cfhz7ZZY.js";
import { Ms as n, P as r, _ as i, c as a, d as o, f as s, g as c, h as l, l as u, m as d, p as f, u as p } from "./dist-DUBfymC9.js";
import { t as m } from "./_plugin-vue2_normalizer-BsQCPe9D.js";
var h = (/* @__PURE__ */ m({
	__name: "alert-dialog",
	setup(m) {
		return {
			__sfc: !0,
			remove: () => n.error("Партия удалена"),
			Trash2Icon: t,
			TriangleAlertIcon: e,
			AlertDialog: a,
			AlertDialogAction: u,
			AlertDialogCancel: p,
			AlertDialogContent: o,
			AlertDialogDescription: s,
			AlertDialogFooter: f,
			AlertDialogHeader: d,
			AlertDialogMedia: l,
			AlertDialogTitle: c,
			AlertDialogTrigger: i,
			Button: r
		};
	}
}, function() {
	var e = this, t = e._self._c, n = e._self._setupProxy;
	return t(n.AlertDialog, [t(n.AlertDialogTrigger, { attrs: { "as-child": "" } }, [t(n.Button, { attrs: { variant: "destructive" } }, [t(n.Trash2Icon, { attrs: { "data-icon": "inline-start" } }), e._v("Удалить партию")], 1)], 1), t(n.AlertDialogContent, [t(n.AlertDialogHeader, [
		t(n.AlertDialogMedia, { staticClass: "mgc:bg-destructive-soft mgc:text-destructive" }, [t(n.TriangleAlertIcon)], 1),
		t(n.AlertDialogTitle, [e._v("Удалить партию П-2026-118?")]),
		t(n.AlertDialogDescription, [e._v("Партия и 42 связанные записи будут удалены. Действие нельзя отменить.")])
	], 1), t(n.AlertDialogFooter, [t(n.AlertDialogCancel, [e._v("Отмена")]), t(n.AlertDialogAction, {
		attrs: { variant: "destructive" },
		on: { click: n.remove }
	}, [e._v("Удалить")])], 1)], 1)], 1);
}, [], !1, null, null, null, null)).exports;
export { h as default };
