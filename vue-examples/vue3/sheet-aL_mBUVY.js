import { $ as e, Ft as t, J as n, Kt as r, Q as i, bt as a, en as o, tt as s } from "./PopperRoot-DIwaw-Cj.js";
import { Ci as c, L as l, Ni as u, Si as d, Tn as f, _i as p, bi as m, gi as h, kn as g, rs as _, vi as v, wn as y, xi as b, yi as x } from "./isolated-S2RZvPgx.js";
// packages/ui-vue/examples/overlays/sheet.vue
var S = /* @__PURE__ */ s({
	__name: "sheet",
	setup(s) {
		let S = r(!0);
		return (r, s) => (a(), n(o(h), null, {
			default: t(() => [e(o(c), { "as-child": "" }, {
				default: t(() => [e(o(l), { variant: "outline" }, {
					default: t(() => [e(o(_), { "data-icon": "inline-start" }), s[1] ||= i("Фильтры", -1)]),
					_: 1
				})]),
				_: 1
			}), e(o(v), null, {
				default: t(() => [
					e(o(b), null, {
						default: t(() => [e(o(d), null, {
							default: t(() => [...s[2] ||= [i("Фильтры", -1)]]),
							_: 1
						}), e(o(x), null, {
							default: t(() => [...s[3] ||= [i("Отбор заявок в списке", -1)]]),
							_: 1
						})]),
						_: 1
					}),
					e(o(y), { class: "mgc:px-4" }, {
						default: t(() => [e(o(g), { orientation: "horizontal" }, {
							default: t(() => [e(o(u), {
								id: "sh-done",
								modelValue: S.value,
								"onUpdate:modelValue": s[0] ||= (e) => S.value = e
							}, null, 8, ["modelValue"]), e(o(f), { for: "sh-done" }, {
								default: t(() => [...s[4] ||= [i("Показывать выполненные", -1)]]),
								_: 1
							})]),
							_: 1
						})]),
						_: 1
					}),
					e(o(m), null, {
						default: t(() => [e(o(p), { "as-child": "" }, {
							default: t(() => [e(o(l), null, {
								default: t(() => [...s[5] ||= [i("Применить", -1)]]),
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
