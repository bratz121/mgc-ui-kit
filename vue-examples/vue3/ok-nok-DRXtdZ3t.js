import { $ as e, Q as t, X as n, bt as r, q as i, qt as a, tn as o, tt as s } from "./PopperRoot-C2lkHtXO.js";
import { zr as c } from "./isolated-Bg_zYGkT.js";
// packages/ui-vue/examples/selection/ok-nok.vue?vue&type=script&setup=true&lang.ts
var l = { class: "mgc:flex mgc:w-full mgc:max-w-xl mgc:flex-col mgc:gap-3 mgc:text-sm" }, u = { class: "mgc:flex mgc:items-center mgc:justify-between mgc:gap-4" }, d = { class: "mgc:flex mgc:items-center mgc:justify-between mgc:gap-4" }, f = /* @__PURE__ */ s({
	__name: "ok-nok",
	setup(s) {
		let f = a("ok"), p = a(null);
		return (a, s) => (r(), n("div", l, [i("div", u, [s[2] ||= t("Затяжка болтов М12 ", -1), e(o(c), {
			modelValue: f.value,
			"onUpdate:modelValue": s[0] ||= (e) => f.value = e,
			label: "Затяжка болтов М12"
		}, null, 8, ["modelValue"])]), i("div", d, [s[3] ||= t("Утечки масла ", -1), e(o(c), {
			modelValue: p.value,
			"onUpdate:modelValue": s[1] ||= (e) => p.value = e,
			label: "Утечки масла",
			"allow-na": ""
		}, null, 8, ["modelValue"])])]));
	}
});
export { f as default };
