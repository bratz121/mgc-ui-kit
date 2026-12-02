import { $ as e, Jt as t, Lt as n, X as r, et as i, nn as a, nt as o, q as s, xt as c } from "./PopperRoot-B1MCp0uD.js";
import { A as l, ca as u, gi as d, la as f, yi as p } from "./isolated-CyEpcHjm.js";
// packages/ui-vue/examples/navigation/cross.vue?vue&type=script&setup=true&lang.ts
var m = { class: "mgc:flex mgc:w-full mgc:flex-col mgc:gap-6" }, h = { class: "mgc:flex mgc:flex-wrap mgc:items-center mgc:justify-between mgc:gap-4" }, g = { class: "mgc:flex mgc:flex-wrap mgc:items-center mgc:gap-2" }, _ = /* @__PURE__ */ o({
	__name: "cross",
	setup(o) {
		let _ = t(2), v = [{
			module: "andon",
			title: "Простой линии 1 — 47 мин",
			meta: "28.11.2026"
		}, {
			module: "qrci",
			title: "QRCI-0193: течь гидравлики",
			meta: "Открыт"
		}];
		return (t, o) => (c(), r("div", m, [
			s("div", h, [i(a(l), null, {
				default: n(() => [...o[2] ||= [e("К заявкам", -1)]]),
				_: 1
			}), i(a(u), {
				index: _.value,
				total: 128,
				onPrev: o[0] ||= (e) => --_.value,
				onNext: o[1] ||= (e) => _.value += 1
			}, null, 8, ["index"])]),
			s("div", g, [
				i(a(d), {
					module: "andon",
					href: "#navigation"
				}, {
					default: n(() => [...o[3] ||= [e("Простой линии 1", -1)]]),
					_: 1
				}),
				i(a(d), {
					module: "docs",
					href: "#navigation"
				}, {
					default: n(() => [...o[4] ||= [e("Инструкция ТО", -1)]]),
					_: 1
				}),
				i(a(p), { current: "maintenance" })
			]),
			i(a(f), {
				items: v,
				class: "mgc:max-w-xl"
			})
		]));
	}
});
export { _ as default };
