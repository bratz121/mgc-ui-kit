import { $ as e, Sn as t, X as n, bt as r, q as i, qt as a, tn as o, tt as s } from "./PopperRoot-C2lkHtXO.js";
import { Rr as c } from "./isolated-Bg_zYGkT.js";
// packages/ui-vue/examples/mobile-components/numpad.vue?vue&type=script&setup=true&lang.ts
var l = { class: "mgc:mx-auto mgc:flex mgc:w-full mgc:max-w-xs mgc:flex-col mgc:gap-4" }, u = {
	role: "status",
	class: "mgc:text-center mgc:text-sm mgc:text-muted-foreground"
}, d = /* @__PURE__ */ s({
	__name: "numpad",
	setup(s) {
		let d = a(""), f = a(!1), p = (e) => d.value = (d.value + e).slice(0, 4);
		return (a, s) => (r(), n("div", l, [i("p", u, t(f.value ? "Вход выполнен" : `Введено цифр: ${d.value.length} из 4`), 1), e(o(c), {
			"submit-label": "Войти",
			onDigit: p,
			onBackspace: s[0] ||= (e) => d.value = d.value.slice(0, -1),
			onSubmit: s[1] ||= (e) => f.value = d.value.length === 4
		})]));
	}
});
export { d as default };
