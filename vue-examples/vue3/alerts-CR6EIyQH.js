import { $ as e, Lt as t, X as n, et as r, nn as i, nt as a, xt as o } from "./PopperRoot-B1MCp0uD.js";
import { $c as s, Bc as c, Qc as l, c as u, l as d, x as f } from "./isolated-CnIcWZmI.js";
// packages/ui-vue/examples/statuses/alerts.vue?vue&type=script&setup=true&lang.ts
var p = { class: "mgc:grid mgc:w-full mgc:gap-3 mgc:md:grid-cols-2" }, m = /* @__PURE__ */ a({
	__name: "alerts",
	setup(a) {
		return (a, m) => (o(), n("div", p, [
			r(i(u), { variant: "success" }, {
				default: t(() => [
					r(i(s)),
					r(i(f), null, {
						default: t(() => [...m[0] ||= [e("План выполнен", -1)]]),
						_: 1
					}),
					r(i(d), null, {
						default: t(() => [...m[1] ||= [e("Смена 2 выпустила 1 284 детали.", -1)]]),
						_: 1
					})
				]),
				_: 1
			}),
			r(i(u), { variant: "info" }, {
				default: t(() => [
					r(i(l)),
					r(i(f), null, {
						default: t(() => [...m[2] ||= [e("Плановая остановка", -1)]]),
						_: 1
					}),
					r(i(d), null, {
						default: t(() => [...m[3] ||= [e("Линия 3 — 01.12.2026, 08:00–12:00.", -1)]]),
						_: 1
					})
				]),
				_: 1
			}),
			r(i(u), { variant: "warning" }, {
				default: t(() => [
					r(i(c)),
					r(i(f), null, {
						default: t(() => [...m[4] ||= [e("Срок ППР истекает", -1)]]),
						_: 1
					}),
					r(i(d), null, {
						default: t(() => [...m[5] ||= [e("Пресс П-400 — до 30.11.2026.", -1)]]),
						_: 1
					})
				]),
				_: 1
			}),
			r(i(u), { variant: "critical" }, {
				default: t(() => [
					r(i(c)),
					r(i(f), null, {
						default: t(() => [...m[6] ||= [e("Аварийная остановка", -1)]]),
						_: 1
					}),
					r(i(d), null, {
						default: t(() => [...m[7] ||= [e("Линия 1 стоит 14 минут.", -1)]]),
						_: 1
					})
				]),
				_: 1
			})
		]));
	}
});
export { m as default };
