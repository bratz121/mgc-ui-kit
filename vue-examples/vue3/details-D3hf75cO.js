import { J as e, Jt as t, Lt as n, et as r, nn as i, nt as a, q as o, xt as s } from "./PopperRoot-B1MCp0uD.js";
import { $a as c, Vn as l, cn as u, en as d, ln as f } from "./isolated-CnIcWZmI.js";
// packages/ui-vue/examples/layout/details.vue
var p = /* @__PURE__ */ a({
	__name: "details",
	setup(a) {
		let p = t("Иванов И. И."), m = t(""), h = (e) => e.trim() ? null : "Укажите исполнителя";
		async function g(e) {
			if (await new Promise((e) => setTimeout(e, 600)), e.includes("ошибка")) throw Error("сервер недоступен");
			p.value = e;
		}
		function _(e) {
			m.value = e;
		}
		return (t, a) => (s(), e(i(f), { columns: 3 }, {
			default: n(() => [
				r(i(u), { label: "Номер" }, {
					default: n(() => [a[0] ||= o("span", { class: "mgc:font-mono" }, "ЗН-2026-00481", -1), r(i(d), {
						text: "ЗН-2026-00481",
						label: "Копировать номер заявки"
					})]),
					_: 1
				}),
				r(i(u), { label: "Статус" }, {
					default: n(() => [r(i(c), { status: "in_progress" })]),
					_: 1
				}),
				r(i(u), {
					label: "Оборудование",
					value: "Пресс ПР-114"
				}),
				r(i(u), { label: "Исполнитель" }, {
					default: n(() => [r(i(l), {
						value: p.value,
						label: "Исполнитель",
						save: g,
						validate: h
					}, null, 8, ["value"])]),
					_: 1
				}),
				r(i(u), {
					label: "Простой, мин",
					value: 0
				}),
				r(i(u), { label: "Закрыта" }),
				r(i(u), {
					label: "Комментарий",
					wide: ""
				}, {
					default: n(() => [r(i(l), {
						value: m.value,
						label: "Комментарий",
						multiline: "",
						"empty-text": "Добавить комментарий",
						save: _
					}, null, 8, ["value"])]),
					_: 1
				})
			]),
			_: 1
		}));
	}
});
export { p as default };
