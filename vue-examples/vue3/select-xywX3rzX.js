import { $ as e, Ft as t, J as n, Kt as r, Q as i, bt as a, en as o, tt as s } from "./PopperRoot-DIwaw-Cj.js";
import { Sr as c, Tn as l, ci as u, di as d, fi as f, kn as p, li as m, mi as h, pi as g, si as _, ui as v, wn as y, xr as b } from "./isolated-CWv4uJsU.js";
// packages/ui-vue/examples/dropdowns/select.vue
var x = /* @__PURE__ */ s({
	__name: "select",
	setup(s) {
		let x = r("press-1"), S = r("pcs");
		return (r, s) => (a(), n(o(y), { class: "mgc:w-full mgc:max-w-sm" }, {
			default: t(() => [e(o(p), null, {
				default: t(() => [e(o(l), { id: "sl-line" }, {
					default: t(() => [...s[2] ||= [i("Линия", -1)]]),
					_: 1
				}), e(o(_), {
					modelValue: x.value,
					"onUpdate:modelValue": s[0] ||= (e) => x.value = e
				}, {
					default: t(() => [e(o(g), {
						class: "mgc:w-full",
						"aria-labelledby": "sl-line"
					}, {
						default: t(() => [e(o(h))]),
						_: 1
					}), e(o(u), null, {
						default: t(() => [
							e(o(m), null, {
								default: t(() => [
									e(o(d), null, {
										default: t(() => [...s[3] ||= [i("Прессовый цех", -1)]]),
										_: 1
									}),
									e(o(v), { value: "press-1" }, {
										default: t(() => [...s[4] ||= [i("Пресс П-400", -1)]]),
										_: 1
									}),
									e(o(v), { value: "press-2" }, {
										default: t(() => [...s[5] ||= [i("Пресс П-630", -1)]]),
										_: 1
									})
								]),
								_: 1
							}),
							e(o(f)),
							e(o(m), null, {
								default: t(() => [
									e(o(d), null, {
										default: t(() => [...s[6] ||= [i("Сварочный цех", -1)]]),
										_: 1
									}),
									e(o(v), { value: "weld-1" }, {
										default: t(() => [...s[7] ||= [i("Робот R-1", -1)]]),
										_: 1
									}),
									e(o(v), {
										value: "weld-2",
										disabled: ""
									}, {
										default: t(() => [...s[8] ||= [i("Робот R-2 (в ремонте)", -1)]]),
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
			}), e(o(p), null, {
				default: t(() => [e(o(l), { for: "ns-unit" }, {
					default: t(() => [...s[9] ||= [i("Единица измерения (системный список)", -1)]]),
					_: 1
				}), e(o(c), {
					id: "ns-unit",
					modelValue: S.value,
					"onUpdate:modelValue": s[1] ||= (e) => S.value = e
				}, {
					default: t(() => [e(o(b), { value: "pcs" }, {
						default: t(() => [...s[10] ||= [i("шт.", -1)]]),
						_: 1
					}), e(o(b), { value: "kg" }, {
						default: t(() => [...s[11] ||= [i("кг", -1)]]),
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
