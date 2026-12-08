import { S as e, d as t, k as n, w as r } from "./icons-DAQqA3wV.js";
import { An as i, Bn as a, Fn as o, H as s, In as c, Ln as l, Mn as u, Nn as d, Pn as f, Rn as p, jn as m, kn as h, vl as g, zn as _ } from "./dist-BeDrfJxo.js";
import { t as v } from "./_plugin-vue2_normalizer-BsQCPe9D.js";
var y = (/* @__PURE__ */ v({
	__name: "menu",
	setup(v) {
		return {
			__sfc: !0,
			watching: g(!1),
			last: g("—"),
			CopyIcon: t,
			MoreHorizontalIcon: e,
			PencilIcon: r,
			Trash2Icon: n,
			Button: s,
			DropdownMenu: h,
			DropdownMenuCheckboxItem: i,
			DropdownMenuContent: m,
			DropdownMenuGroup: u,
			DropdownMenuItem: d,
			DropdownMenuLabel: f,
			DropdownMenuSeparator: o,
			DropdownMenuShortcut: c,
			DropdownMenuSub: l,
			DropdownMenuSubContent: p,
			DropdownMenuSubTrigger: _,
			DropdownMenuTrigger: a
		};
	}
}, function() {
	var e = this, t = e._self._c, n = e._self._setupProxy;
	return t("div", { staticClass: "mgc:flex mgc:items-center mgc:gap-4" }, [t(n.DropdownMenu, [t(n.DropdownMenuTrigger, { attrs: { "as-child": "" } }, [t(n.Button, { attrs: {
		variant: "outline",
		size: "icon"
	} }, [t(n.MoreHorizontalIcon), t("span", { staticClass: "mgc:sr-only" }, [e._v("Действия с заявкой")])], 1)], 1), t(n.DropdownMenuContent, [
		t(n.DropdownMenuGroup, [
			t(n.DropdownMenuLabel, [e._v("Заявка")]),
			t(n.DropdownMenuItem, { on: { select: function(e) {
				n.last = "Изменить";
			} } }, [
				t(n.PencilIcon),
				e._v("Изменить"),
				t(n.DropdownMenuShortcut, [e._v("Ctrl+E")])
			], 1),
			t(n.DropdownMenuItem, { on: { select: function(e) {
				n.last = "Дублировать";
			} } }, [t(n.CopyIcon), e._v("Дублировать")], 1),
			t(n.DropdownMenuSub, [t(n.DropdownMenuSubTrigger, [e._v("Назначить")]), t(n.DropdownMenuSubContent, [t(n.DropdownMenuItem, { on: { select: function(e) {
				n.last = "Иванов";
			} } }, [e._v("Иванов И. И.")]), t(n.DropdownMenuItem, { on: { select: function(e) {
				n.last = "Петров";
			} } }, [e._v("Петров П. П.")])], 1)], 1),
			t(n.DropdownMenuCheckboxItem, { model: {
				value: n.watching,
				callback: function(e) {
					n.watching = e;
				},
				expression: "watching"
			} }, [e._v("Следить за изменениями")])
		], 1),
		t(n.DropdownMenuSeparator),
		t(n.DropdownMenuItem, {
			attrs: { variant: "destructive" },
			on: { select: function(e) {
				n.last = "Удалить";
			} }
		}, [t(n.Trash2Icon), e._v("Удалить")], 1)
	], 1)], 1), t("span", { staticClass: "mgc:text-sm mgc:text-muted-foreground" }, [e._v("Выбрано: " + e._s(n.last))])], 1);
}, [], !1, null, null, null, null)).exports;
export { y as default };
