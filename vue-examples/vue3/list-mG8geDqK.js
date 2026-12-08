import { Cn as e, Jt as t, Lt as n, X as r, et as i, nn as a, nt as o, q as s, xt as c } from "./PopperRoot-B1MCp0uD.js";
import { fl as l, oo as u, ul as d, vi as f } from "./isolated-B8xG9IF4.js";
var p = l({
	name: "archive",
	size: 24,
	node: [
		["rect", {
			width: "20",
			height: "5",
			x: "2",
			y: "3",
			rx: "1",
			key: "1wp1u1"
		}],
		["path", {
			d: "M4 8v11a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8",
			key: "1s80jp"
		}],
		["path", {
			d: "M10 12h4",
			key: "a56b0p"
		}]
	]
}), m = { class: "mgc:mx-auto mgc:flex mgc:w-full mgc:max-w-sm mgc:flex-col mgc:gap-3" }, h = { class: "mgc:overflow-hidden mgc:rounded-2xl mgc:border" }, g = { class: "mgc:overflow-hidden mgc:rounded-2xl mgc:border" }, _ = {
	role: "status",
	class: "mgc:text-sm mgc:text-muted-foreground"
}, v = /* @__PURE__ */ o({
	__name: "list",
	setup(o) {
		let l = t(""), v = [{
			id: "archive",
			label: "В архив",
			icon: p,
			tone: "secondary"
		}, {
			id: "accept",
			label: "Принять",
			icon: d
		}];
		return (t, o) => (c(), r("div", m, [
			s("div", h, [
				i(a(f), {
					code: "П-04",
					title: "Пресс гидравлический",
					description: "Авария 18 мин · мастер в пути",
					label: "Авария",
					tone: "critical",
					value: "0 шт/ч",
					interactive: ""
				}),
				i(a(f), {
					code: "С-12",
					title: "Сварочный робот KR-12",
					description: "Заказ 4471 · 312 из 400",
					label: "Работает",
					tone: "success",
					value: "96 шт/ч",
					interactive: ""
				}),
				i(a(f), {
					code: "Л-02",
					title: "Линия окраски",
					description: "Ждёт материал · 7 мин",
					label: "Простой",
					tone: "warning",
					value: "0 шт/ч",
					interactive: ""
				})
			]),
			s("div", g, [i(a(u), {
				actions: v,
				onAction: o[0] ||= (e) => l.value = e === "accept" ? "Заявка принята" : "Заявка в архиве"
			}, {
				default: n(() => [i(a(f), {
					code: "К-01",
					title: "Конвейер сборки",
					description: "Сдвиньте влево",
					label: "Новая",
					tone: "info"
				})]),
				_: 1
			})]),
			s("p", _, e(l.value), 1)
		]));
	}
});
export { v as default };
