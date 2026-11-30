import { $ as e, Ft as t, Q as n, X as r, bt as i, en as a, tt as o } from "./PopperRoot-DIwaw-Cj.js";
import { cs as s, es as c, o as l, os as u, s as d, v as f } from "./isolated-CWv4uJsU.js";
var p = s({
	name: "clock",
	size: 24,
	node: [["circle", {
		cx: "12",
		cy: "12",
		r: "10",
		key: "1mglay"
	}], ["path", {
		d: "M12 6v6l4 2",
		key: "mmk7yg"
	}]]
}), m = { class: "mgc:grid mgc:w-full mgc:gap-3 mgc:md:grid-cols-2" }, h = /* @__PURE__ */ o({
	__name: "alerts",
	setup(o) {
		return (o, s) => (i(), r("div", m, [
			e(a(l), { variant: "success" }, {
				default: t(() => [
					e(a(u)),
					e(a(f), null, {
						default: t(() => [...s[0] ||= [n("План выполнен", -1)]]),
						_: 1
					}),
					e(a(d), null, {
						default: t(() => [...s[1] ||= [n("Смена 2 выпустила 1 284 детали.", -1)]]),
						_: 1
					})
				]),
				_: 1
			}),
			e(a(l), { variant: "info" }, {
				default: t(() => [
					e(a(p)),
					e(a(f), null, {
						default: t(() => [...s[2] ||= [n("Плановая остановка", -1)]]),
						_: 1
					}),
					e(a(d), null, {
						default: t(() => [...s[3] ||= [n("Линия 3 — 01.12.2026, 08:00–12:00.", -1)]]),
						_: 1
					})
				]),
				_: 1
			}),
			e(a(l), { variant: "warning" }, {
				default: t(() => [
					e(a(c)),
					e(a(f), null, {
						default: t(() => [...s[4] ||= [n("Срок ППР истекает", -1)]]),
						_: 1
					}),
					e(a(d), null, {
						default: t(() => [...s[5] ||= [n("Пресс П-400 — до 30.11.2026.", -1)]]),
						_: 1
					})
				]),
				_: 1
			}),
			e(a(l), { variant: "critical" }, {
				default: t(() => [
					e(a(c)),
					e(a(f), null, {
						default: t(() => [...s[6] ||= [n("Аварийная остановка", -1)]]),
						_: 1
					}),
					e(a(d), null, {
						default: t(() => [...s[7] ||= [n("Линия 1 стоит 14 минут.", -1)]]),
						_: 1
					})
				]),
				_: 1
			})
		]));
	}
});
export { h as default };
