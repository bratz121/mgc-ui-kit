import { $ as e, It as t, J as n, Q as r, bt as i, tn as a, tt as o } from "./PopperRoot-C2lkHtXO.js";
import { As as s, L as c, Sn as l, _n as u, bn as d, vn as f, xn as p, yn as m } from "./isolated-Bg_zYGkT.js";
var h = s({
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
		return (o, s) => (i(), n(a(u), { class: "mgc:w-full mgc:border" }, {
			default: t(() => [e(a(d), null, {
				default: t(() => [
					e(a(p), { variant: "icon" }, {
						default: t(() => [e(a(h))]),
						_: 1
					}),
					e(a(l), null, {
						default: t(() => [...s[0] ||= [r("Заявок нет", -1)]]),
						_: 1
					}),
					e(a(m), null, {
						default: t(() => [...s[1] ||= [r("Новые заявки появятся здесь.", -1)]]),
						_: 1
					})
				]),
				_: 1
			}), e(a(f), null, {
				default: t(() => [e(a(c), null, {
					default: t(() => [...s[2] ||= [r("Создать заявку", -1)]]),
					_: 1
				})]),
				_: 1
			})]),
			_: 1
		}));
	}
});
export { g as default };
