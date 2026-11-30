import { S as e, x as t } from "./icons-CMdU5ViU.js";
import { P as n, _ as r, c as i, d as a, f as o, g as s, h as c, l, m as u, p as d, u as f, us as p } from "./dist-BV4JR96J.js";
import { t as m } from "./_plugin-vue2_normalizer-BsQCPe9D.js";
var h = (/* @__PURE__ */ m({
	__name: "alert-dialog",
	setup(m) {
		return {
			__sfc: !0,
			remove: () => p.error("Партия удалена"),
			Trash2Icon: t,
			TriangleAlertIcon: e,
			AlertDialog: i,
			AlertDialogAction: l,
			AlertDialogCancel: f,
			AlertDialogContent: a,
			AlertDialogDescription: o,
			AlertDialogFooter: d,
			AlertDialogHeader: u,
			AlertDialogMedia: c,
			AlertDialogTitle: s,
			AlertDialogTrigger: r,
			Button: n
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
