import { An as e, Dn as t, Fs as n, On as r, Tn as i, na as a } from "./dist-DUBfymC9.js";
import { t as o } from "./_plugin-vue2_normalizer-BsQCPe9D.js";
var s = (/* @__PURE__ */ o({
	__name: "tags",
	setup(o) {
		let s = n(["ПР-0042", "ПР-0107"]), c = n("");
		return {
			__sfc: !0,
			codes: s,
			error: c,
			upper: (e) => e.trim().toUpperCase(),
			onError: (e) => c.value = e ?? "",
			Field: i,
			FieldDescription: t,
			FieldError: r,
			FieldLabel: e,
			TagInput: a
		};
	}
}, function() {
	var e = this, t = e._self._c, n = e._self._setupProxy;
	return t(n.Field, {
		staticClass: "mgc:w-full mgc:max-w-xl",
		attrs: { "data-invalid": n.error ? !0 : void 0 }
	}, [
		t(n.FieldLabel, { attrs: { for: "ti-codes" } }, [e._v("Коды деталей")]),
		t(n.TagInput, {
			attrs: {
				id: "ti-codes",
				mono: "",
				transform: n.upper,
				"aria-invalid": n.error ? !0 : void 0
			},
			on: { error: n.onError },
			model: {
				value: n.codes,
				callback: function(e) {
					n.codes = e;
				},
				expression: "codes"
			}
		}),
		t(n.FieldDescription, [e._v("Enter, запятая или вставка списка из Excel")]),
		n.error ? t(n.FieldError, [e._v(e._s(n.error))]) : e._e()
	], 1);
}, [], !1, null, null, null, null)).exports;
export { s as default };
