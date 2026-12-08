import { $ as e, Cn as t, J as n, Jt as r, Lt as i, et as a, nn as o, nt as s, xt as c } from "./PopperRoot-B1MCp0uD.js";
import { Ar as l, Or as u, cr as d, er as f, jr as p, kr as m, rr as h } from "./isolated-B8xG9IF4.js";
// packages/ui-vue/examples/inputs/otp.vue
var g = /* @__PURE__ */ s({
	__name: "otp",
	setup(s) {
		let g = r(""), _ = r("");
		return (r, s) => (c(), n(o(d), { class: "mgc:max-w-xs" }, {
			default: i(() => [
				a(o(h), { for: "pin" }, {
					default: i(() => [...s[2] ||= [e("Код подтверждения", -1)]]),
					_: 1
				}),
				a(o(p), {
					id: "pin",
					modelValue: g.value,
					"onUpdate:modelValue": s[0] ||= (e) => g.value = e,
					maxlength: 6,
					pattern: "^\\d+$",
					onComplete: s[1] ||= (e) => _.value = e
				}, {
					default: i(() => [
						a(o(u), null, {
							default: i(() => [
								a(o(l), { index: 0 }),
								a(o(l), { index: 1 }),
								a(o(l), { index: 2 })
							]),
							_: 1
						}),
						a(o(m)),
						a(o(u), null, {
							default: i(() => [
								a(o(l), { index: 3 }),
								a(o(l), { index: 4 }),
								a(o(l), { index: 5 })
							]),
							_: 1
						})
					]),
					_: 1
				}, 8, ["modelValue"]),
				a(o(f), null, {
					default: i(() => [e(t(_.value ? `Введён код ${_.value}` : "Шесть цифр из сообщения, можно вставить целиком"), 1)]),
					_: 1
				})
			]),
			_: 1
		}));
	}
});
export { g as default };
