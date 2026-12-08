import { M as e, O as t, a as n, j as r, m as i, p as a } from "./icons-DAQqA3wV.js";
import { H as o, Wn as s, ca as c, gt as l, vl as u } from "./dist-BeDrfJxo.js";
import { t as d } from "./_plugin-vue2_normalizer-BsQCPe9D.js";
var f = (/* @__PURE__ */ d({
	__name: "report",
	setup(d) {
		return {
			__sfc: !0,
			since: Date.now() - 145e4,
			reason: u("hydraulics"),
			quantity: u(312),
			reasons: [
				{
					value: "hydraulics",
					label: "Гидравлика",
					icon: a
				},
				{
					value: "electrics",
					label: "Электрика",
					icon: e
				},
				{
					value: "material",
					label: "Материал",
					icon: n
				},
				{
					value: "tooling",
					label: "Оснастка",
					icon: r
				},
				{
					value: "quality",
					label: "Качество",
					icon: t
				},
				{
					value: "other",
					label: "Другое",
					icon: i
				}
			],
			Button: o,
			ChoiceTiles: l,
			ElapsedTimer: s,
			QuantityPad: c
		};
	}
}, function() {
	var e = this, t = e._self._c, n = e._self._setupProxy;
	return t("div", { staticClass: "mgc:mx-auto mgc:flex mgc:w-full mgc:max-w-sm mgc:flex-col mgc:gap-4" }, [
		t(n.ElapsedTimer, { attrs: { since: n.since } }),
		t(n.ChoiceTiles, {
			attrs: {
				options: n.reasons,
				"aria-label": "Причина простоя"
			},
			model: {
				value: n.reason,
				callback: function(e) {
					n.reason = e;
				},
				expression: "reason"
			}
		}),
		t(n.QuantityPad, {
			attrs: {
				label: "Выпуск за смену, шт",
				plan: 400
			},
			model: {
				value: n.quantity,
				callback: function(e) {
					n.quantity = e;
				},
				expression: "quantity"
			}
		}),
		t(n.Button, { attrs: { size: "lg" } }, [e._v("Закрыть простой")])
	], 1);
}, [], !1, null, null, null, null)).exports;
export { f as default };
