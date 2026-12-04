import { $ as e, Jt as t, X as n, et as r, nn as i, nt as a, q as o, xt as s } from "./PopperRoot-B1MCp0uD.js";
import { Ni as c } from "./isolated-_j-c-Yq-.js";
// packages/ui-vue/examples/selection/ok-nok.vue?vue&type=script&setup=true&lang.ts
var l = { class: "mgc:flex mgc:w-full mgc:max-w-xl mgc:flex-col mgc:gap-3 mgc:text-sm" }, u = { class: "mgc:flex mgc:items-center mgc:justify-between mgc:gap-4" }, d = { class: "mgc:flex mgc:items-center mgc:justify-between mgc:gap-4" }, f = /* @__PURE__ */ a({
	__name: "ok-nok",
	setup(a) {
		let f = t("ok"), p = t(null);
		return (t, a) => (s(), n("div", l, [o("div", u, [a[2] ||= e("Затяжка болтов М12 ", -1), r(i(c), {
			modelValue: f.value,
			"onUpdate:modelValue": a[0] ||= (e) => f.value = e,
			label: "Затяжка болтов М12"
		}, null, 8, ["modelValue"])]), o("div", d, [a[3] ||= e("Утечки масла ", -1), r(i(c), {
			modelValue: p.value,
			"onUpdate:modelValue": a[1] ||= (e) => p.value = e,
			label: "Утечки масла",
			"allow-na": ""
		}, null, 8, ["modelValue"])])]));
	}
});
export { f as default };
