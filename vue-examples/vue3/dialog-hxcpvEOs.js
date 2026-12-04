import { $ as e, J as t, Jt as n, Lt as r, et as i, nn as a, nt as o, xt as s } from "./PopperRoot-B1MCp0uD.js";
import { Ar as c, G as l, _n as u, dn as d, fn as f, gn as p, hn as m, mn as h, or as g, pn as _, tr as v, un as y } from "./isolated-CnIcWZmI.js";
// packages/ui-vue/examples/overlays/dialog.vue
var b = /* @__PURE__ */ o({
	__name: "dialog",
	setup(o) {
		let b = n(!1), x = n("");
		return (n, o) => (s(), t(a(y), {
			open: b.value,
			"onUpdate:open": o[2] ||= (e) => b.value = e
		}, {
			default: r(() => [i(a(u), { "as-child": "" }, {
				default: r(() => [i(a(l), { variant: "outline" }, {
					default: r(() => [...o[3] ||= [e("Закрыть заявку", -1)]]),
					_: 1
				})]),
				_: 1
			}), i(a(f), null, {
				default: r(() => [
					i(a(m), null, {
						default: r(() => [i(a(p), null, {
							default: r(() => [...o[4] ||= [e("Закрыть заявку?", -1)]]),
							_: 1
						}), i(a(_), null, {
							default: r(() => [...o[5] ||= [e("Заявка ЗН-2026-00481 перейдёт в статус «Выполнена».", -1)]]),
							_: 1
						})]),
						_: 1
					}),
					i(a(g), null, {
						default: r(() => [i(a(v), { for: "dlg-reason" }, {
							default: r(() => [...o[6] ||= [e("Что сделано", -1)]]),
							_: 1
						}), i(a(c), {
							id: "dlg-reason",
							modelValue: x.value,
							"onUpdate:modelValue": o[0] ||= (e) => x.value = e
						}, null, 8, ["modelValue"])]),
						_: 1
					}),
					i(a(h), null, {
						default: r(() => [i(a(d), { "as-child": "" }, {
							default: r(() => [i(a(l), { variant: "outline" }, {
								default: r(() => [...o[7] ||= [e("Отмена", -1)]]),
								_: 1
							})]),
							_: 1
						}), i(a(l), {
							disabled: !x.value,
							onClick: o[1] ||= (e) => b.value = !1
						}, {
							default: r(() => [...o[8] ||= [e("Закрыть заявку", -1)]]),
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
