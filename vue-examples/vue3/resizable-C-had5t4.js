import { $ as e, It as t, X as n, bt as r, q as i, tn as a, tt as o } from "./PopperRoot-C2lkHtXO.js";
import { di as s, fi as c, ui as l } from "./isolated-Bg_zYGkT.js";
// packages/ui-vue/examples/layout/resizable.vue?vue&type=script&setup=true&lang.ts
var u = { class: "mgc:h-64 mgc:w-full mgc:overflow-hidden mgc:rounded-lg mgc:border" }, d = /* @__PURE__ */ o({
	__name: "resizable",
	setup(o) {
		return (o, d) => (r(), n("div", u, [e(a(c), { orientation: "horizontal" }, {
			default: t(() => [
				e(a(s), {
					"default-size": 35,
					"min-size": 20
				}, {
					default: t(() => [...d[0] ||= [i("div", { class: "mgc:p-4 mgc:text-sm" }, "Список заявок", -1)]]),
					_: 1
				}),
				e(a(l), { "with-handle": "" }),
				e(a(s), {
					"default-size": 65,
					"min-size": 30
				}, {
					default: t(() => [...d[1] ||= [i("div", { class: "mgc:p-4 mgc:text-sm" }, "Карточка заявки", -1)]]),
					_: 1
				})
			]),
			_: 1
		})]));
	}
});
export { d as default };
