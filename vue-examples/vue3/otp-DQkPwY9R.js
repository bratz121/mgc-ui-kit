import { $ as e, Cn as t, J as n, Jt as r, Lt as i, et as a, nn as o, nt as s, xt as c } from "./PopperRoot-B1MCp0uD.js";
import { Dr as l, Er as u, Or as d, Qn as f, kr as p, or as m, tr as h } from "./isolated-_j-c-Yq-.js";
// packages/ui-vue/examples/inputs/otp.vue
var g = /* @__PURE__ */ s({
	__name: "otp",
	setup(s) {
		let g = r(""), _ = r("");
		return (r, s) => (c(), n(o(m), { class: "mgc:max-w-xs" }, {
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
								a(o(d), { index: 0 }),
								a(o(d), { index: 1 }),
								a(o(d), { index: 2 })
							]),
							_: 1
						}),
						a(o(l)),
						a(o(u), null, {
							default: i(() => [
								a(o(d), { index: 3 }),
								a(o(d), { index: 4 }),
								a(o(d), { index: 5 })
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
