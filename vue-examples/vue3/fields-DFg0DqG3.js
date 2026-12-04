import { Jt as e, X as t, et as n, nn as r, nt as i, q as a, xt as o } from "./PopperRoot-B1MCp0uD.js";
import { Ui as s, ht as c, sa as l, st as u } from "./isolated-B96tTngu.js";
// packages/ui-vue/examples/workflow-records/fields.vue?vue&type=script&setup=true&lang.ts
var d = { class: "mgc:grid mgc:w-full mgc:min-w-0 mgc:items-start mgc:gap-4 mgc:lg:grid-cols-2" }, f = { class: "mgc:grid mgc:min-w-0 mgc:gap-3" }, p = { class: "mgc:grid mgc:min-w-0 mgc:gap-3" }, m = /* @__PURE__ */ i({
	__name: "fields",
	setup(i) {
		let m = e(""), h = e(""), g = e("normal"), _ = e(0), v = [{
			id: "normal",
			label: "Плановый",
			description: "Внести в план смены"
		}, {
			id: "urgent",
			label: "Срочный",
			description: "Нужна быстрая проверка"
		}];
		return (e, i) => (o(), t("div", d, [a("div", f, [n(r(s), {
			modelValue: m.value,
			"onUpdate:modelValue": i[0] ||= (e) => m.value = e,
			label: "Пароль для демо",
			autocomplete: "new-password"
		}, null, 8, ["modelValue"]), n(r(u), {
			modelValue: h.value,
			"onUpdate:modelValue": i[1] ||= (e) => h.value = e,
			label: "Комментарий",
			"max-length": 70
		}, null, 8, ["modelValue"])]), a("div", p, [n(r(c), {
			modelValue: g.value,
			"onUpdate:modelValue": i[2] ||= (e) => g.value = e,
			options: v,
			label: "Приоритет заявки"
		}, null, 8, ["modelValue"]), n(r(l), {
			modelValue: _.value,
			"onUpdate:modelValue": i[3] ||= (e) => _.value = e,
			label: "Оценка осмотра"
		}, null, 8, ["modelValue"])])]));
	}
});
export { m as default };
