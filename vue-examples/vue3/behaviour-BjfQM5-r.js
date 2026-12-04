import { $ as e, Lt as t, X as n, et as r, nn as i, nt as a, xt as o } from "./PopperRoot-B1MCp0uD.js";
import { C as s, G as c, Xa as l, mr as u, rl as d, zc as f } from "./isolated-CnIcWZmI.js";
var p = d({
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
		let d = () => new Promise((e) => setTimeout(e, 900)), h = () => f.error("Линия остановлена");
		return (a, f) => (o(), n("div", m, [
			r(i(s), { action: d }, {
				default: t(() => [r(i(p), { "data-icon": "inline-start" }), f[0] ||= e("Сохранить", -1)]),
				_: 1
			}),
			r(i(u), { onConfirm: h }, {
				default: t(() => [...f[1] ||= [e("Остановить линию", -1)]]),
				_: 1
			}),
			r(i(c), {
				variant: "outline",
				disabled: ""
			}, {
				default: t(() => [r(i(l)), f[2] ||= e("Загрузка", -1)]),
				_: 1
			})
		]));
	}
});
export { h as default };
