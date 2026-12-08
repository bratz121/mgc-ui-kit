import { $ as e, Lt as t, V as n, X as r, Y as i, et as a, nn as o, nt as s, q as c, xt as l } from "./PopperRoot-B1MCp0uD.js";
import { Da as u, G as d, Jc as f, Qc as p, Ri as m, al as h, io as g } from "./isolated-B8xG9IF4.js";
// packages/ui-vue/examples/layout/titles.vue?vue&type=script&setup=true&lang.ts
var _ = { class: "mgc:flex mgc:w-full mgc:flex-col mgc:gap-6" }, v = /* @__PURE__ */ s({
	__name: "titles",
	setup(s) {
		let v = () => f("Возврат к списку заявок");
		return (s, f) => (l(), r(n, null, [i(" :level=\"3\" — только здесь, внутри примера; на странице приложения PageTitle один и остаётся h1 "), c("div", _, [
			a(o(m), {
				level: 3,
				title: "Мониторинг почты",
				description: "Площадка Липецк, обновлено в 10:42"
			}, {
				actions: t(() => [a(o(d), { variant: "outline" }, {
					default: t(() => [a(o(h), { "data-icon": "inline-start" }), f[0] ||= e("Выгрузить", -1)]),
					_: 1
				}), a(o(d), null, {
					default: t(() => [a(o(p), { "data-icon": "inline-start" }), f[1] ||= e("Создать", -1)]),
					_: 1
				})]),
				_: 1
			}),
			a(o(u), {
				title: "Выпуск по линиям",
				value: "1 284 шт",
				level: 3
			}, {
				default: t(() => [a(o(d), {
					variant: "ghost",
					size: "icon-sm"
				}, {
					default: t(() => [a(o(h)), f[2] ||= c("span", { class: "mgc:sr-only" }, "Выгрузить график", -1)]),
					_: 1
				})]),
				_: 1
			}),
			a(o(m), {
				level: 3,
				title: "Запрос ЗИ-2026-118",
				"show-back": "",
				onBack: v
			}, {
				status: t(() => [a(o(g), { status: "in_progress" })]),
				_: 1
			}),
			a(o(m), {
				level: 3,
				title: "Заголовок без плашки",
				variant: "plain"
			})
		])], 2112));
	}
});
export { v as default };
