import { $n as e, Ar as t, Dr as n, Or as r, Zn as i, kr as a, nr as o, ul as s } from "./dist-CgV6gopk.js";
import { t as c } from "./_plugin-vue2_normalizer-BsQCPe9D.js";
var l = (/* @__PURE__ */ c({
	__name: "otp",
	setup(c) {
		return {
			__sfc: !0,
			code: s(""),
			done: s(""),
			Field: i,
			FieldDescription: e,
			FieldLabel: o,
			InputOTP: n,
			InputOTPGroup: r,
			InputOTPSeparator: a,
			InputOTPSlot: t
		};
	}
}, function() {
	var e = this, t = e._self._c, n = e._self._setupProxy;
	return t(n.Field, { staticClass: "mgc:max-w-xs" }, [
		t(n.FieldLabel, { attrs: { for: "pin" } }, [e._v("Код подтверждения")]),
		t(n.InputOTP, {
			attrs: {
				id: "pin",
				maxlength: 6,
				pattern: "^\\d+$"
			},
			on: { complete: function(e) {
				n.done = e;
			} },
			model: {
				value: n.code,
				callback: function(e) {
					n.code = e;
				},
				expression: "code"
			}
		}, [
			t(n.InputOTPGroup, [
				t(n.InputOTPSlot, { attrs: { index: 0 } }),
				t(n.InputOTPSlot, { attrs: { index: 1 } }),
				t(n.InputOTPSlot, { attrs: { index: 2 } })
			], 1),
			t(n.InputOTPSeparator),
			t(n.InputOTPGroup, [
				t(n.InputOTPSlot, { attrs: { index: 3 } }),
				t(n.InputOTPSlot, { attrs: { index: 4 } }),
				t(n.InputOTPSlot, { attrs: { index: 5 } })
			], 1)
		], 1),
		t(n.FieldDescription, [e._v(e._s(n.done ? `Введён код ${n.done}` : "Шесть цифр из сообщения, можно вставить целиком"))])
	], 1);
}, [], !1, null, null, null, null)).exports;
export { l as default };
