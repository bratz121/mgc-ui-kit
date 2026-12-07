import { qr as e } from "./dist-DqEHP8pP.js";
import { t } from "./_plugin-vue2_normalizer-BsQCPe9D.js";
var n = (/* @__PURE__ */ t({
	__name: "kpi",
	setup(t) {
		return {
			__sfc: !0,
			KpiHero: e
		};
	}
}, function() {
	var e = this;
	return (0, e._self._c)(e._self._setupProxy.KpiHero, {
		staticClass: "mgc:mx-auto mgc:w-full mgc:max-w-sm",
		attrs: {
			label: "OEE смены",
			value: "78,4",
			unit: "%",
			note: "план 80 % · +2,1 к вчера",
			aside: {
				label: "до конца",
				value: "03:12"
			},
			bars: [
				62,
				70,
				74,
				40,
				81,
				86,
				79,
				83,
				null,
				null,
				null,
				null
			],
			"bars-low": 50,
			current: 7,
			metrics: [
				{
					label: "Доступность",
					value: 86
				},
				{
					label: "Скорость",
					value: 93
				},
				{
					label: "Качество",
					value: 98
				}
			]
		}
	});
}, [], !1, null, null, null, null)).exports;
export { n as default };
