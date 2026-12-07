import { $ as e, J as t, Jt as n, Lt as r, et as i, nn as a, nt as o, xt as s } from "./PopperRoot-B1MCp0uD.js";
import { Ba as c, G as l, Ha as u, La as d, Ra as f, Ua as p, Va as m, Wa as h, cr as g, nr as _, rl as v, rr as y, so as b, za as x } from "./isolated-CwRmNRyr.js";
// packages/ui-vue/examples/overlays/sheet.vue
var S = /* @__PURE__ */ o({
	__name: "sheet",
	setup(o) {
		let S = n(!0);
		return (n, o) => (s(), t(a(d), null, {
			default: r(() => [i(a(h), { "as-child": "" }, {
				default: r(() => [i(a(l), { variant: "outline" }, {
					default: r(() => [i(a(v), { "data-icon": "inline-start" }), o[1] ||= e("Фильтры", -1)]),
					_: 1
				})]),
				_: 1
			}), i(a(x), null, {
				default: r(() => [
					i(a(u), null, {
						default: r(() => [i(a(p), null, {
							default: r(() => [...o[2] ||= [e("Фильтры", -1)]]),
							_: 1
						}), i(a(c), null, {
							default: r(() => [...o[3] ||= [e("Отбор заявок в списке", -1)]]),
							_: 1
						})]),
						_: 1
					}),
					i(a(_), { class: "mgc:px-4" }, {
						default: r(() => [i(a(g), { orientation: "horizontal" }, {
							default: r(() => [i(a(b), {
								id: "sh-done",
								modelValue: S.value,
								"onUpdate:modelValue": o[0] ||= (e) => S.value = e
							}, null, 8, ["modelValue"]), i(a(y), { for: "sh-done" }, {
								default: r(() => [...o[4] ||= [e("Показывать выполненные", -1)]]),
								_: 1
							})]),
							_: 1
						})]),
						_: 1
					}),
					i(a(m), null, {
						default: r(() => [i(a(f), { "as-child": "" }, {
							default: r(() => [i(a(l), null, {
								default: r(() => [...o[5] ||= [e("Применить", -1)]]),
								_: 1
							})]),
							_: 1
						})]),
						_: 1
					})
				]),
				_: 1
			})]),
			_: 1
		}));
	}
});
export { S as default };
