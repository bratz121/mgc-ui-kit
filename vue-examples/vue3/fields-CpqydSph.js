import { Jt as e, K as t, X as n, et as r, nn as i, nt as a, q as o, xt as s } from "./PopperRoot-B1MCp0uD.js";
import { Bn as c, Ur as l, Wr as u, Zr as d, oa as f, ur as p } from "./isolated-_j-c-Yq-.js";
// packages/ui-vue/examples/interface-lab/fields.vue?vue&type=script&setup=true&lang.ts
var m = { class: "mgc:grid mgc:w-full mgc:min-w-0 mgc:items-start mgc:gap-4 mgc:lg:grid-cols-2" }, h = { class: "mgc:grid mgc:min-w-0 mgc:gap-3" }, g = {
	id: "lab-limit",
	tabindex: "-1"
}, _ = { class: "mgc:grid mgc:min-w-0 mgc:gap-3" }, v = /* @__PURE__ */ a({
	__name: "fields",
	setup(a) {
		let v = e(null), y = e({
			min: 20,
			max: 15
		}), b = t(() => y.value.min !== null && y.value.max !== null && y.value.min > y.value.max ? [{
			fieldId: "lab-limit",
			message: "Минимум больше максимума."
		}] : []), x = e([{
			id: "1",
			key: "Участок",
			value: "Цех № 1"
		}]), S = e([]), C = e(""), w = [{
			handle: "master",
			label: "Мастер смены"
		}, {
			handle: "quality",
			label: "Контроль качества"
		}], T = 2;
		function E() {
			x.value = [...x.value, {
				id: String(T++),
				key: "",
				value: ""
			}];
		}
		return (e, t) => (s(), n("div", m, [o("div", h, [
			r(i(p), { issues: b.value }, null, 8, ["issues"]),
			o("div", g, [r(i(f), {
				modelValue: y.value,
				"onUpdate:modelValue": t[0] ||= (e) => y.value = e,
				label: "Допустимый диапазон",
				unit: "мс"
			}, null, 8, ["modelValue"])]),
			r(i(c), {
				modelValue: v.value,
				"onUpdate:modelValue": t[1] ||= (e) => v.value = e,
				label: "Длительность осмотра"
			}, null, 8, ["modelValue"]),
			r(i(u), {
				modelValue: S.value,
				"onUpdate:modelValue": t[2] ||= (e) => S.value = e
			}, null, 8, ["modelValue"])
		]), o("div", _, [r(i(d), {
			modelValue: C.value,
			"onUpdate:modelValue": t[3] ||= (e) => C.value = e,
			items: w,
			label: "Комментарий смене",
			placeholder: "Введите @ для упоминания"
		}, null, 8, ["modelValue"]), r(i(l), {
			modelValue: x.value,
			"onUpdate:modelValue": t[4] ||= (e) => x.value = e,
			onAdd: E
		}, null, 8, ["modelValue"])])]));
	}
});
export { v as default };
