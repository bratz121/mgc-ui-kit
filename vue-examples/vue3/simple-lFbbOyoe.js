import { $ as e, Cn as t, Ct as n, J as r, Lt as i, V as a, X as o, et as s, nn as c, nt as l, xt as u } from "./PopperRoot-B1MCp0uD.js";
import { co as d, do as f, fo as p, ho as m, lo as h, mo as g, po as _, uo as v } from "./isolated-B8xG9IF4.js";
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
		return (l, b) => (u(), r(c(m), { "data-density": "compact" }, {
			default: i(() => [
				s(c(h), null, {
					default: i(() => [...b[0] ||= [e("Выпуск за смену, шт", -1)]]),
					_: 1
				}),
				s(c(_), null, {
					default: i(() => [s(c(g), null, {
						default: i(() => [
							s(c(p), null, {
								default: i(() => [...b[1] ||= [e("Линия", -1)]]),
								_: 1
							}),
							s(c(p), { class: "mgc:text-right" }, {
								default: i(() => [...b[2] ||= [e("План", -1)]]),
								_: 1
							}),
							s(c(p), { class: "mgc:text-right" }, {
								default: i(() => [...b[3] ||= [e("Факт", -1)]]),
								_: 1
							})
						]),
						_: 1
					})]),
					_: 1
				}),
				s(c(d), null, {
					default: i(() => [(u(), o(a, null, n(y, (n) => s(c(g), { key: n.line }, {
						default: i(() => [
							s(c(v), null, {
								default: i(() => [e(t(n.line), 1)]),
								_: 2
							}, 1024),
							s(c(v), { class: "mgc:text-right mgc:tabular-nums" }, {
								default: i(() => [e(t(n.plan), 1)]),
								_: 2
							}, 1024),
							s(c(v), { class: "mgc:text-right mgc:tabular-nums" }, {
								default: i(() => [e(t(n.fact), 1)]),
								_: 2
							}, 1024)
						]),
						_: 2
					}, 1024)), 64))]),
					_: 1
				}),
				s(c(f), null, {
					default: i(() => [s(c(g), null, {
						default: i(() => [
							s(c(v), null, {
								default: i(() => [...b[4] ||= [e("Итого", -1)]]),
								_: 1
							}),
							s(c(v), { class: "mgc:text-right mgc:tabular-nums" }, {
								default: i(() => [...b[5] ||= [e("780", -1)]]),
								_: 1
							}),
							s(c(v), { class: "mgc:text-right mgc:tabular-nums" }, {
								default: i(() => [...b[6] ||= [e("785", -1)]]),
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
