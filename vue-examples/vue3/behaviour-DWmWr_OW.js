import { $ as e, Ft as t, Q as n, X as r, bt as i, en as a, tt as o } from "./PopperRoot-DIwaw-Cj.js";
import { $o as s, Ai as c, An as l, L as u, b as d, cs as f } from "./isolated-CWv4uJsU.js";
var p = f({
	name: "save",
	size: 24,
	node: [
		["path", {
			d: "M15.2 3a2 2 0 0 1 1.4.6l3.8 3.8a2 2 0 0 1 .6 1.4V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z",
			key: "1c8476"
		}],
		["path", {
			d: "M17 21v-7a1 1 0 0 0-1-1H8a1 1 0 0 0-1 1v7",
			key: "1ydtos"
		}],
		["path", {
			d: "M7 3v4a1 1 0 0 0 1 1h7",
			key: "t51u73"
		}]
	]
}), m = { class: "mgc:flex mgc:flex-wrap mgc:items-center mgc:gap-2" }, h = /* @__PURE__ */ o({
	__name: "behaviour",
	setup(o) {
		let f = () => new Promise((e) => setTimeout(e, 900)), h = () => s.error("Линия остановлена");
		return (o, s) => (i(), r("div", m, [
			e(a(d), { action: f }, {
				default: t(() => [e(a(p), { "data-icon": "inline-start" }), s[0] ||= n("Сохранить", -1)]),
				_: 1
			}),
			e(a(l), { onConfirm: h }, {
				default: t(() => [...s[1] ||= [n("Остановить линию", -1)]]),
				_: 1
			}),
			e(a(u), {
				variant: "outline",
				disabled: ""
			}, {
				default: t(() => [e(a(c)), s[2] ||= n("Загрузка", -1)]),
				_: 1
			})
		]));
	}
});
export { h as default };
