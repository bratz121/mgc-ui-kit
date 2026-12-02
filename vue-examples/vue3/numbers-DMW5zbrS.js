import { $ as e, It as t, Q as n, Sn as r, X as i, bt as a, qt as o, tn as s, tt as c } from "./PopperRoot-C2lkHtXO.js";
import { En as l, Lr as u, Nn as d, kn as f, oa as p } from "./isolated-Bg_zYGkT.js";
// packages/ui-vue/examples/inputs/numbers.vue?vue&type=script&setup=true&lang.ts
var m = { class: "mgc:grid mgc:w-full mgc:items-start mgc:gap-6 mgc:md:grid-cols-2" }, h = /* @__PURE__ */ c({
	__name: "numbers",
	setup(c) {
		let h = o(1284), g = o(6.5), _ = o(3), v = o("08:00");
		return (o, c) => (a(), i("div", m, [
			e(s(d), null, {
				default: t(() => [
					e(s(f), { for: "vue-qty" }, {
						default: t(() => [...c[4] ||= [n("Выпуск", -1)]]),
						_: 1
					}),
					e(s(u), {
						id: "vue-qty",
						modelValue: h.value,
						"onUpdate:modelValue": c[0] ||= (e) => h.value = e,
						min: 0,
						unit: "шт"
					}, null, 8, ["modelValue"]),
					e(s(l), null, {
						default: t(() => [n("Значение: " + r(h.value ?? "пусто"), 1)]),
						_: 1
					})
				]),
				_: 1
			}),
			e(s(d), null, {
				default: t(() => [
					e(s(f), { for: "vue-pressure" }, {
						default: t(() => [...c[5] ||= [n("Давление", -1)]]),
						_: 1
					}),
					e(s(u), {
						id: "vue-pressure",
						modelValue: g.value,
						"onUpdate:modelValue": c[1] ||= (e) => g.value = e,
						min: 0,
						max: 10,
						step: .1,
						precision: 1,
						unit: "бар"
					}, null, 8, ["modelValue"]),
					e(s(l), null, {
						default: t(() => [...c[6] ||= [n("От 0 до 10 бар, шаг 0,1", -1)]]),
						_: 1
					})
				]),
				_: 1
			}),
			e(s(d), null, {
				default: t(() => [e(s(f), { for: "vue-scrap" }, {
					default: t(() => [...c[7] ||= [n("Брак на терминале", -1)]]),
					_: 1
				}), e(s(u), {
					id: "vue-scrap",
					modelValue: _.value,
					"onUpdate:modelValue": c[2] ||= (e) => _.value = e,
					min: 0,
					size: "lg",
					unit: "шт"
				}, null, 8, ["modelValue"])]),
				_: 1
			}),
			e(s(d), null, {
				default: t(() => [
					e(s(f), { for: "vue-start" }, {
						default: t(() => [...c[8] ||= [n("Начало простоя", -1)]]),
						_: 1
					}),
					e(s(p), {
						id: "vue-start",
						modelValue: v.value,
						"onUpdate:modelValue": c[3] ||= (e) => v.value = e
					}, null, 8, ["modelValue"]),
					e(s(l), null, {
						default: t(() => [n("Время: " + r(v.value || "пусто"), 1)]),
						_: 1
					})
				]),
				_: 1
			})
		]));
	}
});
export { h as default };
