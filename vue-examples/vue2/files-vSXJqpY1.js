import { $n as e, ir as t, ur as n, vl as r } from "./dist-DqEHP8pP.js";
import { t as i } from "./_plugin-vue2_normalizer-BsQCPe9D.js";
var a = (/* @__PURE__ */ i({
	__name: "files",
	setup(i) {
		return {
			__sfc: !0,
			files: r([]),
			Field: e,
			FieldLabel: t,
			FileUpload: n
		};
	}
}, function() {
	var e = this, t = e._self._c, n = e._self._setupProxy;
	return t(n.Field, { staticClass: "mgc:max-w-xl" }, [t(n.FieldLabel, { attrs: { for: "vue-files" } }, [e._v("Фото дефекта")]), t(n.FileUpload, {
		attrs: {
			id: "vue-files",
			accept: "image/*,.pdf",
			multiple: "",
			"max-size": 0xa00000,
			"max-files": 3,
			hint: "Фото или PDF до 10 МБ, не больше 3"
		},
		model: {
			value: n.files,
			callback: function(e) {
				n.files = e;
			},
			expression: "files"
		}
	})], 1);
}, [], !1, null, null, null, null)).exports;
export { a as default };
