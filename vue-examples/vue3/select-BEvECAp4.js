import { $ as e, J as t, Jt as n, Lt as r, et as i, nn as a, nt as o, xt as s } from "./PopperRoot-B1MCp0uD.js";
import { Aa as c, Ca as l, Da as u, Ea as d, Oa as f, Si as p, Ta as m, er as h, ka as g, or as _, tr as v, wa as y, xi as b } from "./isolated-_j-c-Yq-.js";
// packages/ui-vue/examples/dropdowns/select.vue
var x = /* @__PURE__ */ o({
	__name: "select",
	setup(o) {
		let x = n("press-1"), S = n("pcs");
		return (n, o) => (s(), t(a(h), { class: "mgc:w-full mgc:max-w-sm" }, {
			default: r(() => [i(a(_), null, {
				default: r(() => [i(a(v), { id: "sl-line" }, {
					default: r(() => [...o[2] ||= [e("Линия", -1)]]),
					_: 1
				}), i(a(l), {
					modelValue: x.value,
					"onUpdate:modelValue": o[0] ||= (e) => x.value = e
				}, {
					default: r(() => [i(a(g), {
						class: "mgc:w-full",
						"aria-labelledby": "sl-line"
					}, {
						default: r(() => [i(a(c))]),
						_: 1
					}), i(a(y), null, {
						default: r(() => [
							i(a(m), null, {
								default: r(() => [
									i(a(u), null, {
										default: r(() => [...o[3] ||= [e("Прессовый цех", -1)]]),
										_: 1
									}),
									i(a(d), { value: "press-1" }, {
										default: r(() => [...o[4] ||= [e("Пресс П-400", -1)]]),
										_: 1
									}),
									i(a(d), { value: "press-2" }, {
										default: r(() => [...o[5] ||= [e("Пресс П-630", -1)]]),
										_: 1
									})
								]),
								_: 1
							}),
							i(a(f)),
							i(a(m), null, {
								default: r(() => [
									i(a(u), null, {
										default: r(() => [...o[6] ||= [e("Сварочный цех", -1)]]),
										_: 1
									}),
									i(a(d), { value: "weld-1" }, {
										default: r(() => [...o[7] ||= [e("Робот R-1", -1)]]),
										_: 1
									}),
									i(a(d), {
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
			}), i(a(_), null, {
				default: r(() => [i(a(v), { for: "ns-unit" }, {
					default: r(() => [...o[9] ||= [e("Единица измерения (системный список)", -1)]]),
					_: 1
				}), i(a(p), {
					id: "ns-unit",
					modelValue: S.value,
					"onUpdate:modelValue": o[1] ||= (e) => S.value = e
				}, {
					default: r(() => [i(a(b), { value: "pcs" }, {
						default: r(() => [...o[10] ||= [e("шт.", -1)]]),
						_: 1
					}), i(a(b), { value: "kg" }, {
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
