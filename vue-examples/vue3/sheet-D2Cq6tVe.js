import { $ as e, J as t, Jt as n, Lt as r, et as i, nn as a, nt as o, xt as s } from "./PopperRoot-B1MCp0uD.js";
import { Fa as c, G as l, Ia as u, La as d, Ma as f, Na as p, Pa as m, Ra as h, Zc as g, er as _, or as v, to as y, tr as b, za as x } from "./isolated-B96tTngu.js";
// packages/ui-vue/examples/overlays/sheet.vue
var S = /* @__PURE__ */ o({
	__name: "sheet",
	setup(o) {
		let S = n(!0);
		return (n, o) => (s(), t(a(f), null, {
			default: r(() => [i(a(x), { "as-child": "" }, {
				default: r(() => [i(a(l), { variant: "outline" }, {
					default: r(() => [i(a(g), { "data-icon": "inline-start" }), o[1] ||= e("Фильтры", -1)]),
					_: 1
				})]),
				_: 1
			}), i(a(m), null, {
				default: r(() => [
					i(a(d), null, {
						default: r(() => [i(a(h), null, {
							default: r(() => [...o[2] ||= [e("Фильтры", -1)]]),
							_: 1
						}), i(a(c), null, {
							default: r(() => [...o[3] ||= [e("Отбор заявок в списке", -1)]]),
							_: 1
						})]),
						_: 1
					}),
					i(a(_), { class: "mgc:px-4" }, {
						default: r(() => [i(a(v), { orientation: "horizontal" }, {
							default: r(() => [i(a(y), {
								id: "sh-done",
								modelValue: S.value,
								"onUpdate:modelValue": o[0] ||= (e) => S.value = e
							}, null, 8, ["modelValue"]), i(a(b), { for: "sh-done" }, {
								default: r(() => [...o[4] ||= [e("Показывать выполненные", -1)]]),
								_: 1
							})]),
							_: 1
						})]),
						_: 1
					}),
					i(a(u), null, {
						default: r(() => [i(a(p), { "as-child": "" }, {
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
