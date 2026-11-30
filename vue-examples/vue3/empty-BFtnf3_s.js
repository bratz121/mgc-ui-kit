import { $ as e, Ft as t, J as n, Q as r, bt as i, en as a, tt as o } from "./PopperRoot-DIwaw-Cj.js";
import { L as s, _n as c, cs as l, gn as u, hn as d, mn as f, pn as p, vn as m } from "./isolated-S2RZvPgx.js";
var h = l({
	name: "inbox",
	size: 24,
	node: [["polyline", {
		points: "22 12 16 12 14 15 10 15 8 12 2 12",
		key: "o97t9d"
	}], ["path", {
		d: "M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z",
		key: "oot6mr"
	}]]
}), g = /* @__PURE__ */ o({
	__name: "empty",
	setup(o) {
		return (o, l) => (i(), n(a(p), { class: "mgc:w-full mgc:border" }, {
			default: t(() => [e(a(u), null, {
				default: t(() => [
					e(a(c), { variant: "icon" }, {
						default: t(() => [e(a(h))]),
						_: 1
					}),
					e(a(m), null, {
						default: t(() => [...l[0] ||= [r("Заявок нет", -1)]]),
						_: 1
					}),
					e(a(d), null, {
						default: t(() => [...l[1] ||= [r("Новые заявки появятся здесь.", -1)]]),
						_: 1
					})
				]),
				_: 1
			}), e(a(f), null, {
				default: t(() => [e(a(s), null, {
					default: t(() => [...l[2] ||= [r("Создать заявку", -1)]]),
					_: 1
				})]),
				_: 1
			})]),
			_: 1
		}));
	}
});
export { g as default };
