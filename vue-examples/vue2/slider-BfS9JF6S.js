import { Oi as e, Tn as t, kn as n, ps as r, xn as i } from "./dist-BV4JR96J.js";
import { t as a } from "./_plugin-vue2_normalizer-BsQCPe9D.js";
var o = (/* @__PURE__ */ a({
	__name: "slider",
	setup(a) {
		return {
			__sfc: !0,
			temperature: r([60]),
			pressure: r([20, 80]),
			Field: i,
			FieldGroup: t,
			FieldTitle: n,
			Slider: e
		};
	}
}, function() {
	var e = this, t = e._self._c, n = e._self._setupProxy;
	return t(n.FieldGroup, { staticClass: "mgc:w-full mgc:max-w-xl" }, [t(n.Field, [t(n.FieldTitle, [e._v("Температура, °C: " + e._s(n.temperature[0]))]), t(n.Slider, {
		attrs: {
			max: 120,
			"aria-label": "Температура"
		},
		model: {
			value: n.temperature,
			callback: function(e) {
				n.temperature = e;
			},
			expression: "temperature"
		}
	})], 1), t(n.Field, [t(n.FieldTitle, [e._v("Давление, бар: " + e._s(n.pressure[0]) + "–" + e._s(n.pressure[1]))]), t(n.Slider, {
		attrs: { "aria-label": "Давление" },
		model: {
			value: n.pressure,
			callback: function(e) {
				n.pressure = e;
			},
			expression: "pressure"
		}
	})], 1)], 1);
}, [], !1, null, null, null, null)).exports;
export { o as default };
