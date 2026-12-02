import { Fs as e, zr as t } from "./dist-DUBfymC9.js";
import { t as n } from "./_plugin-vue2_normalizer-BsQCPe9D.js";
var r = (/* @__PURE__ */ n({
	__name: "numpad",
	setup(n) {
		let r = e("");
		return {
			__sfc: !0,
			pin: r,
			entered: e(!1),
			add: (e) => r.value = (r.value + e).slice(0, 4),
			Numpad: t
		};
	}
}, function() {
	var e = this, t = e._self._c, n = e._self._setupProxy;
	return t("div", { staticClass: "mgc:mx-auto mgc:flex mgc:w-full mgc:max-w-xs mgc:flex-col mgc:gap-4" }, [t("p", {
		staticClass: "mgc:text-center mgc:text-sm mgc:text-muted-foreground",
		attrs: { role: "status" }
	}, [e._v(" " + e._s(n.entered ? "Вход выполнен" : `Введено цифр: ${n.pin.length} из 4`) + " ")]), t(n.Numpad, {
		attrs: { "submit-label": "Войти" },
		on: {
			digit: n.add,
			backspace: function(e) {
				n.pin = n.pin.slice(0, -1);
			},
			submit: function(e) {
				n.entered = n.pin.length === 4;
			}
		}
	})], 1);
}, [], !1, null, null, null, null)).exports;
export { r as default };
