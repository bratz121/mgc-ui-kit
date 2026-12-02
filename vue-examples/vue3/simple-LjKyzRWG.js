import { $ as e, It as t, J as n, Q as r, Sn as i, St as a, V as o, X as s, bt as c, tn as l, tt as u } from "./PopperRoot-C2lkHtXO.js";
import { Gi as d, Ji as f, Ki as p, Qi as m, Xi as h, Yi as g, Zi as _, qi as v } from "./isolated-Bg_zYGkT.js";
// packages/ui-vue/examples/tables/simple.vue
var y = /* @__PURE__ */ u({
	__name: "simple",
	setup(u) {
		let y = [{
			line: "Линия 1",
			plan: 400,
			fact: 420
		}, {
			line: "Линия 2",
			plan: 380,
			fact: 365
		}];
		return (u, b) => (c(), n(l(m), { "data-density": "compact" }, {
			default: t(() => [
				e(l(p), null, {
					default: t(() => [...b[0] ||= [r("Выпуск за смену, шт", -1)]]),
					_: 1
				}),
				e(l(h), null, {
					default: t(() => [e(l(_), null, {
						default: t(() => [
							e(l(g), null, {
								default: t(() => [...b[1] ||= [r("Линия", -1)]]),
								_: 1
							}),
							e(l(g), { class: "mgc:text-right" }, {
								default: t(() => [...b[2] ||= [r("План", -1)]]),
								_: 1
							}),
							e(l(g), { class: "mgc:text-right" }, {
								default: t(() => [...b[3] ||= [r("Факт", -1)]]),
								_: 1
							})
						]),
						_: 1
					})]),
					_: 1
				}),
				e(l(d), null, {
					default: t(() => [(c(), s(o, null, a(y, (n) => e(l(_), { key: n.line }, {
						default: t(() => [
							e(l(v), null, {
								default: t(() => [r(i(n.line), 1)]),
								_: 2
							}, 1024),
							e(l(v), { class: "mgc:text-right mgc:tabular-nums" }, {
								default: t(() => [r(i(n.plan), 1)]),
								_: 2
							}, 1024),
							e(l(v), { class: "mgc:text-right mgc:tabular-nums" }, {
								default: t(() => [r(i(n.fact), 1)]),
								_: 2
							}, 1024)
						]),
						_: 2
					}, 1024)), 64))]),
					_: 1
				}),
				e(l(f), null, {
					default: t(() => [e(l(_), null, {
						default: t(() => [
							e(l(v), null, {
								default: t(() => [...b[4] ||= [r("Итого", -1)]]),
								_: 1
							}),
							e(l(v), { class: "mgc:text-right mgc:tabular-nums" }, {
								default: t(() => [...b[5] ||= [r("780", -1)]]),
								_: 1
							}),
							e(l(v), { class: "mgc:text-right mgc:tabular-nums" }, {
								default: t(() => [...b[6] ||= [r("785", -1)]]),
								_: 1
							})
						]),
						_: 1
					})]),
					_: 1
				})
			]),
			_: 1
		}));
	}
});
export { y as default };
