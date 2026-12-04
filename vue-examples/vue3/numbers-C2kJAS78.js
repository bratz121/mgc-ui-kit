import { $ as e, Cn as t, Jt as n, Lt as r, X as i, et as a, nn as o, nt as s, xt as c } from "./PopperRoot-B1MCp0uD.js";
import { Ai as l, Qn as u, or as d, tr as f, yo as p } from "./isolated-C-c7tuuM.js";
// packages/ui-vue/examples/inputs/numbers.vue?vue&type=script&setup=true&lang.ts
var m = { class: "mgc:grid mgc:w-full mgc:items-start mgc:gap-6 mgc:md:grid-cols-2" }, h = /* @__PURE__ */ s({
	__name: "numbers",
	setup(s) {
		let h = n(1284), g = n(6.5), _ = n(3), v = n("08:00");
		return (n, s) => (c(), i("div", m, [
			a(o(d), null, {
				default: r(() => [
					a(o(f), { for: "vue-qty" }, {
						default: r(() => [...s[4] ||= [e("Выпуск", -1)]]),
						_: 1
					}),
					a(o(l), {
						id: "vue-qty",
						modelValue: h.value,
						"onUpdate:modelValue": s[0] ||= (e) => h.value = e,
						min: 0,
						unit: "шт"
					}, null, 8, ["modelValue"]),
					a(o(u), null, {
						default: r(() => [e("Значение: " + t(h.value ?? "пусто"), 1)]),
						_: 1
					})
				]),
				_: 1
			}),
			a(o(d), null, {
				default: r(() => [
					a(o(f), { for: "vue-pressure" }, {
						default: r(() => [...s[5] ||= [e("Давление", -1)]]),
						_: 1
					}),
					a(o(l), {
						id: "vue-pressure",
						modelValue: g.value,
						"onUpdate:modelValue": s[1] ||= (e) => g.value = e,
						min: 0,
						max: 10,
						step: .1,
						precision: 1,
						unit: "бар"
					}, null, 8, ["modelValue"]),
					a(o(u), null, {
						default: r(() => [...s[6] ||= [e("От 0 до 10 бар, шаг 0,1", -1)]]),
						_: 1
					})
				]),
				_: 1
			}),
			a(o(d), null, {
				default: r(() => [a(o(f), { for: "vue-scrap" }, {
					default: r(() => [...s[7] ||= [e("Брак на терминале", -1)]]),
					_: 1
				}), a(o(l), {
					id: "vue-scrap",
					modelValue: _.value,
					"onUpdate:modelValue": s[2] ||= (e) => _.value = e,
					min: 0,
					size: "lg",
					unit: "шт"
				}, null, 8, ["modelValue"])]),
				_: 1
			}),
			a(o(d), null, {
				default: r(() => [
					a(o(f), { for: "vue-start" }, {
						default: r(() => [...s[8] ||= [e("Начало простоя", -1)]]),
						_: 1
					}),
					a(o(p), {
						id: "vue-start",
						modelValue: v.value,
						"onUpdate:modelValue": s[3] ||= (e) => v.value = e
					}, null, 8, ["modelValue"]),
					a(o(u), null, {
						default: r(() => [e("Время: " + t(v.value || "пусто"), 1)]),
						_: 1
					})
				]),
				_: 1
			})
		]));
	}
});
export { h as default };
