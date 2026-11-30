import { En as e, It as t, Lt as n, R as r, Tn as i, kn as a, ps as o, xn as s } from "./dist-DuoICDEY.js";
import { t as c } from "./_plugin-vue2_normalizer-BsQCPe9D.js";
var l = (/* @__PURE__ */ c({
	__name: "dates",
	setup(c) {
		let l = new Date(2026, 10, 28);
		return {
			__sfc: !0,
			today: l,
			date: o(l),
			period: o(),
			month: o(new Date(2026, 10, 1)),
			picked: o(l),
			Calendar: r,
			DatePicker: t,
			DateRangePicker: n,
			Field: s,
			FieldGroup: i,
			FieldLabel: e,
			FieldTitle: a
		};
	}
}, function() {
	var e = this, t = e._self._c, n = e._self._setupProxy;
	return t("div", { staticClass: "mgc:grid mgc:w-full mgc:gap-6 mgc:md:grid-cols-2" }, [t(n.FieldGroup, [t(n.Field, [t(n.FieldLabel, { attrs: { for: "dp-date" } }, [e._v("Дата обнаружения")]), t(n.DatePicker, {
		attrs: { id: "dp-date" },
		model: {
			value: n.date,
			callback: function(e) {
				n.date = e;
			},
			expression: "date"
		}
	})], 1), t(n.Field, [t(n.FieldTitle, [e._v("Период отчёта")]), t(n.DateRangePicker, {
		attrs: { today: n.today },
		model: {
			value: n.period,
			callback: function(e) {
				n.period = e;
			},
			expression: "period"
		}
	})], 1)], 1), t("div", { staticClass: "mgc:w-fit mgc:rounded-lg mgc:border" }, [t(n.Calendar, {
		attrs: {
			date: n.picked,
			month: n.month
		},
		on: {
			"update:date": function(e) {
				n.picked = e;
			},
			"update:month": function(e) {
				n.month = e;
			}
		}
	})], 1)], 1);
}, [], !1, null, null, null, null)).exports;
export { l as default };
