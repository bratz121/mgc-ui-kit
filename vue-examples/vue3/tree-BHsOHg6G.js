import { Cn as e, Jt as t, X as n, et as r, nn as i, nt as a, q as o, xt as s } from "./PopperRoot-B1MCp0uD.js";
import { Ar as c, No as l } from "./isolated-CnIcWZmI.js";
// packages/ui-vue/examples/layout/tree.vue?vue&type=script&setup=true&lang.ts
var u = { class: "mgc:flex mgc:w-full mgc:max-w-md mgc:flex-col mgc:gap-3" }, d = { class: "mgc:text-sm mgc:text-muted-foreground" }, f = /* @__PURE__ */ a({
	__name: "tree",
	setup(a) {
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
		}], p = t("pr-114"), m = t("");
		return (t, a) => (s(), n("div", u, [
			r(i(c), {
				modelValue: m.value,
				"onUpdate:modelValue": a[0] ||= (e) => m.value = e,
				"aria-label": "Поиск оборудования",
				placeholder: "Поиск оборудования"
			}, null, 8, ["modelValue"]),
			r(i(l), {
				modelValue: p.value,
				"onUpdate:modelValue": a[1] ||= (e) => p.value = e,
				nodes: f,
				query: m.value,
				"default-expanded": [
					"lipetsk",
					"assembly",
					"line-1"
				],
				label: "Оборудование"
			}, null, 8, ["modelValue", "query"]),
			o("p", d, "Выбрано: " + e(p.value), 1)
		]));
	}
});
export { f as default };
