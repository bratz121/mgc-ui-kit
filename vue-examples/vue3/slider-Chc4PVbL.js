import { $ as e, Cn as t, J as n, Jt as r, Lt as i, et as a, nn as o, nt as s, xt as c } from "./PopperRoot-B1MCp0uD.js";
import { ar as l, er as u, or as d, qa as f } from "./isolated-_j-c-Yq-.js";
// packages/ui-vue/examples/inputs/slider.vue
var p = /* @__PURE__ */ s({
	__name: "slider",
	setup(s) {
		let p = r([60]), m = r([20, 80]);
		return (r, s) => (c(), n(o(u), { class: "mgc:w-full mgc:max-w-xl" }, {
			default: i(() => [a(o(d), null, {
				default: i(() => [a(o(l), null, {
					default: i(() => [e("Температура, °C: " + t(p.value[0]), 1)]),
					_: 1
				}), a(o(f), {
					modelValue: p.value,
					"onUpdate:modelValue": s[0] ||= (e) => p.value = e,
					max: 120,
					"aria-label": "Температура"
				}, null, 8, ["modelValue"])]),
				_: 1
			}), a(o(d), null, {
				default: i(() => [a(o(l), null, {
					default: i(() => [e("Давление, бар: " + t(m.value[0]) + "–" + t(m.value[1]), 1)]),
					_: 1
				}), a(o(f), {
					modelValue: m.value,
					"onUpdate:modelValue": s[1] ||= (e) => m.value = e,
					"aria-label": "Давление"
				}, null, 8, ["modelValue"])]),
				_: 1
			})]),
			_: 1
		}));
	}
});
export { p as default };
