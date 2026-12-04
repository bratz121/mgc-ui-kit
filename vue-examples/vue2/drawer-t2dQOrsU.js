import { Cn as e, Dn as t, En as n, H as r, Sn as i, Tn as a, bn as o, fl as s, wn as c, xn as l } from "./dist-DbHcI_0r.js";
import { t as u } from "./_plugin-vue2_normalizer-BsQCPe9D.js";
var d = (/* @__PURE__ */ u({
	__name: "drawer",
	setup(u) {
		return {
			__sfc: !0,
			REASONS: [
				"Нет заготовок",
				"Наладка",
				"Поломка",
				"Нет оператора"
			],
			open: s(!1),
			reason: s(""),
			Button: r,
			Drawer: o,
			DrawerClose: l,
			DrawerContent: i,
			DrawerDescription: e,
			DrawerFooter: c,
			DrawerHeader: a,
			DrawerTitle: n,
			DrawerTrigger: t
		};
	}
}, function() {
	var e = this, t = e._self._c, n = e._self._setupProxy;
	return t("div", { staticClass: "mgc:flex mgc:flex-wrap mgc:items-center mgc:gap-3" }, [t(n.Drawer, {
		attrs: {
			open: n.open,
			"show-swipe-handle": ""
		},
		on: { "update:open": function(e) {
			n.open = e;
		} }
	}, [t(n.DrawerTrigger, { attrs: { "as-child": "" } }, [t(n.Button, { attrs: { size: "lg" } }, [e._v("Зафиксировать простой")])], 1), t(n.DrawerContent, [
		t(n.DrawerHeader, [t(n.DrawerTitle, [e._v("Причина простоя")]), t(n.DrawerDescription, [e._v("Линия сборки №2")])], 1),
		t("div", { staticClass: "mgc:grid mgc:grid-cols-2 mgc:gap-2 mgc:p-4" }, e._l(n.REASONS, function(r) {
			return t(n.Button, {
				key: r,
				staticClass: "mgc:h-14",
				attrs: { variant: r === n.reason ? "default" : "outline" },
				on: { click: function(e) {
					n.reason = r;
				} }
			}, [e._v(e._s(r))]);
		}), 1),
		t(n.DrawerFooter, [t(n.Button, {
			staticClass: "mgc:h-12",
			attrs: {
				size: "lg",
				disabled: !n.reason
			},
			on: { click: function(e) {
				n.open = !1;
			} }
		}, [e._v("Сохранить")]), t(n.DrawerClose, { attrs: { "as-child": "" } }, [t(n.Button, {
			staticClass: "mgc:h-12",
			attrs: {
				variant: "outline",
				size: "lg"
			}
		}, [e._v("Отмена")])], 1)], 1)
	], 1)], 1), t("span", { staticClass: "mgc:text-sm mgc:text-muted-foreground" }, [e._v("Причина: " + e._s(n.reason || "не выбрана"))])], 1);
}, [], !1, null, null, null, null)).exports;
export { d as default };
