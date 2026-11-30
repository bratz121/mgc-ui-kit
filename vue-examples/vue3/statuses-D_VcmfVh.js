import { $ as e, Ft as t, J as n, Q as r, St as i, V as a, X as o, bt as s, en as c, q as l, tt as u } from "./PopperRoot-DIwaw-Cj.js";
import { E as d, Mi as f, ii as p } from "./isolated-CWv4uJsU.js";
// packages/ui-vue/examples/statuses/statuses.vue?vue&type=script&setup=true&lang.ts
var m = { class: "mgc:flex mgc:flex-col mgc:gap-4" }, h = { class: "mgc:flex mgc:flex-wrap mgc:items-center mgc:gap-2" }, g = { class: "mgc:flex mgc:flex-wrap mgc:items-center mgc:gap-2" }, _ = /* @__PURE__ */ u({
	__name: "statuses",
	setup(u) {
		return (u, _) => (s(), o("div", m, [l("div", h, [(s(!0), o(a, null, i(c(p), (e) => (s(), n(c(f), {
			key: e.key,
			status: e.key
		}, null, 8, ["status"]))), 128))]), l("div", g, [
			e(c(d), null, {
				default: t(() => [..._[0] ||= [r("Основной", -1)]]),
				_: 1
			}),
			e(c(d), { variant: "secondary" }, {
				default: t(() => [..._[1] ||= [r("Вторичный", -1)]]),
				_: 1
			}),
			e(c(d), { variant: "outline" }, {
				default: t(() => [..._[2] ||= [r("Сварка", -1)]]),
				_: 1
			}),
			e(c(d), { variant: "success" }, {
				default: t(() => [..._[3] ||= [r("+2,4%", -1)]]),
				_: 1
			}),
			e(c(d), { variant: "warning" }, {
				default: t(() => [..._[4] ||= [r("Внимание", -1)]]),
				_: 1
			}),
			e(c(d), { variant: "destructive" }, {
				default: t(() => [..._[5] ||= [r("Авария", -1)]]),
				_: 1
			}),
			e(c(d), { variant: "module" }, {
				default: t(() => [..._[6] ||= [r("Модуль", -1)]]),
				_: 1
			})
		])]));
	}
});
export { _ as default };
