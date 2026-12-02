import { $ as e, It as t, J as n, Q as r, bt as i, qt as a, tn as o, tt as s } from "./PopperRoot-C2lkHtXO.js";
import { Ai as c, Cs as l, Di as u, Ei as d, L as f, Mi as p, Nn as m, Oi as h, On as g, Ti as _, Wi as v, ji as y, ki as b, kn as x } from "./isolated-Bg_zYGkT.js";
// packages/ui-vue/examples/overlays/sheet.vue
var S = /* @__PURE__ */ s({
	__name: "sheet",
	setup(s) {
		let S = a(!0);
		return (a, s) => (i(), n(o(_), null, {
			default: t(() => [e(o(p), { "as-child": "" }, {
				default: t(() => [e(o(f), { variant: "outline" }, {
					default: t(() => [e(o(l), { "data-icon": "inline-start" }), s[1] ||= r("Фильтры", -1)]),
					_: 1
				})]),
				_: 1
			}), e(o(u), null, {
				default: t(() => [
					e(o(c), null, {
						default: t(() => [e(o(y), null, {
							default: t(() => [...s[2] ||= [r("Фильтры", -1)]]),
							_: 1
						}), e(o(h), null, {
							default: t(() => [...s[3] ||= [r("Отбор заявок в списке", -1)]]),
							_: 1
						})]),
						_: 1
					}),
					e(o(g), { class: "mgc:px-4" }, {
						default: t(() => [e(o(m), { orientation: "horizontal" }, {
							default: t(() => [e(o(v), {
								id: "sh-done",
								modelValue: S.value,
								"onUpdate:modelValue": s[0] ||= (e) => S.value = e
							}, null, 8, ["modelValue"]), e(o(x), { for: "sh-done" }, {
								default: t(() => [...s[4] ||= [r("Показывать выполненные", -1)]]),
								_: 1
							})]),
							_: 1
						})]),
						_: 1
					}),
					e(o(b), null, {
						default: t(() => [e(o(d), { "as-child": "" }, {
							default: t(() => [e(o(f), null, {
								default: t(() => [...s[5] ||= [r("Применить", -1)]]),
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
