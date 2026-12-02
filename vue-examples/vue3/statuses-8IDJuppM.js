import { $ as e, It as t, J as n, Q as r, St as i, V as a, X as o, bt as s, q as c, tn as l, tt as u } from "./PopperRoot-C2lkHtXO.js";
import { E as d, Hi as f, pi as p } from "./isolated-Bg_zYGkT.js";
// packages/ui-vue/examples/statuses/statuses.vue?vue&type=script&setup=true&lang.ts
var m = { class: "mgc:flex mgc:flex-col mgc:gap-4" }, h = { class: "mgc:flex mgc:flex-wrap mgc:items-center mgc:gap-2" }, g = { class: "mgc:flex mgc:flex-wrap mgc:items-center mgc:gap-2" }, _ = /* @__PURE__ */ u({
	__name: "statuses",
	setup(u) {
		return (u, _) => (s(), o("div", m, [c("div", h, [(s(!0), o(a, null, i(l(p), (e) => (s(), n(l(f), {
			key: e.key,
			status: e.key
		}, null, 8, ["status"]))), 128))]), c("div", g, [
			e(l(d), null, {
				default: t(() => [..._[0] ||= [r("Основной", -1)]]),
				_: 1
			}),
			e(l(d), { variant: "secondary" }, {
				default: t(() => [..._[1] ||= [r("Вторичный", -1)]]),
				_: 1
			}),
			e(l(d), { variant: "outline" }, {
				default: t(() => [..._[2] ||= [r("Сварка", -1)]]),
				_: 1
			}),
			e(l(d), { variant: "success" }, {
				default: t(() => [..._[3] ||= [r("+2,4%", -1)]]),
				_: 1
			}),
			e(l(d), { variant: "warning" }, {
				default: t(() => [..._[4] ||= [r("Внимание", -1)]]),
				_: 1
			}),
			e(l(d), { variant: "destructive" }, {
				default: t(() => [..._[5] ||= [r("Авария", -1)]]),
				_: 1
			}),
			e(l(d), { variant: "module" }, {
				default: t(() => [..._[6] ||= [r("Модуль", -1)]]),
				_: 1
			})
		])]));
	}
});
export { _ as default };
