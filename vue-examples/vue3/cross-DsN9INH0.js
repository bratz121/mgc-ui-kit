import { $ as e, It as t, Q as n, X as r, bt as i, q as a, qt as o, tn as s, tt as c } from "./PopperRoot-C2lkHtXO.js";
import { Dr as l, Or as u, T as d, ci as f, li as p } from "./isolated-Bg_zYGkT.js";
// packages/ui-vue/examples/navigation/cross.vue?vue&type=script&setup=true&lang.ts
var m = { class: "mgc:flex mgc:w-full mgc:flex-col mgc:gap-6" }, h = { class: "mgc:flex mgc:flex-wrap mgc:items-center mgc:justify-between mgc:gap-4" }, g = { class: "mgc:flex mgc:flex-wrap mgc:items-center mgc:gap-2" }, _ = /* @__PURE__ */ c({
	__name: "cross",
	setup(c) {
		let _ = o(2), v = [{
			module: "andon",
			title: "Простой линии 1 — 47 мин",
			meta: "28.11.2026"
		}, {
			module: "qrci",
			title: "QRCI-0193: течь гидравлики",
			meta: "Открыт"
		}];
		return (o, c) => (i(), r("div", m, [
			a("div", h, [e(s(d), null, {
				default: t(() => [...c[2] ||= [n("К заявкам", -1)]]),
				_: 1
			}), e(s(f), {
				index: _.value,
				total: 128,
				onPrev: c[0] ||= (e) => --_.value,
				onNext: c[1] ||= (e) => _.value += 1
			}, null, 8, ["index"])]),
			a("div", g, [
				e(s(l), {
					module: "andon",
					href: "#navigation"
				}, {
					default: t(() => [...c[3] ||= [n("Простой линии 1", -1)]]),
					_: 1
				}),
				e(s(l), {
					module: "docs",
					href: "#navigation"
				}, {
					default: t(() => [...c[4] ||= [n("Инструкция ТО", -1)]]),
					_: 1
				}),
				e(s(u), { current: "maintenance" })
			]),
			e(s(p), {
				items: v,
				class: "mgc:max-w-xl"
			})
		]));
	}
});
export { _ as default };
