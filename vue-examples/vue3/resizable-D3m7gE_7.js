import { $ as e, Ft as t, X as n, bt as r, en as i, q as a, tt as o } from "./PopperRoot-DIwaw-Cj.js";
import { ni as s, ri as c, ti as l } from "./isolated-CWv4uJsU.js";
// packages/ui-vue/examples/layout/resizable.vue?vue&type=script&setup=true&lang.ts
var u = { class: "mgc:h-64 mgc:w-full mgc:overflow-hidden mgc:rounded-lg mgc:border" }, d = /* @__PURE__ */ o({
	__name: "resizable",
	setup(o) {
		return (o, d) => (r(), n("div", u, [e(i(c), { orientation: "horizontal" }, {
			default: t(() => [
				e(i(s), {
					"default-size": 35,
					"min-size": 20
				}, {
					default: t(() => [...d[0] ||= [a("div", { class: "mgc:p-4 mgc:text-sm" }, "Список заявок", -1)]]),
					_: 1
				}),
				e(i(l), { "with-handle": "" }),
				e(i(s), {
					"default-size": 65,
					"min-size": 30
				}, {
					default: t(() => [...d[1] ||= [a("div", { class: "mgc:p-4 mgc:text-sm" }, "Карточка заявки", -1)]]),
					_: 1
				})
			]),
			_: 1
		})]));
	}
});
export { d as default };
