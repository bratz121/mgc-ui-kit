import { $ as e, Cn as t, Jt as n, Lt as r, X as i, et as a, nn as o, nt as s, q as c, xt as l } from "./PopperRoot-B1MCp0uD.js";
import { Ba as u, Bt as d, Ka as f, Xr as p, sn as m } from "./isolated-B96tTngu.js";
// packages/ui-vue/examples/inspection-bench/handoff.vue?vue&type=script&setup=true&lang.ts
var h = { class: "mgc:grid mgc:w-full mgc:min-w-0 mgc:gap-4 mgc:lg:grid-cols-2" }, g = { class: "mgc:grid mgc:min-w-0 mgc:content-start mgc:gap-3" }, _ = { class: "mgc:grid mgc:gap-1 mgc:text-sm" }, v = ["value"], y = { class: "mgc:grid mgc:min-w-0 mgc:content-start mgc:gap-3" }, b = /* @__PURE__ */ s({
	__name: "handoff",
	setup(s) {
		let b = n(50), x = n(184), S = Date.UTC(2026, 10, 30, 10), C = n([]), w = [{
			id: "lock",
			label: "Проверить блокировку",
			required: !0
		}, {
			id: "measure",
			label: "Сверить показания",
			required: !0
		}], T = [{
			id: "lock",
			label: "Блокировка"
		}, {
			id: "measure",
			label: "Замер",
			requires: ["lock"]
		}], E = n([]), D = n(!1);
		function O(e) {
			C.value.includes(e) || (C.value = [...C.value, e]);
		}
		function k(e) {
			x.value = e.currentTarget.valueAsNumber;
		}
		return (n, s) => (l(), i("div", h, [c("div", g, [
			a(o(d), {
				modelValue: b.value,
				"onUpdate:modelValue": s[0] ||= (e) => b.value = e
			}, {
				before: r(() => [...s[3] ||= [c("div", { class: "mgc:grid mgc:h-full mgc:place-items-center mgc:bg-muted mgc:text-sm" }, "До настройки · 184 мс", -1)]]),
				after: r(() => [...s[4] ||= [c("div", { class: "mgc:grid mgc:h-full mgc:place-items-center mgc:bg-success-soft mgc:text-sm mgc:text-success" }, "После настройки · 110 мс", -1)]]),
				_: 1
			}, 8, ["modelValue"]),
			c("label", _, [e("Тестовый замер: " + t(x.value) + " мс", 1), c("input", {
				type: "range",
				min: "0",
				max: "250",
				value: x.value,
				class: "mgc:w-full mgc:accent-primary",
				onInput: k
			}, null, 40, v)]),
			a(o(p), {
				value: x.value,
				min: 0,
				max: 250,
				"target-min": 50,
				"target-max": 150,
				label: "Задержка линии",
				unit: "мс"
			}, null, 8, ["value"]),
			a(o(f), {
				"deadline-ms": o(S) + 54e4,
				"now-ms": o(S)
			}, null, 8, ["deadline-ms", "now-ms"])
		]), c("div", y, [a(o(m), {
			steps: T,
			completed: C.value,
			"on-complete": O
		}, null, 8, ["completed"]), a(o(u), {
			modelValue: E.value,
			"onUpdate:modelValue": s[1] ||= (e) => E.value = e,
			outgoing: "Утренняя смена",
			incoming: "Вечерняя смена",
			note: "Продолжить наблюдение за шлюзом.",
			tasks: w,
			accepted: D.value,
			onAccept: s[2] ||= (e) => D.value = !0
		}, null, 8, ["modelValue", "accepted"])])]));
	}
});
export { b as default };
