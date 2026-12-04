import { $ as e, Cn as t, Ct as n, Jt as r, Lt as i, V as a, X as o, et as s, nn as c, nt as l, xt as u } from "./PopperRoot-B1MCp0uD.js";
import { Qn as d, Zn as f, aa as p, er as m, ft as h, ia as g, ir as _, nr as v, or as y, to as b, tr as x } from "./isolated-CnIcWZmI.js";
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
		], w = r("normal"), T = r(!0), E = r(!1);
		return (r, l) => (u(), o("div", S, [s(c(_), null, {
			default: i(() => [s(c(v), null, {
				default: i(() => [...l[3] ||= [e("Приоритет", -1)]]),
				_: 1
			}), s(c(p), {
				modelValue: w.value,
				"onUpdate:modelValue": l[0] ||= (e) => w.value = e,
				"aria-label": "Приоритет"
			}, {
				default: i(() => [(u(), o(a, null, n(C, (n) => s(c(y), {
					key: n.value,
					orientation: "horizontal"
				}, {
					default: i(() => [s(c(g), {
						id: `pr-${n.value}`,
						value: n.value
					}, null, 8, ["id", "value"]), s(c(x), { for: `pr-${n.value}` }, {
						default: i(() => [e(t(n.label), 1)]),
						_: 2
					}, 1032, ["for"])]),
					_: 2
				}, 1024)), 64))]),
				_: 1
			}, 8, ["modelValue"])]),
			_: 1
		}), s(c(m), null, {
			default: i(() => [s(c(y), { orientation: "horizontal" }, {
				default: i(() => [s(c(b), {
					id: "sw-notify",
					modelValue: T.value,
					"onUpdate:modelValue": l[1] ||= (e) => T.value = e
				}, null, 8, ["modelValue"]), s(c(f), null, {
					default: i(() => [s(c(x), { for: "sw-notify" }, {
						default: i(() => [...l[4] ||= [e("Уведомлять исполнителя", -1)]]),
						_: 1
					}), s(c(d), null, {
						default: i(() => [...l[5] ||= [e("Письмо и сообщение в Telegram", -1)]]),
						_: 1
					})]),
					_: 1
				})]),
				_: 1
			}), s(c(y), { orientation: "horizontal" }, {
				default: i(() => [s(c(h), {
					id: "cb-urgent",
					modelValue: E.value,
					"onUpdate:modelValue": l[2] ||= (e) => E.value = e
				}, null, 8, ["modelValue"]), s(c(x), { for: "cb-urgent" }, {
					default: i(() => [...l[6] ||= [e("Срочная заявка", -1)]]),
					_: 1
				})]),
				_: 1
			})]),
			_: 1
		})]));
	}
});
export { C as default };
