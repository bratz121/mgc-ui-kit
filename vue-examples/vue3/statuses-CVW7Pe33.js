import { $ as e, Ct as t, J as n, Lt as r, V as i, X as a, et as o, nn as s, nt as c, q as l, xt as u } from "./PopperRoot-B1MCp0uD.js";
import { $a as d, j as f, va as p } from "./isolated-_j-c-Yq-.js";
// packages/ui-vue/examples/statuses/statuses.vue?vue&type=script&setup=true&lang.ts
var m = { class: "mgc:flex mgc:flex-col mgc:gap-4" }, h = { class: "mgc:flex mgc:flex-wrap mgc:items-center mgc:gap-2" }, g = { class: "mgc:flex mgc:flex-wrap mgc:items-center mgc:gap-2" }, _ = /* @__PURE__ */ c({
	__name: "statuses",
	setup(c) {
		return (c, _) => (u(), a("div", m, [l("div", h, [(u(!0), a(i, null, t(s(p), (e) => (u(), n(s(d), {
			key: e.key,
			status: e.key
		}, null, 8, ["status"]))), 128))]), l("div", g, [
			o(s(f), null, {
				default: r(() => [..._[0] ||= [e("Основной", -1)]]),
				_: 1
			}),
			o(s(f), { variant: "secondary" }, {
				default: r(() => [..._[1] ||= [e("Вторичный", -1)]]),
				_: 1
			}),
			o(s(f), { variant: "outline" }, {
				default: r(() => [..._[2] ||= [e("Сварка", -1)]]),
				_: 1
			}),
			o(s(f), { variant: "success" }, {
				default: r(() => [..._[3] ||= [e("+2,4%", -1)]]),
				_: 1
			}),
			o(s(f), { variant: "warning" }, {
				default: r(() => [..._[4] ||= [e("Внимание", -1)]]),
				_: 1
			}),
			o(s(f), { variant: "destructive" }, {
				default: r(() => [..._[5] ||= [e("Авария", -1)]]),
				_: 1
			}),
			o(s(f), { variant: "module" }, {
				default: r(() => [..._[6] ||= [e("Модуль", -1)]]),
				_: 1
			})
		])]));
	}
});
export { _ as default };
