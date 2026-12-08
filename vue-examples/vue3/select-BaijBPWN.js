import { $ as e, J as t, Jt as n, Lt as r, et as i, nn as a, nt as o, xt as s } from "./PopperRoot-B1MCp0uD.js";
import { Aa as c, Ei as l, Fa as u, Ma as d, Na as f, Oa as p, Pa as m, Ti as h, cr as g, ja as _, ka as v, nr as y, rr as b } from "./isolated-B8xG9IF4.js";
// packages/ui-vue/examples/dropdowns/select.vue
var x = /* @__PURE__ */ o({
	__name: "select",
	setup(o) {
		let x = n("press-1"), S = n("pcs");
		return (n, o) => (s(), t(a(y), { class: "mgc:w-full mgc:max-w-sm" }, {
			default: r(() => [i(a(g), null, {
				default: r(() => [i(a(b), { id: "sl-line" }, {
					default: r(() => [...o[2] ||= [e("Линия", -1)]]),
					_: 1
				}), i(a(p), {
					modelValue: x.value,
					"onUpdate:modelValue": o[0] ||= (e) => x.value = e
				}, {
					default: r(() => [i(a(m), {
						class: "mgc:w-full",
						"aria-labelledby": "sl-line"
					}, {
						default: r(() => [i(a(u))]),
						_: 1
					}), i(a(v), null, {
						default: r(() => [
							i(a(c), null, {
								default: r(() => [
									i(a(d), null, {
										default: r(() => [...o[3] ||= [e("Прессовый цех", -1)]]),
										_: 1
									}),
									i(a(_), { value: "press-1" }, {
										default: r(() => [...o[4] ||= [e("Пресс П-400", -1)]]),
										_: 1
									}),
									i(a(_), { value: "press-2" }, {
										default: r(() => [...o[5] ||= [e("Пресс П-630", -1)]]),
										_: 1
									})
								]),
								_: 1
							}),
							i(a(f)),
							i(a(c), null, {
								default: r(() => [
									i(a(d), null, {
										default: r(() => [...o[6] ||= [e("Сварочный цех", -1)]]),
										_: 1
									}),
									i(a(_), { value: "weld-1" }, {
										default: r(() => [...o[7] ||= [e("Робот R-1", -1)]]),
										_: 1
									}),
									i(a(_), {
										value: "weld-2",
										disabled: ""
									}, {
										default: r(() => [...o[8] ||= [e("Робот R-2 (в ремонте)", -1)]]),
										_: 1
									})
								]),
								_: 1
							})
						]),
						_: 1
					})]),
					_: 1
				}, 8, ["modelValue"])]),
				_: 1
			}), i(a(g), null, {
				default: r(() => [i(a(b), { for: "ns-unit" }, {
					default: r(() => [...o[9] ||= [e("Единица измерения (системный список)", -1)]]),
					_: 1
				}), i(a(l), {
					id: "ns-unit",
					modelValue: S.value,
					"onUpdate:modelValue": o[1] ||= (e) => S.value = e
				}, {
					default: r(() => [i(a(h), { value: "pcs" }, {
						default: r(() => [...o[10] ||= [e("шт.", -1)]]),
						_: 1
					}), i(a(h), { value: "kg" }, {
						default: r(() => [...o[11] ||= [e("кг", -1)]]),
						_: 1
					})]),
					_: 1
				}, 8, ["modelValue"])]),
				_: 1
			})]),
			_: 1
		}));
	}
});
export { x as default };
