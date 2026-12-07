import { J as e, nn as t, nt as n, xt as r } from "./PopperRoot-B1MCp0uD.js";
import { qr as i } from "./isolated-CwRmNRyr.js";
// packages/ui-vue/examples/mobile-components/kpi.vue
var a = /* @__PURE__ */ n({
	__name: "kpi",
	setup(n) {
		return (n, a) => (r(), e(t(i), {
			class: "mgc:mx-auto mgc:w-full mgc:max-w-sm",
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
		}));
	}
});
export { a as default };
