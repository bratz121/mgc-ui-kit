import { $ as e, It as t, J as n, Q as r, bt as i, qt as a, tn as o, tt as s } from "./PopperRoot-C2lkHtXO.js";
import { Ar as c, Ci as l, Nn as u, On as d, Si as f, _i as p, bi as m, gi as h, kn as g, kr as _, vi as v, xi as y, yi as b } from "./isolated-Bg_zYGkT.js";
// packages/ui-vue/examples/dropdowns/select.vue
var x = /* @__PURE__ */ s({
	__name: "select",
	setup(s) {
		let x = a("press-1"), S = a("pcs");
		return (a, s) => (i(), n(o(d), { class: "mgc:w-full mgc:max-w-sm" }, {
			default: t(() => [e(o(u), null, {
				default: t(() => [e(o(g), { id: "sl-line" }, {
					default: t(() => [...s[2] ||= [r("Линия", -1)]]),
					_: 1
				}), e(o(h), {
					modelValue: x.value,
					"onUpdate:modelValue": s[0] ||= (e) => x.value = e
				}, {
					default: t(() => [e(o(f), {
						class: "mgc:w-full",
						"aria-labelledby": "sl-line"
					}, {
						default: t(() => [e(o(l))]),
						_: 1
					}), e(o(p), null, {
						default: t(() => [
							e(o(v), null, {
								default: t(() => [
									e(o(m), null, {
										default: t(() => [...s[3] ||= [r("Прессовый цех", -1)]]),
										_: 1
									}),
									e(o(b), { value: "press-1" }, {
										default: t(() => [...s[4] ||= [r("Пресс П-400", -1)]]),
										_: 1
									}),
									e(o(b), { value: "press-2" }, {
										default: t(() => [...s[5] ||= [r("Пресс П-630", -1)]]),
										_: 1
									})
								]),
								_: 1
							}),
							e(o(y)),
							e(o(v), null, {
								default: t(() => [
									e(o(m), null, {
										default: t(() => [...s[6] ||= [r("Сварочный цех", -1)]]),
										_: 1
									}),
									e(o(b), { value: "weld-1" }, {
										default: t(() => [...s[7] ||= [r("Робот R-1", -1)]]),
										_: 1
									}),
									e(o(b), {
										value: "weld-2",
										disabled: ""
									}, {
										default: t(() => [...s[8] ||= [r("Робот R-2 (в ремонте)", -1)]]),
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
			}), e(o(u), null, {
				default: t(() => [e(o(g), { for: "ns-unit" }, {
					default: t(() => [...s[9] ||= [r("Единица измерения (системный список)", -1)]]),
					_: 1
				}), e(o(c), {
					id: "ns-unit",
					modelValue: S.value,
					"onUpdate:modelValue": s[1] ||= (e) => S.value = e
				}, {
					default: t(() => [e(o(_), { value: "pcs" }, {
						default: t(() => [...s[10] ||= [r("шт.", -1)]]),
						_: 1
					}), e(o(_), { value: "kg" }, {
						default: t(() => [...s[11] ||= [r("кг", -1)]]),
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
