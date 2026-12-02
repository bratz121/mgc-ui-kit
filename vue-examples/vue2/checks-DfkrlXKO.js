import { $n as e, Qn as t, Zn as n, aa as r, ar as i, ft as a, ll as o, mi as s, nr as c, oa as l, rr as u, tr as d } from "./dist-BQobIqa8.js";
import { t as f } from "./_plugin-vue2_normalizer-BsQCPe9D.js";
var p = (/* @__PURE__ */ f({
	__name: "checks",
	setup(f) {
		return {
			__sfc: !0,
			PRIORITIES: [
				{
					value: "low",
					label: "Низкий"
				},
				{
					value: "normal",
					label: "Обычный"
				},
				{
					value: "high",
					label: "Высокий"
				}
			],
			priority: o("normal"),
			notify: o(!0),
			urgent: o(!1),
			Checkbox: a,
			Field: n,
			FieldContent: t,
			FieldDescription: e,
			FieldGroup: d,
			FieldLabel: c,
			FieldLegend: u,
			FieldSet: i,
			RadioGroup: r,
			RadioGroupItem: l,
			MgcSwitch: s
		};
	}
}, function() {
	var e = this, t = e._self._c, n = e._self._setupProxy;
	return t("div", { staticClass: "mgc:grid mgc:w-full mgc:gap-6 mgc:md:grid-cols-2" }, [t(n.FieldSet, [t(n.FieldLegend, [e._v("Приоритет")]), t(n.RadioGroup, {
		attrs: { "aria-label": "Приоритет" },
		model: {
			value: n.priority,
			callback: function(e) {
				n.priority = e;
			},
			expression: "priority"
		}
	}, e._l(n.PRIORITIES, function(r) {
		return t(n.Field, {
			key: r.value,
			attrs: { orientation: "horizontal" }
		}, [t(n.RadioGroupItem, { attrs: {
			id: `pr-${r.value}`,
			value: r.value
		} }), t(n.FieldLabel, { attrs: { for: `pr-${r.value}` } }, [e._v(e._s(r.label))])], 1);
	}), 1)], 1), t(n.FieldGroup, [t(n.Field, { attrs: { orientation: "horizontal" } }, [t(n.MgcSwitch, {
		attrs: { id: "sw-notify" },
		model: {
			value: n.notify,
			callback: function(e) {
				n.notify = e;
			},
			expression: "notify"
		}
	}), t(n.FieldContent, [t(n.FieldLabel, { attrs: { for: "sw-notify" } }, [e._v("Уведомлять исполнителя")]), t(n.FieldDescription, [e._v("Письмо и сообщение в Telegram")])], 1)], 1), t(n.Field, { attrs: { orientation: "horizontal" } }, [t(n.Checkbox, {
		attrs: { id: "cb-urgent" },
		model: {
			value: n.urgent,
			callback: function(e) {
				n.urgent = e;
			},
			expression: "urgent"
		}
	}), t(n.FieldLabel, { attrs: { for: "cb-urgent" } }, [e._v("Срочная заявка")])], 1)], 1)], 1);
}, [], !1, null, null, null, null)).exports;
export { p as default };
