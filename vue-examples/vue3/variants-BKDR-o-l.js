import { $ as e, Lt as t, X as n, et as r, nn as i, nt as a, q as o, xt as s } from "./PopperRoot-B1MCp0uD.js";
import { $c as c, G as l, Qc as u, Xc as d } from "./isolated-CwRmNRyr.js";
// packages/ui-vue/examples/buttons/variants.vue?vue&type=script&setup=true&lang.ts
var f = { class: "mgc:flex mgc:flex-col mgc:gap-4" }, p = { class: "mgc:flex mgc:flex-wrap mgc:items-center mgc:gap-2" }, m = { class: "mgc:flex mgc:flex-wrap mgc:items-center mgc:gap-2" }, h = /* @__PURE__ */ a({
	__name: "variants",
	setup(a) {
		return (a, h) => (s(), n("div", f, [o("div", p, [
			r(i(l), null, {
				default: t(() => [r(i(u), { "data-icon": "inline-start" }), h[0] ||= e("Создать заявку", -1)]),
				_: 1
			}),
			r(i(l), { variant: "outline" }, {
				default: t(() => [...h[1] ||= [e("Отмена", -1)]]),
				_: 1
			}),
			r(i(l), { variant: "secondary" }, {
				default: t(() => [...h[2] ||= [e("Черновик", -1)]]),
				_: 1
			}),
			r(i(l), { variant: "ghost" }, {
				default: t(() => [...h[3] ||= [e("Подробнее", -1)]]),
				_: 1
			}),
			r(i(l), { variant: "destructive" }, {
				default: t(() => [r(i(d), { "data-icon": "inline-start" }), h[4] ||= e("Удалить", -1)]),
				_: 1
			}),
			r(i(l), {
				as: "a",
				href: "#buttons",
				variant: "link"
			}, {
				default: t(() => [...h[5] ||= [e("Ссылка", -1)]]),
				_: 1
			}),
			r(i(l), { disabled: "" }, {
				default: t(() => [...h[6] ||= [e("Недоступно", -1)]]),
				_: 1
			})
		]), o("div", m, [
			r(i(l), { size: "xs" }, {
				default: t(() => [...h[7] ||= [e("Очень маленькая", -1)]]),
				_: 1
			}),
			r(i(l), { size: "sm" }, {
				default: t(() => [...h[8] ||= [e("Маленькая", -1)]]),
				_: 1
			}),
			r(i(l), null, {
				default: t(() => [...h[9] ||= [e("Обычная", -1)]]),
				_: 1
			}),
			r(i(l), { size: "lg" }, {
				default: t(() => [...h[10] ||= [e("Большая", -1)]]),
				_: 1
			}),
			r(i(l), {
				size: "icon",
				variant: "outline"
			}, {
				default: t(() => [r(i(c)), h[11] ||= o("span", { class: "mgc:sr-only" }, "Изменить", -1)]),
				_: 1
			})
		])]));
	}
});
export { h as default };
