import { $ as e, Ft as t, Kt as n, Q as r, X as i, bt as a, en as o, q as s, tt as c } from "./PopperRoot-DIwaw-Cj.js";
import { $r as l, T as u, br as d, ei as f, yr as p } from "./isolated-S2RZvPgx.js";
// packages/ui-vue/examples/navigation/cross.vue?vue&type=script&setup=true&lang.ts
var m = { class: "mgc:flex mgc:w-full mgc:flex-col mgc:gap-6" }, h = { class: "mgc:flex mgc:flex-wrap mgc:items-center mgc:justify-between mgc:gap-4" }, g = { class: "mgc:flex mgc:flex-wrap mgc:items-center mgc:gap-2" }, _ = /* @__PURE__ */ c({
	__name: "cross",
	setup(c) {
		let _ = n(2), v = [{
			module: "andon",
			title: "Простой линии 1 — 47 мин",
			meta: "28.11.2026"
		}, {
			module: "qrci",
			title: "QRCI-0193: течь гидравлики",
			meta: "Открыт"
		}];
		return (n, c) => (a(), i("div", m, [
			s("div", h, [e(o(u), null, {
				default: t(() => [...c[2] ||= [r("К заявкам", -1)]]),
				_: 1
			}), e(o(l), {
				index: _.value,
				total: 128,
				onPrev: c[0] ||= (e) => --_.value,
				onNext: c[1] ||= (e) => _.value += 1
			}, null, 8, ["index"])]),
			s("div", g, [
				e(o(p), {
					module: "andon",
					href: "#navigation"
				}, {
					default: t(() => [...c[3] ||= [r("Простой линии 1", -1)]]),
					_: 1
				}),
				e(o(p), {
					module: "docs",
					href: "#navigation"
				}, {
					default: t(() => [...c[4] ||= [r("Инструкция ТО", -1)]]),
					_: 1
				}),
				e(o(d), { current: "maintenance" })
			]),
			e(o(f), {
				items: v,
				class: "mgc:max-w-xl"
			})
		]));
	}
});
export { _ as default };
