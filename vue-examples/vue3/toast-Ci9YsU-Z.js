import { $ as e, Lt as t, V as n, X as r, Y as i, et as a, nn as o, nt as s, q as c, xt as l } from "./PopperRoot-B1MCp0uD.js";
import { Bc as u, G as d } from "./isolated-C-c7tuuM.js";
// packages/ui-vue/examples/feedback/toast.vue?vue&type=script&setup=true&lang.ts
var f = { class: "mgc:flex mgc:flex-wrap mgc:gap-2" }, p = /* @__PURE__ */ s({
	__name: "toast",
	setup(s) {
		let p = () => u.success("Заявка создана", { description: "ЗН-2026-00481" }), m = () => u.warning("Срок выполнения истекает завтра"), h = () => u.error("Не удалось сохранить");
		return (s, u) => (l(), r(n, null, [i(" <Toaster /> ставится один раз в корне приложения "), c("div", f, [
			a(o(d), {
				variant: "outline",
				onClick: p
			}, {
				default: t(() => [...u[0] ||= [e("Успех", -1)]]),
				_: 1
			}),
			a(o(d), {
				variant: "outline",
				onClick: m
			}, {
				default: t(() => [...u[1] ||= [e("Предупреждение", -1)]]),
				_: 1
			}),
			a(o(d), {
				variant: "outline",
				onClick: h
			}, {
				default: t(() => [...u[2] ||= [e("Ошибка", -1)]]),
				_: 1
			})
		])], 2112));
	}
});
export { p as default };
