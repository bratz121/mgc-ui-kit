import { $ as e, It as t, J as n, Q as r, Sn as i, bt as a, qt as o, tn as s, tt as c } from "./PopperRoot-C2lkHtXO.js";
import { En as l, Jn as u, Nn as d, Xn as f, Yn as p, kn as m, qn as h } from "./isolated-Bg_zYGkT.js";
// packages/ui-vue/examples/inputs/otp.vue
var g = /* @__PURE__ */ c({
	__name: "otp",
	setup(c) {
		let g = o(""), _ = o("");
		return (o, c) => (a(), n(s(d), { class: "mgc:max-w-xs" }, {
			default: t(() => [
				e(s(m), { for: "pin" }, {
					default: t(() => [...c[2] ||= [r("Код подтверждения", -1)]]),
					_: 1
				}),
				e(s(f), {
					id: "pin",
					modelValue: g.value,
					"onUpdate:modelValue": c[0] ||= (e) => g.value = e,
					maxlength: 6,
					pattern: "^\\d+$",
					onComplete: c[1] ||= (e) => _.value = e
				}, {
					default: t(() => [
						e(s(h), null, {
							default: t(() => [
								e(s(p), { index: 0 }),
								e(s(p), { index: 1 }),
								e(s(p), { index: 2 })
							]),
							_: 1
						}),
						e(s(u)),
						e(s(h), null, {
							default: t(() => [
								e(s(p), { index: 3 }),
								e(s(p), { index: 4 }),
								e(s(p), { index: 5 })
							]),
							_: 1
						})
					]),
					_: 1
				}, 8, ["modelValue"]),
				e(s(l), null, {
					default: t(() => [r(i(_.value ? `Введён код ${_.value}` : "Шесть цифр из сообщения, можно вставить целиком"), 1)]),
					_: 1
				})
			]),
			_: 1
		}));
	}
});
export { g as default };
