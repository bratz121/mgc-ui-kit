import { $ as e, It as t, J as n, K as r, Q as i, Sn as a, St as o, V as s, X as c, Y as l, bt as u, qt as d, tn as f, tt as p } from "./PopperRoot-C2lkHtXO.js";
import { Ci as m, Dn as h, En as g, G as _, L as v, Nn as y, On as b, Si as x, U as S, V as C, W as w, Zn as T, _i as E, gi as D, ia as O, kn as k, vi as A, yi as j, z as M } from "./isolated-Bg_zYGkT.js";
// packages/ui-vue/examples/forms/request.vue
var N = /* @__PURE__ */ p({
	__name: "request",
	setup(p) {
		let N = [{
			value: "press",
			label: "Прессовый цех"
		}, {
			value: "weld",
			label: "Сварочный цех"
		}], P = d("Пресс П-400"), F = d("ПР42"), I = d("press"), L = d(""), R = r(() => /^[А-Я]{2}-\d{4}$/.test(F.value) ? "" : "Формат: две буквы, дефис и четыре цифры");
		return (r, d) => (u(), n(f(M), { class: "mgc:w-full mgc:max-w-xl" }, {
			default: t(() => [
				e(f(w), null, {
					default: t(() => [e(f(_), null, {
						default: t(() => [...d[4] ||= [i("Заявка на ремонт", -1)]]),
						_: 1
					})]),
					_: 1
				}),
				e(f(C), null, {
					default: t(() => [e(f(b), null, {
						default: t(() => [
							e(f(y), null, {
								default: t(() => [e(f(k), { for: "rq-name" }, {
									default: t(() => [...d[5] ||= [i("Оборудование", -1)]]),
									_: 1
								}), e(f(T), {
									id: "rq-name",
									modelValue: P.value,
									"onUpdate:modelValue": d[0] ||= (e) => P.value = e
								}, null, 8, ["modelValue"])]),
								_: 1
							}),
							e(f(y), { "data-invalid": R.value ? !0 : void 0 }, {
								default: t(() => [
									e(f(k), { for: "rq-serial" }, {
										default: t(() => [...d[6] ||= [i("Инвентарный номер", -1)]]),
										_: 1
									}),
									e(f(T), {
										id: "rq-serial",
										modelValue: F.value,
										"onUpdate:modelValue": d[1] ||= (e) => F.value = e,
										"aria-invalid": R.value ? !0 : void 0,
										"aria-describedby": "rq-serial-hint"
									}, null, 8, ["modelValue", "aria-invalid"]),
									e(f(g), { id: "rq-serial-hint" }, {
										default: t(() => [...d[7] ||= [i("Например, ПР-0042", -1)]]),
										_: 1
									}),
									R.value ? (u(), n(f(h), { key: 0 }, {
										default: t(() => [i(a(R.value), 1)]),
										_: 1
									})) : l("v-if", !0)
								]),
								_: 1
							}, 8, ["data-invalid"]),
							e(f(y), null, {
								default: t(() => [e(f(k), { id: "rq-workshop" }, {
									default: t(() => [...d[8] ||= [i("Цех", -1)]]),
									_: 1
								}), e(f(D), {
									modelValue: I.value,
									"onUpdate:modelValue": d[2] ||= (e) => I.value = e
								}, {
									default: t(() => [e(f(x), {
										class: "mgc:w-full",
										"aria-labelledby": "rq-workshop"
									}, {
										default: t(() => [e(f(m), { placeholder: "Выберите цех" })]),
										_: 1
									}), e(f(E), null, {
										default: t(() => [e(f(A), null, {
											default: t(() => [(u(), c(s, null, o(N, (n) => e(f(j), {
												key: n.value,
												value: n.value
											}, {
												default: t(() => [i(a(n.label), 1)]),
												_: 2
											}, 1032, ["value"])), 64))]),
											_: 1
										})]),
										_: 1
									})]),
									_: 1
								}, 8, ["modelValue"])]),
								_: 1
							}),
							e(f(y), null, {
								default: t(() => [e(f(k), { for: "rq-comment" }, {
									default: t(() => [...d[9] ||= [i("Комментарий", -1)]]),
									_: 1
								}), e(f(O), {
									id: "rq-comment",
									modelValue: L.value,
									"onUpdate:modelValue": d[3] ||= (e) => L.value = e,
									placeholder: "Что случилось"
								}, null, 8, ["modelValue"])]),
								_: 1
							})
						]),
						_: 1
					})]),
					_: 1
				}),
				e(f(S), { class: "mgc:justify-end mgc:gap-2" }, {
					default: t(() => [e(f(v), { variant: "outline" }, {
						default: t(() => [...d[10] ||= [i("Отмена", -1)]]),
						_: 1
					}), e(f(v), { disabled: !!R.value }, {
						default: t(() => [...d[11] ||= [i("Создать", -1)]]),
						_: 1
					}, 8, ["disabled"])]),
					_: 1
				})
			]),
			_: 1
		}));
	}
});
export { N as default };
