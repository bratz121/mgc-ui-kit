import { $r as e, Cn as t, Dn as n, En as r, On as i, Qr as a, Sn as o, Tn as s, _r as c, ps as l, tt as u, xn as d } from "./dist-DuoICDEY.js";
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
			priority: l("normal"),
			notify: l(!0),
			urgent: l(!1),
			Checkbox: u,
			Field: d,
			FieldContent: o,
			FieldDescription: t,
			FieldGroup: s,
			FieldLabel: r,
			FieldLegend: n,
			FieldSet: i,
			RadioGroup: a,
			RadioGroupItem: e,
			MgcSwitch: c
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
