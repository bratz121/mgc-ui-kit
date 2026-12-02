import { b as e, l as t, v as n, w as r } from "./icons-DUHXw6Kw.js";
import { An as i, Fn as a, H as o, In as s, Ln as c, Mn as l, Nn as u, On as d, Pn as f, Rn as p, jn as m, kn as h, ll as g, zn as _ } from "./dist-BQobIqa8.js";
import { t as v } from "./_plugin-vue2_normalizer-BsQCPe9D.js";
var y = (/* @__PURE__ */ v({
	__name: "menu",
	setup(v) {
		return {
			__sfc: !0,
			watching: g(!1),
			last: g("—"),
			CopyIcon: t,
			MoreHorizontalIcon: n,
			PencilIcon: e,
			Trash2Icon: r,
			Button: o,
			DropdownMenu: d,
			DropdownMenuCheckboxItem: h,
			DropdownMenuContent: i,
			DropdownMenuGroup: m,
			DropdownMenuItem: l,
			DropdownMenuLabel: u,
			DropdownMenuSeparator: f,
			DropdownMenuShortcut: a,
			DropdownMenuSub: s,
			DropdownMenuSubContent: c,
			DropdownMenuSubTrigger: p,
			DropdownMenuTrigger: _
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
