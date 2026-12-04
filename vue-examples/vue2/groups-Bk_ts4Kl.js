import { a as e, g as t, r as n } from "./icons-BPZGK4V1.js";
import { An as r, Co as i, G as a, H as o, Hr as s, Mn as c, On as l, To as u, U as d, Vr as f, W as p, ll as m, wo as h, zn as g } from "./dist-C3A6L5VY.js";
import { t as _ } from "./_plugin-vue2_normalizer-BsQCPe9D.js";
var v = (/* @__PURE__ */ _({
	__name: "groups",
	setup(_) {
		return {
			__sfc: !0,
			period: m("week"),
			format: m(["bold"]),
			mine: m(!1),
			BoldIcon: n,
			ChevronDownIcon: e,
			ItalicIcon: t,
			Button: o,
			ButtonGroup: d,
			ButtonGroupSeparator: p,
			ButtonGroupText: a,
			DropdownMenu: l,
			DropdownMenuContent: r,
			DropdownMenuItem: c,
			DropdownMenuTrigger: g,
			Kbd: f,
			KbdGroup: s,
			Toggle: i,
			ToggleGroup: h,
			ToggleGroupItem: u
		};
	}
}, function() {
	var e = this, t = e._self._c, n = e._self._setupProxy;
	return t("div", { staticClass: "mgc:flex mgc:flex-wrap mgc:items-center mgc:gap-4" }, [
		t(n.ButtonGroup, [
			t(n.Button, { attrs: { variant: "outline" } }, [e._v("Сохранить")]),
			t(n.ButtonGroupSeparator),
			t(n.DropdownMenu, [t(n.DropdownMenuTrigger, { attrs: { "as-child": "" } }, [t(n.Button, { attrs: {
				variant: "outline",
				size: "icon"
			} }, [t(n.ChevronDownIcon), t("span", { staticClass: "mgc:sr-only" }, [e._v("Ещё способы сохранить")])], 1)], 1), t(n.DropdownMenuContent, { attrs: { align: "end" } }, [t(n.DropdownMenuItem, [e._v("Сохранить и закрыть")]), t(n.DropdownMenuItem, [e._v("Сохранить как черновик")])], 1)], 1)
		], 1),
		t(n.ButtonGroup, [
			t(n.ButtonGroupText, [e._v("Смена")]),
			t(n.Button, { attrs: { variant: "outline" } }, [e._v("1")]),
			t(n.Button, { attrs: { variant: "outline" } }, [e._v("2")])
		], 1),
		t(n.ToggleGroup, {
			attrs: {
				type: "single",
				variant: "outline",
				spacing: 0,
				"aria-label": "Период"
			},
			model: {
				value: n.period,
				callback: function(e) {
					n.period = e;
				},
				expression: "period"
			}
		}, [
			t(n.ToggleGroupItem, { attrs: { value: "day" } }, [e._v("День")]),
			t(n.ToggleGroupItem, { attrs: { value: "week" } }, [e._v("Неделя")]),
			t(n.ToggleGroupItem, { attrs: { value: "month" } }, [e._v("Месяц")])
		], 1),
		t(n.ToggleGroup, {
			attrs: {
				type: "multiple",
				"aria-label": "Начертание"
			},
			model: {
				value: n.format,
				callback: function(e) {
					n.format = e;
				},
				expression: "format"
			}
		}, [t(n.ToggleGroupItem, { attrs: {
			value: "bold",
			"aria-label": "Жирный"
		} }, [t(n.BoldIcon)], 1), t(n.ToggleGroupItem, { attrs: {
			value: "italic",
			"aria-label": "Курсив"
		} }, [t(n.ItalicIcon)], 1)], 1),
		t(n.Toggle, {
			attrs: { variant: "outline" },
			model: {
				value: n.mine,
				callback: function(e) {
					n.mine = e;
				},
				expression: "mine"
			}
		}, [e._v("Только мои")]),
		t(n.KbdGroup, [t(n.Kbd, [e._v("Ctrl")]), t(n.Kbd, [e._v("K")])], 1)
	], 1);
}, [], !1, null, null, null, null)).exports;
export { v as default };
