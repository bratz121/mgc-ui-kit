import { $ as e, Ft as t, Q as n, V as r, X as i, Y as a, bt as o, en as s, q as c, tt as l } from "./PopperRoot-DIwaw-Cj.js";
import { $o as u, L as d } from "./isolated-CWv4uJsU.js";
// packages/ui-vue/examples/feedback/toast.vue?vue&type=script&setup=true&lang.ts
var f = { class: "mgc:flex mgc:flex-wrap mgc:gap-2" }, p = /* @__PURE__ */ l({
	__name: "toast",
	setup(l) {
		let p = () => u.success("Заявка создана", { description: "ЗН-2026-00481" }), m = () => u.warning("Срок выполнения истекает завтра"), h = () => u.error("Не удалось сохранить");
		return (l, u) => (o(), i(r, null, [a(" <Toaster /> ставится один раз в корне приложения "), c("div", f, [
			e(s(d), {
				variant: "outline",
				onClick: p
			}, {
				default: t(() => [...u[0] ||= [n("Успех", -1)]]),
				_: 1
			}),
			e(s(d), {
				variant: "outline",
				onClick: m
			}, {
				default: t(() => [...u[1] ||= [n("Предупреждение", -1)]]),
				_: 1
			}),
			e(s(d), {
				variant: "outline",
				onClick: h
			}, {
				default: t(() => [...u[2] ||= [n("Ошибка", -1)]]),
				_: 1
			})
		])], 2112));
	}
});
export { p as default };
