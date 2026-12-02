import { $ as e, It as t, Q as n, Sn as r, St as i, V as a, X as o, bt as s, qt as c, tn as l, tt as u } from "./PopperRoot-C2lkHtXO.js";
import { An as d, En as f, Nn as p, On as m, Tn as h, Wi as g, jn as _, kn as v, oi as y, si as b, tt as x } from "./isolated-Bg_zYGkT.js";
// packages/ui-vue/examples/selection/checks.vue?vue&type=script&setup=true&lang.ts
var S = { class: "mgc:grid mgc:w-full mgc:gap-6 mgc:md:grid-cols-2" }, C = /* @__PURE__ */ u({
	__name: "checks",
	setup(u) {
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
		], w = c("normal"), T = c(!0), E = c(!1);
		return (c, u) => (s(), o("div", S, [e(l(_), null, {
			default: t(() => [e(l(d), null, {
				default: t(() => [...u[3] ||= [n("Приоритет", -1)]]),
				_: 1
			}), e(l(b), {
				modelValue: w.value,
				"onUpdate:modelValue": u[0] ||= (e) => w.value = e,
				"aria-label": "Приоритет"
			}, {
				default: t(() => [(s(), o(a, null, i(C, (i) => e(l(p), {
					key: i.value,
					orientation: "horizontal"
				}, {
					default: t(() => [e(l(y), {
						id: `pr-${i.value}`,
						value: i.value
					}, null, 8, ["id", "value"]), e(l(v), { for: `pr-${i.value}` }, {
						default: t(() => [n(r(i.label), 1)]),
						_: 2
					}, 1032, ["for"])]),
					_: 2
				}, 1024)), 64))]),
				_: 1
			}, 8, ["modelValue"])]),
			_: 1
		}), e(l(m), null, {
			default: t(() => [e(l(p), { orientation: "horizontal" }, {
				default: t(() => [e(l(g), {
					id: "sw-notify",
					modelValue: T.value,
					"onUpdate:modelValue": u[1] ||= (e) => T.value = e
				}, null, 8, ["modelValue"]), e(l(h), null, {
					default: t(() => [e(l(v), { for: "sw-notify" }, {
						default: t(() => [...u[4] ||= [n("Уведомлять исполнителя", -1)]]),
						_: 1
					}), e(l(f), null, {
						default: t(() => [...u[5] ||= [n("Письмо и сообщение в Telegram", -1)]]),
						_: 1
					})]),
					_: 1
				})]),
				_: 1
			}), e(l(p), { orientation: "horizontal" }, {
				default: t(() => [e(l(x), {
					id: "cb-urgent",
					modelValue: E.value,
					"onUpdate:modelValue": u[2] ||= (e) => E.value = e
				}, null, 8, ["modelValue"]), e(l(v), { for: "cb-urgent" }, {
					default: t(() => [...u[6] ||= [n("Срочная заявка", -1)]]),
					_: 1
				})]),
				_: 1
			})]),
			_: 1
		})]));
	}
});
export { C as default };
