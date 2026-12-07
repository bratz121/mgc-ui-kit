import { $ as e, Lt as t, X as n, et as r, nn as i, nt as a, xt as o } from "./PopperRoot-B1MCp0uD.js";
import { C as s, G as c, Jc as l, fl as u, gr as d, to as f } from "./isolated-CwRmNRyr.js";
var p = u({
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
}), m = { class: "mgc:flex mgc:flex-wrap mgc:items-center mgc:gap-2" }, h = /* @__PURE__ */ a({
	__name: "behaviour",
	setup(a) {
		let u = () => new Promise((e) => setTimeout(e, 900)), h = () => l.error("Линия остановлена");
		return (a, l) => (o(), n("div", m, [
			r(i(s), { action: u }, {
				default: t(() => [r(i(p), { "data-icon": "inline-start" }), l[0] ||= e("Сохранить", -1)]),
				_: 1
			}),
			r(i(d), { onConfirm: h }, {
				default: t(() => [...l[1] ||= [e("Остановить линию", -1)]]),
				_: 1
			}),
			r(i(c), {
				variant: "outline",
				disabled: ""
			}, {
				default: t(() => [r(i(f)), l[2] ||= e("Загрузка", -1)]),
				_: 1
			})
		]));
	}
});
export { h as default };
