import { $ as e, Cn as t, Ct as n, J as r, Jt as i, K as a, Lt as o, V as s, X as c, Y as l, et as u, nn as d, nt as f, xt as p } from "./PopperRoot-B1MCp0uD.js";
import { $ as m, Aa as h, Fa as g, G as _, J as v, Mr as y, Oa as b, Pa as x, Q as S, So as C, X as w, cr as T, er as E, et as D, ja as O, ka as k, nr as A, rr as j, tr as M } from "./isolated-CwRmNRyr.js";
// packages/ui-vue/examples/forms/request.vue
var N = /* @__PURE__ */ f({
	__name: "request",
	setup(f) {
		let N = [{
			value: "press",
			label: "Прессовый цех"
		}, {
			value: "weld",
			label: "Сварочный цех"
		}], P = i("Пресс П-400"), F = i("ПР42"), I = i("press"), L = i(""), R = a(() => /^[А-Я]{2}-\d{4}$/.test(F.value) ? "" : "Формат: две буквы, дефис и четыре цифры");
		return (i, a) => (p(), r(d(v), { class: "mgc:w-full mgc:max-w-xl" }, {
			default: o(() => [
				u(d(m), null, {
					default: o(() => [u(d(D), null, {
						default: o(() => [...a[4] ||= [e("Заявка на ремонт", -1)]]),
						_: 1
					})]),
					_: 1
				}),
				u(d(w), null, {
					default: o(() => [u(d(A), null, {
						default: o(() => [
							u(d(T), null, {
								default: o(() => [u(d(j), { for: "rq-name" }, {
									default: o(() => [...a[5] ||= [e("Оборудование", -1)]]),
									_: 1
								}), u(d(y), {
									id: "rq-name",
									modelValue: P.value,
									"onUpdate:modelValue": a[0] ||= (e) => P.value = e
								}, null, 8, ["modelValue"])]),
								_: 1
							}),
							u(d(T), { "data-invalid": R.value ? !0 : void 0 }, {
								default: o(() => [
									u(d(j), { for: "rq-serial" }, {
										default: o(() => [...a[6] ||= [e("Инвентарный номер", -1)]]),
										_: 1
									}),
									u(d(y), {
										id: "rq-serial",
										modelValue: F.value,
										"onUpdate:modelValue": a[1] ||= (e) => F.value = e,
										"aria-invalid": R.value ? !0 : void 0,
										"aria-describedby": "rq-serial-hint"
									}, null, 8, ["modelValue", "aria-invalid"]),
									u(d(E), { id: "rq-serial-hint" }, {
										default: o(() => [...a[7] ||= [e("Например, ПР-0042", -1)]]),
										_: 1
									}),
									R.value ? (p(), r(d(M), { key: 0 }, {
										default: o(() => [e(t(R.value), 1)]),
										_: 1
									})) : l("v-if", !0)
								]),
								_: 1
							}, 8, ["data-invalid"]),
							u(d(T), null, {
								default: o(() => [u(d(j), { id: "rq-workshop" }, {
									default: o(() => [...a[8] ||= [e("Цех", -1)]]),
									_: 1
								}), u(d(b), {
									modelValue: I.value,
									"onUpdate:modelValue": a[2] ||= (e) => I.value = e
								}, {
									default: o(() => [u(d(x), {
										class: "mgc:w-full",
										"aria-labelledby": "rq-workshop"
									}, {
										default: o(() => [u(d(g), { placeholder: "Выберите цех" })]),
										_: 1
									}), u(d(k), null, {
										default: o(() => [u(d(h), null, {
											default: o(() => [(p(), c(s, null, n(N, (n) => u(d(O), {
												key: n.value,
												value: n.value
											}, {
												default: o(() => [e(t(n.label), 1)]),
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
							u(d(T), null, {
								default: o(() => [u(d(j), { for: "rq-comment" }, {
									default: o(() => [...a[9] ||= [e("Комментарий", -1)]]),
									_: 1
								}), u(d(C), {
									id: "rq-comment",
									modelValue: L.value,
									"onUpdate:modelValue": a[3] ||= (e) => L.value = e,
									placeholder: "Что случилось"
								}, null, 8, ["modelValue"])]),
								_: 1
							})
						]),
						_: 1
					})]),
					_: 1
				}),
				u(d(S), { class: "mgc:justify-end mgc:gap-2" }, {
					default: o(() => [u(d(_), { variant: "outline" }, {
						default: o(() => [...a[10] ||= [e("Отмена", -1)]]),
						_: 1
					}), u(d(_), { disabled: !!R.value }, {
						default: o(() => [...a[11] ||= [e("Создать", -1)]]),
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
