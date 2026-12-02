import { $n as e, Zn as t, ji as n, ll as r, nr as i, vo as a } from "./dist-BQobIqa8.js";
import { t as o } from "./_plugin-vue2_normalizer-BsQCPe9D.js";
var s = (/* @__PURE__ */ o({
	__name: "numbers",
	setup(o) {
		return {
			__sfc: !0,
			qty: r(1284),
			pressure: r(6.5),
			scrap: r(3),
			start: r("08:00"),
			Field: t,
			FieldDescription: e,
			FieldLabel: i,
			NumberInput: n,
			TimeInput: a
		};
	}
}, function() {
	var e = this, t = e._self._c, n = e._self._setupProxy;
	return t("div", { staticClass: "mgc:grid mgc:w-full mgc:items-start mgc:gap-6 mgc:md:grid-cols-2" }, [
		t(n.Field, [
			t(n.FieldLabel, { attrs: { for: "vue-qty" } }, [e._v("Выпуск")]),
			t(n.NumberInput, {
				attrs: {
					id: "vue-qty",
					min: 0,
					unit: "шт"
				},
				model: {
					value: n.qty,
					callback: function(e) {
						n.qty = e;
					},
					expression: "qty"
				}
			}),
			t(n.FieldDescription, [e._v("Значение: " + e._s(n.qty ?? "пусто"))])
		], 1),
		t(n.Field, [
			t(n.FieldLabel, { attrs: { for: "vue-pressure" } }, [e._v("Давление")]),
			t(n.NumberInput, {
				attrs: {
					id: "vue-pressure",
					min: 0,
					max: 10,
					step: .1,
					precision: 1,
					unit: "бар"
				},
				model: {
					value: n.pressure,
					callback: function(e) {
						n.pressure = e;
					},
					expression: "pressure"
				}
			}),
			t(n.FieldDescription, [e._v("От 0 до 10 бар, шаг 0,1")])
		], 1),
		t(n.Field, [t(n.FieldLabel, { attrs: { for: "vue-scrap" } }, [e._v("Брак на терминале")]), t(n.NumberInput, {
			attrs: {
				id: "vue-scrap",
				min: 0,
				size: "lg",
				unit: "шт"
			},
			model: {
				value: n.scrap,
				callback: function(e) {
					n.scrap = e;
				},
				expression: "scrap"
			}
		})], 1),
		t(n.Field, [
			t(n.FieldLabel, { attrs: { for: "vue-start" } }, [e._v("Начало простоя")]),
			t(n.TimeInput, {
				attrs: { id: "vue-start" },
				model: {
					value: n.start,
					callback: function(e) {
						n.start = e;
					},
					expression: "start"
				}
			}),
			t(n.FieldDescription, [e._v("Время: " + e._s(n.start || "пусто"))])
		], 1)
	], 1);
}, [], !1, null, null, null, null)).exports;
export { s as default };
