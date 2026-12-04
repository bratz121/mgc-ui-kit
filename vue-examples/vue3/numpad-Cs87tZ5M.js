import { Cn as e, Jt as t, X as n, et as r, nn as i, nt as a, q as o, xt as s } from "./PopperRoot-B1MCp0uD.js";
import { ji as c } from "./isolated-C-c7tuuM.js";
// packages/ui-vue/examples/mobile-components/numpad.vue?vue&type=script&setup=true&lang.ts
var l = { class: "mgc:mx-auto mgc:flex mgc:w-full mgc:max-w-xs mgc:flex-col mgc:gap-4" }, u = {
	role: "status",
	class: "mgc:text-center mgc:text-sm mgc:text-muted-foreground"
}, d = /* @__PURE__ */ a({
	__name: "numpad",
	setup(a) {
		let d = t(""), f = t(!1), p = (e) => d.value = (d.value + e).slice(0, 4);
		return (t, a) => (s(), n("div", l, [o("p", u, e(f.value ? "Вход выполнен" : `Введено цифр: ${d.value.length} из 4`), 1), r(i(c), {
			"submit-label": "Войти",
			onDigit: p,
			onBackspace: a[0] ||= (e) => d.value = d.value.slice(0, -1),
			onSubmit: a[1] ||= (e) => f.value = d.value.length === 4
		})]));
	}
});
export { d as default };
