import { $ as e, Cn as t, Ct as n, Jt as r, K as i, Lt as a, V as o, X as s, et as c, nn as l, nt as u, q as d, xt as f } from "./PopperRoot-B1MCp0uD.js";
import { $t as p, Ar as m, G as h, Hi as g, K as _, P as v, pr as y, zo as b } from "./isolated-_j-c-Yq-.js";
// packages/ui-vue/examples/statistics-bench/quality.vue?vue&type=script&setup=true&lang.ts
var x = { class: "mgc:grid mgc:w-full mgc:min-w-0 mgc:gap-4" }, S = { class: "mgc:flex mgc:flex-wrap mgc:items-center mgc:justify-between mgc:gap-3 mgc:rounded-xl mgc:border mgc:bg-muted/30 mgc:p-4" }, C = {
	role: "group",
	"aria-label": "Набор измерений",
	class: "mgc:flex mgc:flex-wrap mgc:items-center mgc:gap-1.5"
}, w = {
	class: "mgc:text-sm mgc:text-muted-foreground",
	role: "status"
}, T = { class: "mgc:grid mgc:min-w-0 mgc:items-start mgc:gap-4 mgc:xl:grid-cols-2" }, E = { class: "mgc:grid mgc:min-w-0 mgc:gap-3 mgc:rounded-xl mgc:border mgc:bg-card mgc:p-4" }, D = { class: "mgc:grid mgc:gap-1.5 mgc:text-sm" }, O = ["value"], k = { class: "mgc:grid mgc:min-w-0 mgc:gap-3 mgc:rounded-xl mgc:border mgc:bg-card mgc:p-4" }, A = { class: "mgc:flex mgc:flex-wrap mgc:items-center mgc:gap-2 mgc:text-sm" }, j = { class: "mgc:min-w-0 mgc:rounded-xl mgc:border mgc:bg-card mgc:p-4" }, M = { class: "mgc:min-w-0 mgc:rounded-xl mgc:border mgc:bg-card mgc:p-4" }, N = { class: "mgc:min-w-0 mgc:rounded-xl mgc:border mgc:bg-card mgc:p-4" }, P = { class: "mgc:min-w-0 mgc:rounded-xl mgc:border mgc:bg-card mgc:p-4" }, F = /* @__PURE__ */ u({
	__name: "quality",
	setup(u) {
		let F = {
			morning: {
				label: "Утренняя смена",
				samples: [
					42,
					43,
					43,
					45,
					46,
					47,
					45,
					44,
					46,
					48,
					43,
					52,
					44,
					45,
					47,
					44,
					46,
					45,
					48,
					56
				],
				causes: [
					2,
					9,
					4,
					1,
					5
				],
				changes: [
					18,
					-6,
					-3,
					12,
					-7
				]
			},
			evening: {
				label: "Вечерняя смена",
				samples: [
					41,
					39,
					42,
					40,
					44,
					43,
					42,
					39,
					42,
					40,
					47,
					44,
					43,
					41,
					39,
					42,
					43,
					44,
					43,
					31
				],
				causes: [
					7,
					3,
					11,
					6,
					3
				],
				changes: [
					12,
					-8,
					-9,
					8,
					-4
				]
			}
		}, I = [
			"Сырьё",
			"Оснастка",
			"Маркировка",
			"Упаковка",
			"Другое"
		], L = [
			"Доп. выпуск",
			"Наладка",
			"Брак",
			"Вторая партия",
			"Перенос"
		], R = Array.from({ length: 28 }, (e, t) => ({
			date: new Date(Date.UTC(2026, 10, t + 1)).toISOString().slice(0, 10),
			count: t * 13 % 17
		})).filter((e, t) => t % 8 != 6), z = r("morning"), B = r(6), V = r(51), H = i(() => F[z.value]), U = i(() => H.value.samples.map((e, t) => ({
			id: String(t),
			label: "Замер " + (t + 1),
			value: e
		}))), W = i(() => I.map((e, t) => ({
			id: String(t),
			label: e,
			count: H.value.causes[t]
		}))), G = i(() => L.map((e, t) => ({
			id: String(t),
			label: e,
			delta: H.value.changes[t]
		}))), K = i(() => R.map((e) => ({
			...e,
			count: z.value === "morning" ? e.count : e.count * 3 % 11
		})));
		function q(e) {
			B.value = e.currentTarget.valueAsNumber;
		}
		return (r, i) => (f(), s("div", x, [d("div", S, [d("div", C, [(f(), s(o, null, n(F, (n, r) => c(l(h), {
			key: r,
			type: "button",
			size: "sm",
			variant: z.value === r ? "secondary" : "outline",
			"aria-pressed": z.value === r,
			onClick: (e) => z.value = r
		}, {
			default: a(() => [e(t(n.label), 1)]),
			_: 2
		}, 1032, [
			"variant",
			"aria-pressed",
			"onClick"
		])), 64))]), d("p", w, t(H.value.label) + " · " + t(H.value.samples.length) + " замеров", 1)]), d("div", T, [
			d("div", E, [c(l(y), {
				label: "Распределение размеров, мм",
				samples: H.value.samples,
				bins: B.value
			}, null, 8, ["samples", "bins"]), d("label", D, [e("Интервалы: " + t(B.value), 1), d("input", {
				type: "range",
				min: "3",
				max: "12",
				value: B.value,
				class: "mgc:w-full mgc:accent-primary",
				onInput: q
			}, null, 40, O)])]),
			d("div", k, [c(l(p), {
				label: "Стабильность процесса, мм",
				samples: U.value,
				lower: 37,
				upper: V.value === "" ? NaN : Number(V.value),
				target: 45
			}, null, 8, ["samples", "upper"]), d("label", A, [i[1] ||= e("Верхняя граница, мм", -1), c(l(m), {
				modelValue: V.value,
				"onUpdate:modelValue": i[0] ||= (e) => V.value = e,
				type: "number",
				min: "45",
				max: "65",
				class: "mgc:w-24"
			}, null, 8, ["modelValue"])])]),
			d("div", j, [c(l(g), {
				label: "Причины брака",
				categories: W.value
			}, null, 8, ["categories"])]),
			d("div", M, [c(l(b), {
				label: "Изменение выпуска, шт.",
				steps: G.value,
				start: 100
			}, null, 8, ["steps"])]),
			d("div", N, [c(l(v), {
				label: "Разброс размеров, мм",
				samples: H.value.samples
			}, null, 8, ["samples"])]),
			d("div", P, [c(l(_), {
				label: "Замечания по дням",
				days: K.value,
				from: "2026-11-01",
				to: "2026-11-28"
			}, null, 8, ["days"])])
		])]));
	}
});
export { F as default };
