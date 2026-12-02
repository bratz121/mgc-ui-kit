import { $ as e, It as t, Q as n, X as r, bt as i, tn as a, tt as o } from "./PopperRoot-C2lkHtXO.js";
import { Ds as s, Es as c, gs as l, o as u, s as d, v as f } from "./isolated-Bg_zYGkT.js";
// packages/ui-vue/examples/statuses/alerts.vue?vue&type=script&setup=true&lang.ts
var p = { class: "mgc:grid mgc:w-full mgc:gap-3 mgc:md:grid-cols-2" }, m = /* @__PURE__ */ o({
	__name: "alerts",
	setup(o) {
		return (o, m) => (i(), r("div", p, [
			e(a(u), { variant: "success" }, {
				default: t(() => [
					e(a(s)),
					e(a(f), null, {
						default: t(() => [...m[0] ||= [n("План выполнен", -1)]]),
						_: 1
					}),
					e(a(d), null, {
						default: t(() => [...m[1] ||= [n("Смена 2 выпустила 1 284 детали.", -1)]]),
						_: 1
					})
				]),
				_: 1
			}),
			e(a(u), { variant: "info" }, {
				default: t(() => [
					e(a(c)),
					e(a(f), null, {
						default: t(() => [...m[2] ||= [n("Плановая остановка", -1)]]),
						_: 1
					}),
					e(a(d), null, {
						default: t(() => [...m[3] ||= [n("Линия 3 — 01.12.2026, 08:00–12:00.", -1)]]),
						_: 1
					})
				]),
				_: 1
			}),
			e(a(u), { variant: "warning" }, {
				default: t(() => [
					e(a(l)),
					e(a(f), null, {
						default: t(() => [...m[4] ||= [n("Срок ППР истекает", -1)]]),
						_: 1
					}),
					e(a(d), null, {
						default: t(() => [...m[5] ||= [n("Пресс П-400 — до 30.11.2026.", -1)]]),
						_: 1
					})
				]),
				_: 1
			}),
			e(a(u), { variant: "critical" }, {
				default: t(() => [
					e(a(l)),
					e(a(f), null, {
						default: t(() => [...m[6] ||= [n("Аварийная остановка", -1)]]),
						_: 1
					}),
					e(a(d), null, {
						default: t(() => [...m[7] ||= [n("Линия 1 стоит 14 минут.", -1)]]),
						_: 1
					})
				]),
				_: 1
			})
		]));
	}
});
export { m as default };
