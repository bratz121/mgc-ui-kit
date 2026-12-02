import { $ as e, It as t, J as n, bt as r, q as i, qt as a, tn as o, tt as s } from "./PopperRoot-C2lkHtXO.js";
import { Bt as c, Ft as l, Hi as u, gn as d, zt as f } from "./isolated-Bg_zYGkT.js";
// packages/ui-vue/examples/layout/details.vue
var p = /* @__PURE__ */ s({
	__name: "details",
	setup(s) {
		let p = a("Иванов И. И."), m = a(""), h = (e) => e.trim() ? null : "Укажите исполнителя";
		async function g(e) {
			if (await new Promise((e) => setTimeout(e, 600)), e.includes("ошибка")) throw Error("сервер недоступен");
			p.value = e;
		}
		function _(e) {
			m.value = e;
		}
		return (a, s) => (r(), n(o(c), { columns: 3 }, {
			default: t(() => [
				e(o(f), { label: "Номер" }, {
					default: t(() => [s[0] ||= i("span", { class: "mgc:font-mono" }, "ЗН-2026-00481", -1), e(o(l), {
						text: "ЗН-2026-00481",
						label: "Копировать номер заявки"
					})]),
					_: 1
				}),
				e(o(f), { label: "Статус" }, {
					default: t(() => [e(o(u), { status: "in_progress" })]),
					_: 1
				}),
				e(o(f), {
					label: "Оборудование",
					value: "Пресс ПР-114"
				}),
				e(o(f), { label: "Исполнитель" }, {
					default: t(() => [e(o(d), {
						value: p.value,
						label: "Исполнитель",
						save: g,
						validate: h
					}, null, 8, ["value"])]),
					_: 1
				}),
				e(o(f), {
					label: "Простой, мин",
					value: 0
				}),
				e(o(f), { label: "Закрыта" }),
				e(o(f), {
					label: "Комментарий",
					wide: ""
				}, {
					default: t(() => [e(o(d), {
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
