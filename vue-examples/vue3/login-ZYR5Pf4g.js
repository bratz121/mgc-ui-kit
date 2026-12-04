import { Cn as e, Jt as t, Lt as n, X as r, et as i, nn as a, nt as o, q as s, xt as c } from "./PopperRoot-B1MCp0uD.js";
import { vi as l } from "./isolated-CnIcWZmI.js";
// packages/ui-vue/examples/module-login/login.vue?vue&type=script&setup=true&lang.ts
var u = { class: "mgc:flex mgc:w-full mgc:flex-col mgc:gap-3" }, d = { class: "mgc:relative mgc:h-[40rem] mgc:overflow-hidden mgc:rounded-xl mgc:border" }, f = {
	role: "status",
	class: "mgc:text-sm mgc:text-muted-foreground"
}, p = /* @__PURE__ */ o({
	__name: "login",
	setup(o) {
		let p = t(), m = t(!1);
		async function h({ login: e, password: t }) {
			p.value = void 0, await new Promise((e) => setTimeout(e, 700)), e === "demo" && t === "demo" ? m.value = !0 : p.value = "Неверное имя пользователя или пароль";
		}
		function g() {
			p.value = "Гостевой доступ недоступен";
		}
		return (t, o) => (c(), r("div", u, [s("div", d, [i(a(l), {
			"module-key": "change",
			class: "mgc:absolute mgc:inset-0 mgc:min-h-0",
			error: p.value,
			guest: "",
			"on-submit": h,
			onGuest: g
		}, {
			support: n(() => [...o[0] ||= [s("p", { class: "mgc:text-sm mgc:text-muted-foreground" }, "Служба поддержки платформы: support@example.ru · доб. 1234", -1)]]),
			_: 1
		}, 8, ["error"])]), s("p", f, e(m.value ? "Вход выполнен." : "Попробуйте: логин demo, пароль demo."), 1)]));
	}
});
export { p as default };
