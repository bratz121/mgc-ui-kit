import { $ as e, Kt as t, X as n, bt as r, en as i, q as a, tt as o, xn as s } from "./PopperRoot-DIwaw-Cj.js";
import { kr as c } from "./isolated-CWv4uJsU.js";
// packages/ui-vue/examples/mobile-components/numpad.vue?vue&type=script&setup=true&lang.ts
var l = { class: "mgc:mx-auto mgc:flex mgc:w-full mgc:max-w-xs mgc:flex-col mgc:gap-4" }, u = {
	role: "status",
	class: "mgc:text-center mgc:text-sm mgc:text-muted-foreground"
}, d = /* @__PURE__ */ o({
	__name: "numpad",
	setup(o) {
		let d = t(""), f = t(!1), p = (e) => d.value = (d.value + e).slice(0, 4);
		return (t, o) => (r(), n("div", l, [a("p", u, s(f.value ? "Вход выполнен" : `Введено цифр: ${d.value.length} из 4`), 1), e(i(c), {
			"submit-label": "Войти",
			onDigit: p,
			onBackspace: o[0] ||= (e) => d.value = d.value.slice(0, -1),
			onSubmit: o[1] ||= (e) => f.value = d.value.length === 4
		})]));
	}
});
export { d as default };
