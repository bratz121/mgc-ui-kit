import { $ as e, Ft as t, Kt as n, Q as r, St as i, V as a, X as o, bt as s, en as c, tt as l, xn as u } from "./PopperRoot-DIwaw-Cj.js";
import { Dn as d, En as f, Ni as p, Qr as m, Sn as h, Tn as g, Zr as _, kn as v, tt as y, wn as b, xn as x } from "./isolated-S2RZvPgx.js";
// packages/ui-vue/examples/selection/checks.vue?vue&type=script&setup=true&lang.ts
var S = { class: "mgc:grid mgc:w-full mgc:gap-6 mgc:md:grid-cols-2" }, C = /* @__PURE__ */ l({
	__name: "checks",
	setup(l) {
		let C = [
			{
				value: "low",
				label: "Низкий"
			},
			{
				value: "normal",
				label: "Обычный"
			},
			{
				value: "high",
				label: "Высокий"
			}
		], w = n("normal"), T = n(!0), E = n(!1);
		return (n, l) => (s(), o("div", S, [e(c(d), null, {
			default: t(() => [e(c(f), null, {
				default: t(() => [...l[3] ||= [r("Приоритет", -1)]]),
				_: 1
			}), e(c(m), {
				modelValue: w.value,
				"onUpdate:modelValue": l[0] ||= (e) => w.value = e,
				"aria-label": "Приоритет"
			}, {
				default: t(() => [(s(), o(a, null, i(C, (n) => e(c(v), {
					key: n.value,
					orientation: "horizontal"
				}, {
					default: t(() => [e(c(_), {
						id: `pr-${n.value}`,
						value: n.value
					}, null, 8, ["id", "value"]), e(c(g), { for: `pr-${n.value}` }, {
						default: t(() => [r(u(n.label), 1)]),
						_: 2
					}, 1032, ["for"])]),
					_: 2
				}, 1024)), 64))]),
				_: 1
			}, 8, ["modelValue"])]),
			_: 1
		}), e(c(b), null, {
			default: t(() => [e(c(v), { orientation: "horizontal" }, {
				default: t(() => [e(c(p), {
					id: "sw-notify",
					modelValue: T.value,
					"onUpdate:modelValue": l[1] ||= (e) => T.value = e
				}, null, 8, ["modelValue"]), e(c(x), null, {
					default: t(() => [e(c(g), { for: "sw-notify" }, {
						default: t(() => [...l[4] ||= [r("Уведомлять исполнителя", -1)]]),
						_: 1
					}), e(c(h), null, {
						default: t(() => [...l[5] ||= [r("Письмо и сообщение в Telegram", -1)]]),
						_: 1
					})]),
					_: 1
				})]),
				_: 1
			}), e(c(v), { orientation: "horizontal" }, {
				default: t(() => [e(c(y), {
					id: "cb-urgent",
					modelValue: E.value,
					"onUpdate:modelValue": l[2] ||= (e) => E.value = e
				}, null, 8, ["modelValue"]), e(c(g), { for: "cb-urgent" }, {
					default: t(() => [...l[6] ||= [r("Срочная заявка", -1)]]),
					_: 1
				})]),
				_: 1
			})]),
			_: 1
		})]));
	}
});
export { C as default };
