import { $ as e, It as t, J as n, Q as r, bt as i, qt as a, tn as o, tt as s } from "./PopperRoot-C2lkHtXO.js";
import { Gt as c, Ht as l, Jt as u, Kt as d, L as f, Nn as p, Ut as m, Vt as h, Wt as g, Zn as _, kn as v, qt as y } from "./isolated-Bg_zYGkT.js";
// packages/ui-vue/examples/overlays/dialog.vue
var b = /* @__PURE__ */ s({
	__name: "dialog",
	setup(s) {
		let b = a(!1), x = a("");
		return (a, s) => (i(), n(o(h), {
			open: b.value,
			"onUpdate:open": s[2] ||= (e) => b.value = e
		}, {
			default: t(() => [e(o(u), { "as-child": "" }, {
				default: t(() => [e(o(f), { variant: "outline" }, {
					default: t(() => [...s[3] ||= [r("Закрыть заявку", -1)]]),
					_: 1
				})]),
				_: 1
			}), e(o(m), null, {
				default: t(() => [
					e(o(d), null, {
						default: t(() => [e(o(y), null, {
							default: t(() => [...s[4] ||= [r("Закрыть заявку?", -1)]]),
							_: 1
						}), e(o(g), null, {
							default: t(() => [...s[5] ||= [r("Заявка ЗН-2026-00481 перейдёт в статус «Выполнена».", -1)]]),
							_: 1
						})]),
						_: 1
					}),
					e(o(p), null, {
						default: t(() => [e(o(v), { for: "dlg-reason" }, {
							default: t(() => [...s[6] ||= [r("Что сделано", -1)]]),
							_: 1
						}), e(o(_), {
							id: "dlg-reason",
							modelValue: x.value,
							"onUpdate:modelValue": s[0] ||= (e) => x.value = e
						}, null, 8, ["modelValue"])]),
						_: 1
					}),
					e(o(c), null, {
						default: t(() => [e(o(l), { "as-child": "" }, {
							default: t(() => [e(o(f), { variant: "outline" }, {
								default: t(() => [...s[7] ||= [r("Отмена", -1)]]),
								_: 1
							})]),
							_: 1
						}), e(o(f), {
							disabled: !x.value,
							onClick: s[1] ||= (e) => b.value = !1
						}, {
							default: t(() => [...s[8] ||= [r("Закрыть заявку", -1)]]),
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
