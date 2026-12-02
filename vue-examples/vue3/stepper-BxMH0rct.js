import { $ as e, Sn as t, X as n, bt as r, q as i, qt as a, tn as o, tt as s } from "./PopperRoot-C2lkHtXO.js";
import { Ui as c } from "./isolated-Bg_zYGkT.js";
// packages/ui-vue/examples/timelines/stepper.vue?vue&type=script&setup=true&lang.ts
var l = { class: "mgc:flex mgc:w-full mgc:flex-col mgc:gap-4" }, u = { class: "mgc:text-sm mgc:text-muted-foreground" }, d = /* @__PURE__ */ s({
	__name: "stepper",
	setup(s) {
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
		], f = a(""), p = (e) => f.value = d.find((t) => t.id === e)?.title ?? "";
		return (a, s) => (r(), n("div", l, [e(o(c), {
			steps: d,
			value: "approve",
			label: "Этапы запроса",
			clickable: "",
			onStepClick: p
		}), i("p", u, "Открыт этап: " + t(f.value || "не выбран"), 1)]));
	}
});
export { d as default };
