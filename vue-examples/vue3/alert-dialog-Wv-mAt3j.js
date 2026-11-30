import { $ as e, Ft as t, J as n, Q as r, bt as i, en as a, tt as o } from "./PopperRoot-DIwaw-Cj.js";
import { t as s } from "./trash-Bfvq2E0O.js";
import { $o as c, L as l, _ as u, c as d, d as f, es as p, f as m, g as h, h as g, l as _, m as v, p as y, u as b } from "./isolated-S2RZvPgx.js";
// packages/ui-vue/examples/overlays/alert-dialog.vue
var x = /* @__PURE__ */ o({
	__name: "alert-dialog",
	setup(o) {
		let x = () => c.error("Партия удалена");
		return (o, c) => (i(), n(a(d), null, {
			default: t(() => [e(a(u), { "as-child": "" }, {
				default: t(() => [e(a(l), { variant: "destructive" }, {
					default: t(() => [e(a(s), { "data-icon": "inline-start" }), c[0] ||= r("Удалить партию", -1)]),
					_: 1
				})]),
				_: 1
			}), e(a(f), null, {
				default: t(() => [e(a(v), null, {
					default: t(() => [
						e(a(g), { class: "mgc:bg-destructive-soft mgc:text-destructive" }, {
							default: t(() => [e(a(p))]),
							_: 1
						}),
						e(a(h), null, {
							default: t(() => [...c[1] ||= [r("Удалить партию П-2026-118?", -1)]]),
							_: 1
						}),
						e(a(m), null, {
							default: t(() => [...c[2] ||= [r("Партия и 42 связанные записи будут удалены. Действие нельзя отменить.", -1)]]),
							_: 1
						})
					]),
					_: 1
				}), e(a(y), null, {
					default: t(() => [e(a(b), null, {
						default: t(() => [...c[3] ||= [r("Отмена", -1)]]),
						_: 1
					}), e(a(_), {
						variant: "destructive",
						onClick: x
					}, {
						default: t(() => [...c[4] ||= [r("Удалить", -1)]]),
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
