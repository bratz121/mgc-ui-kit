import { $ as e, Ft as t, J as n, Kt as r, Q as i, bt as a, en as o, tt as s, xn as c } from "./PopperRoot-DIwaw-Cj.js";
import { Bn as l, Hn as u, Sn as d, Tn as f, Un as p, Vn as m, kn as h } from "./isolated-CWv4uJsU.js";
// packages/ui-vue/examples/inputs/otp.vue
var g = /* @__PURE__ */ s({
	__name: "otp",
	setup(s) {
		let g = r(""), _ = r("");
		return (r, s) => (a(), n(o(h), { class: "mgc:max-w-xs" }, {
			default: t(() => [
				e(o(f), { for: "pin" }, {
					default: t(() => [...s[2] ||= [i("Код подтверждения", -1)]]),
					_: 1
				}),
				e(o(p), {
					id: "pin",
					modelValue: g.value,
					"onUpdate:modelValue": s[0] ||= (e) => g.value = e,
					maxlength: 6,
					pattern: "^\\d+$",
					onComplete: s[1] ||= (e) => _.value = e
				}, {
					default: t(() => [
						e(o(l), null, {
							default: t(() => [
								e(o(u), { index: 0 }),
								e(o(u), { index: 1 }),
								e(o(u), { index: 2 })
							]),
							_: 1
						}),
						e(o(m)),
						e(o(l), null, {
							default: t(() => [
								e(o(u), { index: 3 }),
								e(o(u), { index: 4 }),
								e(o(u), { index: 5 })
							]),
							_: 1
						})
					]),
					_: 1
				}, 8, ["modelValue"]),
				e(o(d), null, {
					default: t(() => [i(c(_.value ? `Введён код ${_.value}` : "Шесть цифр из сообщения, можно вставить целиком"), 1)]),
					_: 1
				})
			]),
			_: 1
		}));
	}
});
export { g as default };
