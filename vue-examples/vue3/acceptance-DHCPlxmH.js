import { $ as e, Cn as t, J as n, Jt as r, Lt as i, X as a, et as o, nn as s, nt as c, q as l, xt as u } from "./PopperRoot-B1MCp0uD.js";
import { G as d, M as f, Vo as p, Wa as m, Yr as h } from "./isolated-_j-c-Yq-.js";
// packages/ui-vue/examples/form-studio/acceptance.vue?vue&type=script&setup=true&lang.ts
var g = { class: "mgc:grid mgc:w-full mgc:min-w-0 mgc:gap-3" }, _ = {
	key: 0,
	class: "mgc:grid mgc:gap-2 mgc:rounded-xl mgc:border mgc:bg-success-soft mgc:p-3"
}, v = {
	key: 0,
	class: "mgc:grid mgc:min-w-0 mgc:gap-3 mgc:xl:grid-cols-2"
}, y = { class: "mgc:grid mgc:gap-2" }, b = {
	role: "status",
	class: "mgc:text-sm mgc:text-muted-foreground"
}, x = {
	key: 2,
	class: "mgc:grid mgc:gap-2 mgc:text-sm mgc:sm:grid-cols-3"
}, S = /* @__PURE__ */ c({
	__name: "acceptance",
	setup(c) {
		let S = [
			{
				id: "identify",
				label: "Идентификация"
			},
			{
				id: "sign",
				label: "Подпись сотрудника"
			},
			{
				id: "review",
				label: "Проверка данных"
			}
		], C = r("identify"), w = r(""), T = r(""), E = r({
			strokes: [],
			typed: ""
		}), D = r(!1);
		function O(e) {
			T.value = e;
		}
		function k(e) {
			return e === "identify" && w.value.length !== 6 ? "Заполните все шесть цифр номера заявки." : e === "identify" && !T.value ? "Примите код оборудования." : e === "sign" && !(E.value.strokes.length || E.value.typed.trim()) ? "Поставьте подпись или введите имя." : null;
		}
		function A() {
			C.value = "identify", w.value = "", T.value = "", E.value = {
				strokes: [],
				typed: ""
			}, D.value = !1;
		}
		return (r, c) => (u(), a("div", g, [D.value ? (u(), a("div", _, [c[5] ||= l("p", {
			role: "status",
			class: "mgc:text-sm mgc:font-medium mgc:text-success"
		}, "Приёмка сохранена в демо.", -1), o(s(d), {
			type: "button",
			variant: "outline",
			size: "sm",
			class: "mgc:justify-self-start",
			onClick: A
		}, {
			default: i(() => [...c[4] ||= [e("Начать заново", -1)]]),
			_: 1
		})])) : (u(), n(s(p), {
			key: 1,
			modelValue: C.value,
			"onUpdate:modelValue": c[2] ||= (e) => C.value = e,
			steps: S,
			validate: k,
			label: "Приёмка оборудования",
			onFinish: c[3] ||= (e) => D.value = !0
		}, {
			default: i(({ step: e }) => [e.id === "identify" ? (u(), a("div", v, [o(s(h), {
				modelValue: w.value,
				"onUpdate:modelValue": c[0] ||= (e) => w.value = e,
				label: "Номер заявки",
				mask: "##-####"
			}, null, 8, ["modelValue"]), l("div", y, [o(s(f), {
				label: "Код оборудования",
				onScan: O
			}), l("p", b, t(T.value ? "Принят: " + T.value : "Для примера используйте ПР-114."), 1)])])) : e.id === "sign" ? (u(), n(s(m), {
				key: 1,
				modelValue: E.value,
				"onUpdate:modelValue": c[1] ||= (e) => E.value = e
			}, null, 8, ["modelValue"])) : (u(), a("dl", x, [
				l("div", null, [c[6] ||= l("dt", { class: "mgc:text-muted-foreground" }, "Заявка", -1), l("dd", null, t(w.value.slice(0, 2)) + "-" + t(w.value.slice(2)), 1)]),
				l("div", null, [c[7] ||= l("dt", { class: "mgc:text-muted-foreground" }, "Оборудование", -1), l("dd", null, t(T.value), 1)]),
				l("div", null, [c[8] ||= l("dt", { class: "mgc:text-muted-foreground" }, "Подпись", -1), l("dd", null, t(E.value.typed.trim() || "Рукописная"), 1)])
			]))]),
			_: 1
		}, 8, ["modelValue"]))]));
	}
});
export { S as default };
