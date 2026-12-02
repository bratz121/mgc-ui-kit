import { $ as e, It as t, Q as n, X as r, bt as i, q as a, tn as o, tt as s } from "./PopperRoot-C2lkHtXO.js";
import { L as c, _s as l, bs as u, ys as d } from "./isolated-Bg_zYGkT.js";
// packages/ui-vue/examples/buttons/variants.vue?vue&type=script&setup=true&lang.ts
var f = { class: "mgc:flex mgc:flex-col mgc:gap-4" }, p = { class: "mgc:flex mgc:flex-wrap mgc:items-center mgc:gap-2" }, m = { class: "mgc:flex mgc:flex-wrap mgc:items-center mgc:gap-2" }, h = /* @__PURE__ */ s({
	__name: "variants",
	setup(s) {
		return (s, h) => (i(), r("div", f, [a("div", p, [
			e(o(c), null, {
				default: t(() => [e(o(d), { "data-icon": "inline-start" }), h[0] ||= n("Создать заявку", -1)]),
				_: 1
			}),
			e(o(c), { variant: "outline" }, {
				default: t(() => [...h[1] ||= [n("Отмена", -1)]]),
				_: 1
			}),
			e(o(c), { variant: "secondary" }, {
				default: t(() => [...h[2] ||= [n("Черновик", -1)]]),
				_: 1
			}),
			e(o(c), { variant: "ghost" }, {
				default: t(() => [...h[3] ||= [n("Подробнее", -1)]]),
				_: 1
			}),
			e(o(c), { variant: "destructive" }, {
				default: t(() => [e(o(l), { "data-icon": "inline-start" }), h[4] ||= n("Удалить", -1)]),
				_: 1
			}),
			e(o(c), {
				as: "a",
				href: "#buttons",
				variant: "link"
			}, {
				default: t(() => [...h[5] ||= [n("Ссылка", -1)]]),
				_: 1
			}),
			e(o(c), { disabled: "" }, {
				default: t(() => [...h[6] ||= [n("Недоступно", -1)]]),
				_: 1
			})
		]), a("div", m, [
			e(o(c), { size: "xs" }, {
				default: t(() => [...h[7] ||= [n("Очень маленькая", -1)]]),
				_: 1
			}),
			e(o(c), { size: "sm" }, {
				default: t(() => [...h[8] ||= [n("Маленькая", -1)]]),
				_: 1
			}),
			e(o(c), null, {
				default: t(() => [...h[9] ||= [n("Обычная", -1)]]),
				_: 1
			}),
			e(o(c), { size: "lg" }, {
				default: t(() => [...h[10] ||= [n("Большая", -1)]]),
				_: 1
			}),
			e(o(c), {
				size: "icon",
				variant: "outline"
			}, {
				default: t(() => [e(o(u)), h[11] ||= a("span", { class: "mgc:sr-only" }, "Изменить", -1)]),
				_: 1
			})
		])]));
	}
});
export { h as default };
