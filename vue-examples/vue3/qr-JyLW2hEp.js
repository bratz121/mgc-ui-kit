import { $ as e, Jt as t, Lt as n, X as r, et as i, nn as a, nt as o, q as s, xt as c } from "./PopperRoot-B1MCp0uD.js";
import { Ei as l, Mr as u, cr as d, oa as f, rr as p } from "./isolated-CwRmNRyr.js";
// packages/ui-vue/examples/states/qr.vue?vue&type=script&setup=true&lang.ts
var m = { class: "mgc:flex mgc:w-full mgc:flex-wrap mgc:items-start mgc:gap-6" }, h = { class: "mgc:flex mgc:min-w-64 mgc:flex-1 mgc:flex-col mgc:gap-3" }, g = /* @__PURE__ */ o({
	__name: "qr",
	setup(o) {
		let g = t("ПР-114 · Пресс гидравлический · Участок сборки"), _ = t("M");
		return (t, o) => (c(), r("div", m, [s("div", h, [i(a(d), null, {
			default: n(() => [i(a(p), { for: "vue-qr-value" }, {
				default: n(() => [...o[2] ||= [e("Что зашифровать", -1)]]),
				_: 1
			}), i(a(u), {
				id: "vue-qr-value",
				modelValue: g.value,
				"onUpdate:modelValue": o[0] ||= (e) => g.value = e
			}, null, 8, ["modelValue"])]),
			_: 1
		}), i(a(d), null, {
			default: n(() => [i(a(p), { for: "vue-qr-level" }, {
				default: n(() => [...o[3] ||= [e("Запас на повреждение этикетки", -1)]]),
				_: 1
			}), i(a(l), {
				id: "vue-qr-level",
				modelValue: _.value,
				"onUpdate:modelValue": o[1] ||= (e) => _.value = e,
				class: "mgc:w-full"
			}, {
				default: n(() => [...o[4] ||= [
					s("option", { value: "L" }, "L — 7%, самый компактный", -1),
					s("option", { value: "M" }, "M — 15%, по умолчанию", -1),
					s("option", { value: "Q" }, "Q — 25%", -1),
					s("option", { value: "H" }, "H — 30%, для цеха с грязью и маслом", -1)
				]]),
				_: 1
			}, 8, ["modelValue"])]),
			_: 1
		})]), i(a(f), {
			value: g.value,
			"error-level": _.value,
			caption: "ПР-114"
		}, null, 8, ["value", "error-level"])]));
	}
});
export { g as default };
