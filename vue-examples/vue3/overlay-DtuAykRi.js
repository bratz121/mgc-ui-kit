import { $ as e, J as t, Jt as n, Lt as r, et as i, nn as a, nt as o, xt as s } from "./PopperRoot-B1MCp0uD.js";
import { $ as c, G as l, J as u, Mr as d, X as f, Xr as p, Z as m, cr as h, et as g, rr as _ } from "./isolated-CwRmNRyr.js";
// packages/ui-vue/examples/states/overlay.vue
var v = /* @__PURE__ */ o({
	__name: "overlay",
	setup(o) {
		let v = n(!1), y = n("1 284");
		function b() {
			v.value = !0, setTimeout(() => v.value = !1, 1800);
		}
		return (n, o) => (s(), t(a(p), {
			loading: v.value,
			label: "Сохраняем показания…",
			class: "mgc:max-w-md mgc:rounded-xl"
		}, {
			default: r(() => [i(a(u), null, {
				default: r(() => [i(a(c), null, {
					default: r(() => [i(a(g), null, {
						default: r(() => [...o[1] ||= [e("Показания счётчиков", -1)]]),
						_: 1
					}), i(a(m), null, {
						default: r(() => [...o[2] ||= [e("Линия сборки №1 · смена 2", -1)]]),
						_: 1
					})]),
					_: 1
				}), i(a(f), { class: "mgc:flex mgc:flex-col mgc:gap-3" }, {
					default: r(() => [i(a(h), null, {
						default: r(() => [i(a(_), { for: "vue-ov-energy" }, {
							default: r(() => [...o[3] ||= [e("Электроэнергия, кВт·ч", -1)]]),
							_: 1
						}), i(a(d), {
							id: "vue-ov-energy",
							modelValue: y.value,
							"onUpdate:modelValue": o[0] ||= (e) => y.value = e
						}, null, 8, ["modelValue"])]),
						_: 1
					}), i(a(l), { onClick: b }, {
						default: r(() => [...o[4] ||= [e("Сохранить", -1)]]),
						_: 1
					})]),
					_: 1
				})]),
				_: 1
			})]),
			_: 1
		}, 8, ["loading"]));
	}
});
export { v as default };
