import { $ as e, It as t, Q as n, V as r, X as i, Y as a, bt as o, q as s, tn as c, tt as l } from "./PopperRoot-C2lkHtXO.js";
import { L as u, hs as d } from "./isolated-Bg_zYGkT.js";
// packages/ui-vue/examples/feedback/toast.vue?vue&type=script&setup=true&lang.ts
var f = { class: "mgc:flex mgc:flex-wrap mgc:gap-2" }, p = /* @__PURE__ */ l({
	__name: "toast",
	setup(l) {
		let p = () => d.success("Заявка создана", { description: "ЗН-2026-00481" }), m = () => d.warning("Срок выполнения истекает завтра"), h = () => d.error("Не удалось сохранить");
		return (l, d) => (o(), i(r, null, [a(" <Toaster /> ставится один раз в корне приложения "), s("div", f, [
			e(c(u), {
				variant: "outline",
				onClick: p
			}, {
				default: t(() => [...d[0] ||= [n("Успех", -1)]]),
				_: 1
			}),
			e(c(u), {
				variant: "outline",
				onClick: m
			}, {
				default: t(() => [...d[1] ||= [n("Предупреждение", -1)]]),
				_: 1
			}),
			e(c(u), {
				variant: "outline",
				onClick: h
			}, {
				default: t(() => [...d[2] ||= [n("Ошибка", -1)]]),
				_: 1
			})
		])], 2112));
	}
});
export { p as default };
