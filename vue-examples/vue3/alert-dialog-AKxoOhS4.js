import { $ as e, J as t, Lt as n, et as r, nn as i, nt as a, xt as o } from "./PopperRoot-B1MCp0uD.js";
import { Bc as s, G as c, Vc as l, _ as u, d, f, g as p, h as m, m as h, p as g, u as _, v, y, zc as b } from "./isolated-CnIcWZmI.js";
// packages/ui-vue/examples/overlays/alert-dialog.vue
var x = /* @__PURE__ */ a({
	__name: "alert-dialog",
	setup(a) {
		let x = () => b.error("Партия удалена");
		return (a, b) => (o(), t(i(_), null, {
			default: n(() => [r(i(y), { "as-child": "" }, {
				default: n(() => [r(i(c), { variant: "destructive" }, {
					default: n(() => [r(i(l), { "data-icon": "inline-start" }), b[0] ||= e("Удалить партию", -1)]),
					_: 1
				})]),
				_: 1
			}), r(i(g), null, {
				default: n(() => [r(i(p), null, {
					default: n(() => [
						r(i(u), { class: "mgc:bg-destructive-soft mgc:text-destructive" }, {
							default: n(() => [r(i(s))]),
							_: 1
						}),
						r(i(v), null, {
							default: n(() => [...b[1] ||= [e("Удалить партию П-2026-118?", -1)]]),
							_: 1
						}),
						r(i(h), null, {
							default: n(() => [...b[2] ||= [e("Партия и 42 связанные записи будут удалены. Действие нельзя отменить.", -1)]]),
							_: 1
						})
					]),
					_: 1
				}), r(i(m), null, {
					default: n(() => [r(i(f), null, {
						default: n(() => [...b[3] ||= [e("Отмена", -1)]]),
						_: 1
					}), r(i(d), {
						variant: "destructive",
						onClick: x
					}, {
						default: n(() => [...b[4] ||= [e("Удалить", -1)]]),
						_: 1
					})]),
					_: 1
				})]),
				_: 1
			})]),
			_: 1
		}));
	}
});
export { x as default };
