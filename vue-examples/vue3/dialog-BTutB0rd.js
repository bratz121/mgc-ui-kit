import { $ as e, Ft as t, J as n, Kt as r, Q as i, bt as a, en as o, tt as s } from "./PopperRoot-DIwaw-Cj.js";
import { Bt as c, Gt as l, Ht as u, L as d, Rt as f, Tn as p, Ut as m, Vt as h, Wn as g, Wt as _, kn as v, zt as y } from "./isolated-S2RZvPgx.js";
// packages/ui-vue/examples/overlays/dialog.vue
var b = /* @__PURE__ */ s({
	__name: "dialog",
	setup(s) {
		let b = r(!1), x = r("");
		return (r, s) => (a(), n(o(f), {
			open: b.value,
			"onUpdate:open": s[2] ||= (e) => b.value = e
		}, {
			default: t(() => [e(o(l), { "as-child": "" }, {
				default: t(() => [e(o(d), { variant: "outline" }, {
					default: t(() => [...s[3] ||= [i("Закрыть заявку", -1)]]),
					_: 1
				})]),
				_: 1
			}), e(o(c), null, {
				default: t(() => [
					e(o(m), null, {
						default: t(() => [e(o(_), null, {
							default: t(() => [...s[4] ||= [i("Закрыть заявку?", -1)]]),
							_: 1
						}), e(o(h), null, {
							default: t(() => [...s[5] ||= [i("Заявка ЗН-2026-00481 перейдёт в статус «Выполнена».", -1)]]),
							_: 1
						})]),
						_: 1
					}),
					e(o(v), null, {
						default: t(() => [e(o(p), { for: "dlg-reason" }, {
							default: t(() => [...s[6] ||= [i("Что сделано", -1)]]),
							_: 1
						}), e(o(g), {
							id: "dlg-reason",
							modelValue: x.value,
							"onUpdate:modelValue": s[0] ||= (e) => x.value = e
						}, null, 8, ["modelValue"])]),
						_: 1
					}),
					e(o(u), null, {
						default: t(() => [e(o(y), { "as-child": "" }, {
							default: t(() => [e(o(d), { variant: "outline" }, {
								default: t(() => [...s[7] ||= [i("Отмена", -1)]]),
								_: 1
							})]),
							_: 1
						}), e(o(d), {
							disabled: !x.value,
							onClick: s[1] ||= (e) => b.value = !1
						}, {
							default: t(() => [...s[8] ||= [i("Закрыть заявку", -1)]]),
							_: 1
						}, 8, ["disabled"])]),
						_: 1
					})
				]),
				_: 1
			})]),
			_: 1
		}, 8, ["open"]));
	}
});
export { b as default };
