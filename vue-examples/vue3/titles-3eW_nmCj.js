import { $ as e, Lt as t, V as n, X as r, Y as i, et as a, nn as o, nt as s, q as c, xt as l } from "./PopperRoot-B1MCp0uD.js";
import { $a as u, G as d, Pi as f, Sa as p, Uc as m, Xc as h, zc as g } from "./isolated-_j-c-Yq-.js";
// packages/ui-vue/examples/layout/titles.vue?vue&type=script&setup=true&lang.ts
var _ = { class: "mgc:flex mgc:w-full mgc:flex-col mgc:gap-6" }, v = /* @__PURE__ */ s({
	__name: "titles",
	setup(s) {
		let v = () => g("Возврат к списку заявок");
		return (s, g) => (l(), r(n, null, [i(" :level=\"3\" — только здесь, внутри примера; на странице приложения PageTitle один и остаётся h1 "), c("div", _, [
			a(o(f), {
				level: 3,
				title: "Мониторинг почты",
				description: "Площадка Липецк, обновлено в 10:42"
			}, {
				actions: t(() => [a(o(d), { variant: "outline" }, {
					default: t(() => [a(o(h), { "data-icon": "inline-start" }), g[0] ||= e("Выгрузить", -1)]),
					_: 1
				}), a(o(d), null, {
					default: t(() => [a(o(m), { "data-icon": "inline-start" }), g[1] ||= e("Создать", -1)]),
					_: 1
				})]),
				_: 1
			}),
			a(o(p), {
				title: "Выпуск по линиям",
				value: "1 284 шт",
				level: 3
			}, {
				default: t(() => [a(o(d), {
					variant: "ghost",
					size: "icon-sm"
				}, {
					default: t(() => [a(o(h)), g[2] ||= c("span", { class: "mgc:sr-only" }, "Выгрузить график", -1)]),
					_: 1
				})]),
				_: 1
			}),
			a(o(f), {
				level: 3,
				title: "Запрос ЗИ-2026-118",
				"show-back": "",
				onBack: v
			}, {
				status: t(() => [a(o(u), { status: "in_progress" })]),
				_: 1
			}),
			a(o(f), {
				level: 3,
				title: "Заголовок без плашки",
				variant: "plain"
			})
		])], 2112));
	}
});
export { v as default };
