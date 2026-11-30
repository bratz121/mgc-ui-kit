import { $ as e, Ft as t, J as n, Kt as r, Q as i, bt as a, en as o, tt as s, xn as c } from "./PopperRoot-DIwaw-Cj.js";
import { Oi as l, On as u, kn as d, wn as f } from "./isolated-CWv4uJsU.js";
// packages/ui-vue/examples/inputs/slider.vue
var p = /* @__PURE__ */ s({
	__name: "slider",
	setup(s) {
		let p = r([60]), m = r([20, 80]);
		return (r, s) => (a(), n(o(f), { class: "mgc:w-full mgc:max-w-xl" }, {
			default: t(() => [e(o(d), null, {
				default: t(() => [e(o(u), null, {
					default: t(() => [i("Температура, °C: " + c(p.value[0]), 1)]),
					_: 1
				}), e(o(l), {
					modelValue: p.value,
					"onUpdate:modelValue": s[0] ||= (e) => p.value = e,
					max: 120,
					"aria-label": "Температура"
				}, null, 8, ["modelValue"])]),
				_: 1
			}), e(o(d), null, {
				default: t(() => [e(o(u), null, {
					default: t(() => [i("Давление, бар: " + c(m.value[0]) + "–" + c(m.value[1]), 1)]),
					_: 1
				}), e(o(l), {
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
