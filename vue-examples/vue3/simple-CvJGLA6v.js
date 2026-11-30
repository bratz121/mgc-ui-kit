import { $ as e, Ft as t, J as n, Q as r, St as i, V as a, X as o, bt as s, en as c, tt as l, xn as u } from "./PopperRoot-DIwaw-Cj.js";
import { Bi as d, Fi as f, Ii as p, Li as m, Pi as h, Ri as g, Vi as _, zi as v } from "./isolated-S2RZvPgx.js";
// packages/ui-vue/examples/tables/simple.vue
var y = /* @__PURE__ */ l({
	__name: "simple",
	setup(l) {
		let y = [{
			line: "Линия 1",
			plan: 400,
			fact: 420
		}, {
			line: "Линия 2",
			plan: 380,
			fact: 365
		}];
		return (l, b) => (s(), n(c(_), { "data-density": "compact" }, {
			default: t(() => [
				e(c(f), null, {
					default: t(() => [...b[0] ||= [r("Выпуск за смену, шт", -1)]]),
					_: 1
				}),
				e(c(v), null, {
					default: t(() => [e(c(d), null, {
						default: t(() => [
							e(c(g), null, {
								default: t(() => [...b[1] ||= [r("Линия", -1)]]),
								_: 1
							}),
							e(c(g), { class: "mgc:text-right" }, {
								default: t(() => [...b[2] ||= [r("План", -1)]]),
								_: 1
							}),
							e(c(g), { class: "mgc:text-right" }, {
								default: t(() => [...b[3] ||= [r("Факт", -1)]]),
								_: 1
							})
						]),
						_: 1
					})]),
					_: 1
				}),
				e(c(h), null, {
					default: t(() => [(s(), o(a, null, i(y, (n) => e(c(d), { key: n.line }, {
						default: t(() => [
							e(c(p), null, {
								default: t(() => [r(u(n.line), 1)]),
								_: 2
							}, 1024),
							e(c(p), { class: "mgc:text-right mgc:tabular-nums" }, {
								default: t(() => [r(u(n.plan), 1)]),
								_: 2
							}, 1024),
							e(c(p), { class: "mgc:text-right mgc:tabular-nums" }, {
								default: t(() => [r(u(n.fact), 1)]),
								_: 2
							}, 1024)
						]),
						_: 2
					}, 1024)), 64))]),
					_: 1
				}),
				e(c(m), null, {
					default: t(() => [e(c(d), null, {
						default: t(() => [
							e(c(p), null, {
								default: t(() => [...b[4] ||= [r("Итого", -1)]]),
								_: 1
							}),
							e(c(p), { class: "mgc:text-right mgc:tabular-nums" }, {
								default: t(() => [...b[5] ||= [r("780", -1)]]),
								_: 1
							}),
							e(c(p), { class: "mgc:text-right mgc:tabular-nums" }, {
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
