import { $ as e, Lt as t, V as n, X as r, Y as i, et as a, nn as o, nt as s, q as c, xt as l } from "./PopperRoot-B1MCp0uD.js";
import { G as u, Jc as d } from "./isolated-CwRmNRyr.js";
// packages/ui-vue/examples/feedback/toast.vue?vue&type=script&setup=true&lang.ts
var f = { class: "mgc:flex mgc:flex-wrap mgc:gap-2" }, p = /* @__PURE__ */ s({
	__name: "toast",
	setup(s) {
		let p = () => d.success("Заявка создана", { description: "ЗН-2026-00481" }), m = () => d.warning("Срок выполнения истекает завтра"), h = () => d.error("Не удалось сохранить");
		return (s, d) => (l(), r(n, null, [i(" <Toaster /> ставится один раз в корне приложения "), c("div", f, [
			a(o(u), {
				variant: "outline",
				onClick: p
			}, {
				default: t(() => [...d[0] ||= [e("Успех", -1)]]),
				_: 1
			}),
			a(o(u), {
				variant: "outline",
				onClick: m
			}, {
				default: t(() => [...d[1] ||= [e("Предупреждение", -1)]]),
				_: 1
			}),
			a(o(u), {
				variant: "outline",
				onClick: h
			}, {
				default: t(() => [...d[2] ||= [e("Ошибка", -1)]]),
				_: 1
			})
		])], 2112));
	}
});
export { p as default };
