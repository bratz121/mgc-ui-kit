import { $ as e, J as t, Jt as n, Lt as r, V as i, X as a, Y as o, et as s, nn as c, nt as l, q as u, xt as d } from "./PopperRoot-B1MCp0uD.js";
import { G as f, Ht as p, io as m } from "./isolated-B8xG9IF4.js";
// packages/ui-vue/examples/states/confirm.vue?vue&type=script&setup=true&lang.ts
var h = { class: "mgc:flex mgc:flex-wrap mgc:items-center mgc:gap-3" }, g = {
	role: "status",
	class: "mgc:text-sm mgc:text-muted-foreground"
}, _ = /* @__PURE__ */ l({
	__name: "confirm",
	setup(l) {
		let _ = n(!1), v = () => new Promise((e) => setTimeout(() => {
			_.value = !0, e();
		}, 600));
		return (n, l) => (d(), a("div", h, [
			s(c(p), {
				title: "Удалить заявку ЗН-2026-00481?",
				description: "Восстановить можно из корзины в течение 30 дней.",
				"confirm-label": "Удалить",
				destructive: "",
				"on-confirm": v
			}, {
				default: r(() => [s(c(f), {
					variant: "outline",
					disabled: _.value
				}, {
					default: r(() => [...l[1] ||= [e("Удалить заявку", -1)]]),
					_: 1
				}, 8, ["disabled"])]),
				_: 1
			}),
			u("p", g, [_.value ? (d(), t(c(m), {
				key: 0,
				status: "cancelled",
				label: "Заявка удалена"
			})) : (d(), a(i, { key: 1 }, [e("Нажмите — подтверждение появится рядом с кнопкой.")], 64))]),
			_.value ? (d(), t(c(f), {
				key: 0,
				variant: "ghost",
				size: "sm",
				onClick: l[0] ||= (e) => _.value = !1
			}, {
				default: r(() => [...l[2] ||= [e("Вернуть", -1)]]),
				_: 1
			})) : o("v-if", !0)
		]));
	}
});
export { _ as default };
