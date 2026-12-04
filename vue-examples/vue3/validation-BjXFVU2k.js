import { $ as e, Cn as t, Ct as n, Lt as r, V as i, X as a, et as o, nn as s, nt as c, q as l, xt as u } from "./PopperRoot-B1MCp0uD.js";
import { $n as d, Aa as f, Ar as p, Ca as m, Cr as h, Ea as g, G as _, Hc as v, Sr as y, Ta as b, Tr as x, Wo as S, Yo as C, br as w, er as T, ft as E, go as D, ka as O, or as k, tr as A, wa as j } from "./isolated-B96tTngu.js";
// packages/ui-vue/examples/forms/validation.vue?vue&type=script&setup=true&lang.ts
var M = { class: "mgc:grid mgc:gap-4 mgc:sm:grid-cols-2" }, N = { class: "mgc:flex mgc:justify-end mgc:gap-2" }, P = "ПР-0001", F = /* @__PURE__ */ c({
	__name: "validation",
	setup(c) {
		let F = [
			{
				value: "press",
				label: "Прессовый цех"
			},
			{
				value: "weld",
				label: "Сварочный участок"
			},
			{
				value: "paint",
				label: "Окрасочный цех"
			}
		], { values: I, errors: L, set: R, touch: z, submit: B, setErrors: V, reset: H, errorId: U } = C({
			initial: {
				serial: "",
				area: "",
				downtime: "",
				details: "",
				stopped: !1
			},
			rules: {
				serial: [S.required("Укажите инвентарный номер"), S.pattern(/^[А-Я]{2}-\d{4}$/, "Формат: две буквы, дефис, четыре цифры — ПР-0042")],
				area: [S.required("Выберите участок")],
				downtime: [
					S.required("Укажите простой"),
					S.integer(),
					S.min(0),
					S.max(1440, "Не больше суток — 1 440 мин")
				],
				details: [S.minLength(10), S.maxLength(500)]
			},
			id: (e) => `vv-${e}`
		}), W = B((e) => {
			e.serial === P ? (V({ serial: "Номер уже занят — проверьте табличку на оборудовании" }), document.getElementById("vv-serial")?.focus()) : (v.success("Заявка создана", { description: `${e.serial} · простой ${Number(e.downtime).toLocaleString("ru-RU")} мин` }), H());
		}), G = (e) => {
			e || z("area");
		};
		return (c, v) => (u(), a("form", {
			class: "mgc:w-full mgc:max-w-xl",
			novalidate: "",
			"aria-label": "Заявка с проверкой",
			onSubmit: v[9] ||= (...e) => s(W) && s(W)(...e)
		}, [o(s(T), null, {
			default: r(() => [
				l("div", M, [o(s(k), { "data-invalid": s(L).serial ? !0 : void 0 }, {
					default: r(() => [
						o(s(A), { for: "vv-serial" }, {
							default: r(() => [...v[10] ||= [e("Инвентарный номер", -1)]]),
							_: 1
						}),
						o(s(p), {
							id: "vv-serial",
							"model-value": s(I).serial,
							placeholder: "ПР-0042",
							autocomplete: "off",
							"aria-invalid": s(L).serial ? !0 : void 0,
							"aria-describedby": s(L).serial ? s(U)("serial") : void 0,
							"onUpdate:modelValue": v[0] ||= (e) => s(R)("serial", String(e)),
							onBlur: v[1] ||= (e) => s(z)("serial")
						}, null, 8, [
							"model-value",
							"aria-invalid",
							"aria-describedby"
						]),
						o(s(d), { id: s(U)("serial") }, {
							default: r(() => [e(t(s(L).serial), 1)]),
							_: 1
						}, 8, ["id"])
					]),
					_: 1
				}, 8, ["data-invalid"]), o(s(k), { "data-invalid": s(L).area ? !0 : void 0 }, {
					default: r(() => [
						o(s(A), { for: "vv-area" }, {
							default: r(() => [...v[11] ||= [e("Участок", -1)]]),
							_: 1
						}),
						o(s(m), {
							"model-value": s(I).area,
							"onUpdate:modelValue": v[2] ||= (e) => s(R)("area", String(e)),
							"onUpdate:open": G
						}, {
							default: r(() => [o(s(O), {
								id: "vv-area",
								class: "mgc:w-full",
								"aria-invalid": s(L).area ? !0 : void 0,
								"aria-describedby": s(L).area ? s(U)("area") : void 0
							}, {
								default: r(() => [o(s(f), { placeholder: "Выберите участок" })]),
								_: 1
							}, 8, ["aria-invalid", "aria-describedby"]), o(s(j), null, {
								default: r(() => [o(s(b), null, {
									default: r(() => [(u(), a(i, null, n(F, (n) => o(s(g), {
										key: n.value,
										value: n.value
									}, {
										default: r(() => [e(t(n.label), 1)]),
										_: 2
									}, 1032, ["value"])), 64))]),
									_: 1
								})]),
								_: 1
							})]),
							_: 1
						}, 8, ["model-value"]),
						o(s(d), { id: s(U)("area") }, {
							default: r(() => [e(t(s(L).area), 1)]),
							_: 1
						}, 8, ["id"])
					]),
					_: 1
				}, 8, ["data-invalid"])]),
				o(s(k), { "data-invalid": s(L).downtime ? !0 : void 0 }, {
					default: r(() => [
						o(s(A), { for: "vv-downtime" }, {
							default: r(() => [...v[12] ||= [e("Простой", -1)]]),
							_: 1
						}),
						o(s(x), null, {
							default: r(() => [o(s(y), {
								id: "vv-downtime",
								"model-value": s(I).downtime,
								inputmode: "numeric",
								"aria-invalid": s(L).downtime ? !0 : void 0,
								"aria-describedby": s(L).downtime ? s(U)("downtime") : void 0,
								"onUpdate:modelValue": v[3] ||= (e) => s(R)("downtime", String(e)),
								onBlur: v[4] ||= (e) => s(z)("downtime")
							}, null, 8, [
								"model-value",
								"aria-invalid",
								"aria-describedby"
							]), o(s(w), { align: "inline-end" }, {
								default: r(() => [o(s(h), null, {
									default: r(() => [...v[13] ||= [e("мин", -1)]]),
									_: 1
								})]),
								_: 1
							})]),
							_: 1
						}),
						o(s(d), { id: s(U)("downtime") }, {
							default: r(() => [e(t(s(L).downtime), 1)]),
							_: 1
						}, 8, ["id"])
					]),
					_: 1
				}, 8, ["data-invalid"]),
				o(s(k), { "data-invalid": s(L).details ? !0 : void 0 }, {
					default: r(() => [
						o(s(A), { for: "vv-details" }, {
							default: r(() => [...v[14] ||= [e("Описание неисправности", -1)]]),
							_: 1
						}),
						o(s(D), {
							id: "vv-details",
							"model-value": s(I).details,
							rows: 3,
							placeholder: "Необязательно. Если пишете — от 10 символов",
							"aria-invalid": s(L).details ? !0 : void 0,
							"aria-describedby": s(L).details ? s(U)("details") : void 0,
							"onUpdate:modelValue": v[5] ||= (e) => s(R)("details", String(e)),
							onBlur: v[6] ||= (e) => s(z)("details")
						}, null, 8, [
							"model-value",
							"aria-invalid",
							"aria-describedby"
						]),
						o(s(d), { id: s(U)("details") }, {
							default: r(() => [e(t(s(L).details), 1)]),
							_: 1
						}, 8, ["id"])
					]),
					_: 1
				}, 8, ["data-invalid"]),
				o(s(k), { orientation: "horizontal" }, {
					default: r(() => [o(s(E), {
						id: "vv-stopped",
						"model-value": s(I).stopped,
						"onUpdate:modelValue": v[7] ||= (e) => s(R)("stopped", e === !0)
					}, null, 8, ["model-value"]), o(s(A), {
						for: "vv-stopped",
						class: "mgc:font-normal"
					}, {
						default: r(() => [...v[15] ||= [e("Линия остановлена", -1)]]),
						_: 1
					})]),
					_: 1
				}),
				l("div", N, [o(s(_), {
					type: "button",
					variant: "outline",
					onClick: v[8] ||= (e) => s(H)()
				}, {
					default: r(() => [...v[16] ||= [e("Сбросить", -1)]]),
					_: 1
				}), o(s(_), { type: "submit" }, {
					default: r(() => [...v[17] ||= [e("Создать заявку", -1)]]),
					_: 1
				})])
			]),
			_: 1
		})], 32));
	}
});
export { F as default };
