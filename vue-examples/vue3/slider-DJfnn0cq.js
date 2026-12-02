import { $ as e, It as t, J as n, Q as r, Sn as i, bt as a, qt as o, tn as s, tt as c } from "./PopperRoot-C2lkHtXO.js";
import { Li as l, Mn as u, Nn as d, On as f } from "./isolated-Bg_zYGkT.js";
// packages/ui-vue/examples/inputs/slider.vue
var p = /* @__PURE__ */ c({
	__name: "slider",
	setup(c) {
		let p = o([60]), m = o([20, 80]);
		return (o, c) => (a(), n(s(f), { class: "mgc:w-full mgc:max-w-xl" }, {
			default: t(() => [e(s(d), null, {
				default: t(() => [e(s(u), null, {
					default: t(() => [r("Температура, °C: " + i(p.value[0]), 1)]),
					_: 1
				}), e(s(l), {
					modelValue: p.value,
					"onUpdate:modelValue": c[0] ||= (e) => p.value = e,
					max: 120,
					"aria-label": "Температура"
				}, null, 8, ["modelValue"])]),
				_: 1
			}), e(s(d), null, {
				default: t(() => [e(s(u), null, {
					default: t(() => [r("Давление, бар: " + i(m.value[0]) + "–" + i(m.value[1]), 1)]),
					_: 1
				}), e(s(l), {
					modelValue: m.value,
					"onUpdate:modelValue": c[1] ||= (e) => m.value = e,
					"aria-label": "Давление"
				}, null, 8, ["modelValue"])]),
				_: 1
			})]),
			_: 1
		}));
	}
});
export { p as default };
