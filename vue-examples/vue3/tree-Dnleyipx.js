import { $ as e, Sn as t, X as n, bt as r, q as i, qt as a, tn as o, tt as s } from "./PopperRoot-C2lkHtXO.js";
import { Zn as c, va as l } from "./isolated-Bg_zYGkT.js";
// packages/ui-vue/examples/layout/tree.vue?vue&type=script&setup=true&lang.ts
var u = { class: "mgc:flex mgc:w-full mgc:max-w-md mgc:flex-col mgc:gap-3" }, d = { class: "mgc:text-sm mgc:text-muted-foreground" }, f = /* @__PURE__ */ s({
	__name: "tree",
	setup(s) {
		let f = [{
			id: "lipetsk",
			label: "Липецк",
			children: [
				{
					id: "assembly",
					label: "Участок сборки",
					meta: "3 заявки",
					children: [{
						id: "line-1",
						label: "Линия сборки №1",
						children: [{
							id: "pr-114",
							label: "Пресс ПР-114",
							meta: "2"
						}, {
							id: "gm-41",
							label: "Гайковёрт ГМ-41",
							meta: "1"
						}]
					}, {
						id: "line-2",
						label: "Линия сборки №2"
					}]
				},
				{
					id: "paint",
					label: "Окраска",
					children: [{
						id: "ko-03",
						label: "Камера КО-03"
					}]
				},
				{
					id: "archive",
					label: "Списанное оборудование",
					disabled: !0
				}
			]
		}], p = a("pr-114"), m = a("");
		return (a, s) => (r(), n("div", u, [
			e(o(c), {
				modelValue: m.value,
				"onUpdate:modelValue": s[0] ||= (e) => m.value = e,
				"aria-label": "Поиск оборудования",
				placeholder: "Поиск оборудования"
			}, null, 8, ["modelValue"]),
			e(o(l), {
				modelValue: p.value,
				"onUpdate:modelValue": s[1] ||= (e) => p.value = e,
				nodes: f,
				query: m.value,
				"default-expanded": [
					"lipetsk",
					"assembly",
					"line-1"
				],
				label: "Оборудование"
			}, null, 8, ["modelValue", "query"]),
			i("p", d, "Выбрано: " + t(p.value), 1)
		]));
	}
});
export { f as default };
