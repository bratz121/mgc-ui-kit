import { $ as e, J as t, Lt as n, et as r, nn as i, nt as a, xt as o } from "./PopperRoot-B1MCp0uD.js";
import { Bc as s, G as c, Hc as l, Vc as u, _ as d, d as f, f as p, g as m, h, m as g, p as _, u as v, v as y, y as b } from "./isolated-C-c7tuuM.js";
// packages/ui-vue/examples/overlays/alert-dialog.vue
var x = /* @__PURE__ */ a({
	__name: "alert-dialog",
	setup(a) {
		let x = () => s.error("Партия удалена");
		return (a, s) => (o(), t(i(v), null, {
			default: n(() => [r(i(b), { "as-child": "" }, {
				default: n(() => [r(i(c), { variant: "destructive" }, {
					default: n(() => [r(i(l), { "data-icon": "inline-start" }), s[0] ||= e("Удалить партию", -1)]),
					_: 1
				})]),
				_: 1
			}), r(i(_), null, {
				default: n(() => [r(i(m), null, {
					default: n(() => [
						r(i(d), { class: "mgc:bg-destructive-soft mgc:text-destructive" }, {
							default: n(() => [r(i(u))]),
							_: 1
						}),
						r(i(y), null, {
							default: n(() => [...s[1] ||= [e("Удалить партию П-2026-118?", -1)]]),
							_: 1
						}),
						r(i(g), null, {
							default: n(() => [...s[2] ||= [e("Партия и 42 связанные записи будут удалены. Действие нельзя отменить.", -1)]]),
							_: 1
						})
					]),
					_: 1
				}), r(i(h), null, {
					default: n(() => [r(i(p), null, {
						default: n(() => [...s[3] ||= [e("Отмена", -1)]]),
						_: 1
					}), r(i(f), {
						variant: "destructive",
						onClick: x
					}, {
						default: n(() => [...s[4] ||= [e("Удалить", -1)]]),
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
