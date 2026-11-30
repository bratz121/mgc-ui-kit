import { $ as e, Ft as t, Q as n, X as r, bt as i, en as a, q as o, tt as s } from "./PopperRoot-DIwaw-Cj.js";
import { t as c } from "./pencil-CndVwOgP.js";
import { t as l } from "./plus-BtlY5zxk.js";
import { t as u } from "./trash-BMA6GS2-.js";
import { L as d } from "./isolated-CWv4uJsU.js";
// packages/ui-vue/examples/buttons/variants.vue?vue&type=script&setup=true&lang.ts
var f = { class: "mgc:flex mgc:flex-col mgc:gap-4" }, p = { class: "mgc:flex mgc:flex-wrap mgc:items-center mgc:gap-2" }, m = { class: "mgc:flex mgc:flex-wrap mgc:items-center mgc:gap-2" }, h = /* @__PURE__ */ s({
	__name: "variants",
	setup(s) {
		return (s, h) => (i(), r("div", f, [o("div", p, [
			e(a(d), null, {
				default: t(() => [e(a(l), { "data-icon": "inline-start" }), h[0] ||= n("Создать заявку", -1)]),
				_: 1
			}),
			e(a(d), { variant: "outline" }, {
				default: t(() => [...h[1] ||= [n("Отмена", -1)]]),
				_: 1
			}),
			e(a(d), { variant: "secondary" }, {
				default: t(() => [...h[2] ||= [n("Черновик", -1)]]),
				_: 1
			}),
			e(a(d), { variant: "ghost" }, {
				default: t(() => [...h[3] ||= [n("Подробнее", -1)]]),
				_: 1
			}),
			e(a(d), { variant: "destructive" }, {
				default: t(() => [e(a(u), { "data-icon": "inline-start" }), h[4] ||= n("Удалить", -1)]),
				_: 1
			}),
			e(a(d), {
				as: "a",
				href: "#buttons",
				variant: "link"
			}, {
				default: t(() => [...h[5] ||= [n("Ссылка", -1)]]),
				_: 1
			}),
			e(a(d), { disabled: "" }, {
				default: t(() => [...h[6] ||= [n("Недоступно", -1)]]),
				_: 1
			})
		]), o("div", m, [
			e(a(d), { size: "xs" }, {
				default: t(() => [...h[7] ||= [n("Очень маленькая", -1)]]),
				_: 1
			}),
			e(a(d), { size: "sm" }, {
				default: t(() => [...h[8] ||= [n("Маленькая", -1)]]),
				_: 1
			}),
			e(a(d), null, {
				default: t(() => [...h[9] ||= [n("Обычная", -1)]]),
				_: 1
			}),
			e(a(d), { size: "lg" }, {
				default: t(() => [...h[10] ||= [n("Большая", -1)]]),
				_: 1
			}),
			e(a(d), {
				size: "icon",
				variant: "outline"
			}, {
				default: t(() => [e(a(c)), h[11] ||= o("span", { class: "mgc:sr-only" }, "Изменить", -1)]),
				_: 1
			})
		])]));
	}
});
export { h as default };
