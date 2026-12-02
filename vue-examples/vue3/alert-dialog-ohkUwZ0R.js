import { $ as e, It as t, J as n, Q as r, bt as i, tn as a, tt as o } from "./PopperRoot-C2lkHtXO.js";
import { L as s, _ as c, _s as l, c as u, d, f, g as p, gs as m, h, hs as g, l as _, m as v, p as y, u as b } from "./isolated-Bg_zYGkT.js";
// packages/ui-vue/examples/overlays/alert-dialog.vue
var x = /* @__PURE__ */ o({
	__name: "alert-dialog",
	setup(o) {
		let x = () => g.error("Партия удалена");
		return (o, g) => (i(), n(a(u), null, {
			default: t(() => [e(a(c), { "as-child": "" }, {
				default: t(() => [e(a(s), { variant: "destructive" }, {
					default: t(() => [e(a(l), { "data-icon": "inline-start" }), g[0] ||= r("Удалить партию", -1)]),
					_: 1
				})]),
				_: 1
			}), e(a(d), null, {
				default: t(() => [e(a(v), null, {
					default: t(() => [
						e(a(h), { class: "mgc:bg-destructive-soft mgc:text-destructive" }, {
							default: t(() => [e(a(m))]),
							_: 1
						}),
						e(a(p), null, {
							default: t(() => [...g[1] ||= [r("Удалить партию П-2026-118?", -1)]]),
							_: 1
						}),
						e(a(f), null, {
							default: t(() => [...g[2] ||= [r("Партия и 42 связанные записи будут удалены. Действие нельзя отменить.", -1)]]),
							_: 1
						})
					]),
					_: 1
				}), e(a(y), null, {
					default: t(() => [e(a(b), null, {
						default: t(() => [...g[3] ||= [r("Отмена", -1)]]),
						_: 1
					}), e(a(_), {
						variant: "destructive",
						onClick: x
					}, {
						default: t(() => [...g[4] ||= [r("Удалить", -1)]]),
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
