import { $ as e, Kt as t, Q as n, X as r, bt as i, en as a, q as o, tt as s } from "./PopperRoot-DIwaw-Cj.js";
import { Ar as c } from "./isolated-S2RZvPgx.js";
// packages/ui-vue/examples/selection/ok-nok.vue?vue&type=script&setup=true&lang.ts
var l = { class: "mgc:flex mgc:w-full mgc:max-w-xl mgc:flex-col mgc:gap-3 mgc:text-sm" }, u = { class: "mgc:flex mgc:items-center mgc:justify-between mgc:gap-4" }, d = { class: "mgc:flex mgc:items-center mgc:justify-between mgc:gap-4" }, f = /* @__PURE__ */ s({
	__name: "ok-nok",
	setup(s) {
		let f = t("ok"), p = t(null);
		return (t, s) => (i(), r("div", l, [o("div", u, [s[2] ||= n("Затяжка болтов М12 ", -1), e(a(c), {
			modelValue: f.value,
			"onUpdate:modelValue": s[0] ||= (e) => f.value = e,
			label: "Затяжка болтов М12"
		}, null, 8, ["modelValue"])]), o("div", d, [s[3] ||= n("Утечки масла ", -1), e(a(c), {
			modelValue: p.value,
			"onUpdate:modelValue": s[1] ||= (e) => p.value = e,
			label: "Утечки масла",
			"allow-na": ""
		}, null, 8, ["modelValue"])])]));
	}
});
export { f as default };
