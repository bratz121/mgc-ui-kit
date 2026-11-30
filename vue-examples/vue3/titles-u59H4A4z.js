import { $ as e, Ft as t, Q as n, V as r, X as i, Y as a, bt as o, en as s, q as c, tt as l } from "./PopperRoot-DIwaw-Cj.js";
import { $o as u, L as d, Mi as f, cs as p, jr as m, oi as h } from "./isolated-S2RZvPgx.js";
import { t as g } from "./plus-DEvHRzEe.js";
var _ = p({
	name: "download",
	size: 24,
	node: [
		["path", {
			d: "M12 15V3",
			key: "m9g1x1"
		}],
		["path", {
			d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4",
			key: "ih7n3h"
		}],
		["path", {
			d: "m7 10 5 5 5-5",
			key: "brsn70"
		}]
	]
}), v = { class: "mgc:flex mgc:w-full mgc:flex-col mgc:gap-6" }, y = /* @__PURE__ */ l({
	__name: "titles",
	setup(l) {
		let p = () => u("Возврат к списку заявок");
		return (l, u) => (o(), i(r, null, [a(" :level=\"3\" — только здесь, внутри примера; на странице приложения PageTitle один и остаётся h1 "), c("div", v, [
			e(s(m), {
				level: 3,
				title: "Мониторинг почты",
				description: "Площадка Липецк, обновлено в 10:42"
			}, {
				actions: t(() => [e(s(d), { variant: "outline" }, {
					default: t(() => [e(s(_), { "data-icon": "inline-start" }), u[0] ||= n("Выгрузить", -1)]),
					_: 1
				}), e(s(d), null, {
					default: t(() => [e(s(g), { "data-icon": "inline-start" }), u[1] ||= n("Создать", -1)]),
					_: 1
				})]),
				_: 1
			}),
			e(s(h), {
				title: "Выпуск по линиям",
				value: "1 284 шт",
				level: 3
			}, {
				default: t(() => [e(s(d), {
					variant: "ghost",
					size: "icon-sm"
				}, {
					default: t(() => [e(s(_)), u[2] ||= c("span", { class: "mgc:sr-only" }, "Выгрузить график", -1)]),
					_: 1
				})]),
				_: 1
			}),
			e(s(m), {
				level: 3,
				title: "Запрос ЗИ-2026-118",
				"show-back": "",
				onBack: p
			}, {
				status: t(() => [e(s(f), { status: "in_progress" })]),
				_: 1
			}),
			e(s(m), {
				level: 3,
				title: "Заголовок без плашки",
				variant: "plain"
			})
		])], 2112));
	}
});
export { y as default };
