import { $ as e, Ft as t, J as n, K as r, Kt as i, Q as a, St as o, V as s, X as c, Y as l, bt as u, en as d, tt as f, xn as p } from "./PopperRoot-DIwaw-Cj.js";
import { Cn as m, G as h, L as g, Sn as _, Tn as v, U as y, V as b, W as x, Wn as S, ci as C, kn as w, li as T, mi as E, pi as D, qi as O, si as k, ui as A, wn as j, z as M } from "./isolated-CWv4uJsU.js";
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
		}], P = i("Пресс П-400"), F = i("ПР42"), I = i("press"), L = i(""), R = r(() => /^[А-Я]{2}-\d{4}$/.test(F.value) ? "" : "Формат: две буквы, дефис и четыре цифры");
		return (r, i) => (u(), n(d(M), { class: "mgc:w-full mgc:max-w-xl" }, {
			default: t(() => [
				e(d(x), null, {
					default: t(() => [e(d(h), null, {
						default: t(() => [...i[4] ||= [a("Заявка на ремонт", -1)]]),
						_: 1
					})]),
					_: 1
				}),
				e(d(b), null, {
					default: t(() => [e(d(j), null, {
						default: t(() => [
							e(d(w), null, {
								default: t(() => [e(d(v), { for: "rq-name" }, {
									default: t(() => [...i[5] ||= [a("Оборудование", -1)]]),
									_: 1
								}), e(d(S), {
									id: "rq-name",
									modelValue: P.value,
									"onUpdate:modelValue": i[0] ||= (e) => P.value = e
								}, null, 8, ["modelValue"])]),
								_: 1
							}),
							e(d(w), { "data-invalid": R.value ? !0 : void 0 }, {
								default: t(() => [
									e(d(v), { for: "rq-serial" }, {
										default: t(() => [...i[6] ||= [a("Инвентарный номер", -1)]]),
										_: 1
									}),
									e(d(S), {
										id: "rq-serial",
										modelValue: F.value,
										"onUpdate:modelValue": i[1] ||= (e) => F.value = e,
										"aria-invalid": R.value ? !0 : void 0,
										"aria-describedby": "rq-serial-hint"
									}, null, 8, ["modelValue", "aria-invalid"]),
									e(d(_), { id: "rq-serial-hint" }, {
										default: t(() => [...i[7] ||= [a("Например, ПР-0042", -1)]]),
										_: 1
									}),
									R.value ? (u(), n(d(m), { key: 0 }, {
										default: t(() => [a(p(R.value), 1)]),
										_: 1
									})) : l("v-if", !0)
								]),
								_: 1
							}, 8, ["data-invalid"]),
							e(d(w), null, {
								default: t(() => [e(d(v), { id: "rq-workshop" }, {
									default: t(() => [...i[8] ||= [a("Цех", -1)]]),
									_: 1
								}), e(d(k), {
									modelValue: I.value,
									"onUpdate:modelValue": i[2] ||= (e) => I.value = e
								}, {
									default: t(() => [e(d(D), {
										class: "mgc:w-full",
										"aria-labelledby": "rq-workshop"
									}, {
										default: t(() => [e(d(E), { placeholder: "Выберите цех" })]),
										_: 1
									}), e(d(C), null, {
										default: t(() => [e(d(T), null, {
											default: t(() => [(u(), c(s, null, o(N, (n) => e(d(A), {
												key: n.value,
												value: n.value
											}, {
												default: t(() => [a(p(n.label), 1)]),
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
							e(d(w), null, {
								default: t(() => [e(d(v), { for: "rq-comment" }, {
									default: t(() => [...i[9] ||= [a("Комментарий", -1)]]),
									_: 1
								}), e(d(O), {
									id: "rq-comment",
									modelValue: L.value,
									"onUpdate:modelValue": i[3] ||= (e) => L.value = e,
									placeholder: "Что случилось"
								}, null, 8, ["modelValue"])]),
								_: 1
							})
						]),
						_: 1
					})]),
					_: 1
				}),
				e(d(y), { class: "mgc:justify-end mgc:gap-2" }, {
					default: t(() => [e(d(g), { variant: "outline" }, {
						default: t(() => [...i[10] ||= [a("Отмена", -1)]]),
						_: 1
					}), e(d(g), { disabled: !!R.value }, {
						default: t(() => [...i[11] ||= [a("Создать", -1)]]),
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
