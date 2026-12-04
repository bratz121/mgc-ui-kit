import { $ as e, H as t, J as n, X as r, Y as i, et as a, ul as o, yn as s, zo as c } from "./dist-CgV6gopk.js";
import { t as l } from "./_plugin-vue2_normalizer-BsQCPe9D.js";
var u = (/* @__PURE__ */ l({
	__name: "board",
	setup(l) {
		return {
			__sfc: !0,
			editing: o(!1),
			widgets: o([
				{
					id: "w1",
					type: "Выпуск за смену",
					size: 1
				},
				{
					id: "w2",
					type: "Простои",
					size: 1
				},
				{
					id: "w3",
					type: "OEE",
					size: 1
				},
				{
					id: "w4",
					type: "Заявки",
					size: 3
				}
			]),
			label: (e) => e.type,
			Button: t,
			Card: n,
			CardAction: i,
			CardContent: r,
			CardHeader: e,
			CardTitle: a,
			DragHandle: s,
			WidgetBoard: c
		};
	}
}, function() {
	var e = this, t = e._self._c, n = e._self._setupProxy;
	return t("div", { staticClass: "mgc:flex mgc:w-full mgc:flex-col mgc:gap-4" }, [t("div", [t(n.Button, {
		attrs: {
			variant: n.editing ? "default" : "outline",
			"aria-pressed": n.editing
		},
		on: { click: function(e) {
			n.editing = !n.editing;
		} }
	}, [e._v(" " + e._s(n.editing ? "Готово" : "Настроить дашборд") + " ")])], 1), t(n.WidgetBoard, {
		attrs: {
			editing: n.editing,
			"get-label": n.label
		},
		scopedSlots: e._u([{
			key: "default",
			fn: function({ item: r }) {
				return [t(n.Card, { staticClass: "mgc:h-full" }, [t(n.CardHeader, [t(n.CardTitle, [e._v(e._s(r.type))]), t(n.CardAction, [t(n.DragHandle)], 1)], 1), t(n.CardContent, { staticClass: "mgc:text-sm mgc:text-muted-foreground" }, [e._v("Виджет шириной " + e._s(r.size))])], 1)];
			}
		}]),
		model: {
			value: n.widgets,
			callback: function(e) {
				n.widgets = e;
			},
			expression: "widgets"
		}
	})], 1);
}, [], !1, null, null, null, null)).exports;
export { u as default };
