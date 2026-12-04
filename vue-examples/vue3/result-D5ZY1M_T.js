import { $ as e, Cn as t, Ct as n, J as r, Jt as i, Lt as a, Q as o, V as s, X as c, Y as l, et as u, nn as d, nt as f, q as p, xt as m } from "./PopperRoot-B1MCp0uD.js";
import { G as h, To as g, ha as _, wo as v } from "./isolated-C-c7tuuM.js";
// packages/ui-vue/examples/states/result.vue?vue&type=script&setup=true&lang.ts
var y = { class: "mgc:flex mgc:w-full mgc:flex-col mgc:gap-4" }, b = { class: "mgc:rounded-xl mgc:border mgc:bg-card" }, x = /* @__PURE__ */ f({
	__name: "result",
	setup(f) {
		let x = i("offline"), S = [
			["404", "404"],
			["403", "Нет доступа"],
			["500", "Ошибка сервера"],
			["offline", "Нет связи"],
			["success", "Успех"],
			["empty", "Пусто"]
		];
		function C(e) {
			typeof e == "string" && e && (x.value = e);
		}
		return (i, f) => (m(), c("div", y, [u(d(g), {
			type: "single",
			variant: "outline",
			class: "mgc:flex-wrap",
			"aria-label": "Состояние",
			"model-value": x.value,
			"onUpdate:modelValue": C
		}, {
			default: a(() => [(m(), c(s, null, n(S, ([n, r]) => u(d(v), {
				key: n,
				value: n
			}, {
				default: a(() => [e(t(r), 1)]),
				_: 2
			}, 1032, ["value"])), 64))]),
			_: 1
		}, 8, ["model-value"]), p("div", b, [u(d(_), { status: x.value }, o({
			actions: a(() => [x.value === "success" ? (m(), r(d(h), { key: 0 }, {
				default: a(() => [...f[0] ||= [e("К списку заявок", -1)]]),
				_: 1
			})) : (m(), c(s, { key: 1 }, [u(d(h), { variant: "outline" }, {
				default: a(() => [...f[1] ||= [e("На главную", -1)]]),
				_: 1
			}), x.value === "500" || x.value === "offline" ? (m(), r(d(h), { key: 0 }, {
				default: a(() => [...f[2] ||= [e("Повторить", -1)]]),
				_: 1
			})) : l("v-if", !0)], 64))]),
			_: 2
		}, [x.value === "500" ? {
			name: "details",
			fn: a(() => [f[3] ||= e("ID запроса 7f3a-41c2 · 02.12.2026 09:14", -1)]),
			key: "0"
		} : void 0]), 1032, ["status"])])]));
	}
});
export { x as default };
