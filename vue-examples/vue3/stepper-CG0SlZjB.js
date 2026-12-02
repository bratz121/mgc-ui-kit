import { Cn as e, Jt as t, X as n, et as r, nn as i, nt as a, q as o, xt as s } from "./PopperRoot-B1MCp0uD.js";
import { eo as c } from "./isolated-CyEpcHjm.js";
// packages/ui-vue/examples/timelines/stepper.vue?vue&type=script&setup=true&lang.ts
var l = { class: "mgc:flex mgc:w-full mgc:flex-col mgc:gap-4" }, u = { class: "mgc:text-sm mgc:text-muted-foreground" }, d = /* @__PURE__ */ a({
	__name: "stepper",
	setup(a) {
		let d = [
			{
				id: "request",
				title: "Запрос",
				description: "Петрова А. С., 24.11"
			},
			{
				id: "estimate",
				title: "Оценка",
				description: "Нужно уточнить расчёт",
				status: "problem"
			},
			{
				id: "trial",
				title: "Пробная партия",
				description: "Не требуется",
				status: "skipped"
			},
			{
				id: "approve",
				title: "Согласование",
				description: "Срок 02.12"
			},
			{
				id: "launch",
				title: "Внедрение"
			}
		], f = t(""), p = (e) => f.value = d.find((t) => t.id === e)?.title ?? "";
		return (t, a) => (s(), n("div", l, [r(i(c), {
			steps: d,
			value: "approve",
			label: "Этапы запроса",
			clickable: "",
			onStepClick: p
		}), o("p", u, "Открыт этап: " + e(f.value || "не выбран"), 1)]));
	}
});
export { d as default };
