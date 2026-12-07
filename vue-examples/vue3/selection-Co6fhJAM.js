import { $ as e, Cn as t, Jt as n, K as r, Lt as i, X as a, Y as o, et as s, nn as c, nt as l, xt as u } from "./PopperRoot-B1MCp0uD.js";
import { Ea as d, G as f, Lo as p, V as m, dr as h, pt as g } from "./isolated-CwRmNRyr.js";
// packages/ui-vue/examples/workflow-selection/selection.vue?vue&type=script&setup=true&lang.ts
var _ = { class: "mgc:grid mgc:w-full mgc:min-w-0 mgc:gap-3" }, v = {
	key: 0,
	role: "status",
	class: "mgc:text-sm mgc:text-success"
}, y = /* @__PURE__ */ l({
	__name: "selection",
	setup(l) {
		let y = n(""), b = n(["p1"]), x = n([]), S = n(""), C = n([{
			id: "shift",
			label: "Смена",
			value: "Утренняя"
		}, {
			id: "status",
			label: "Статус",
			value: "Активный"
		}]), w = [
			{
				id: "p1",
				label: "Привод А-114",
				description: "Цех № 1"
			},
			{
				id: "p2",
				label: "Насос Н-602",
				description: "Цех № 2"
			},
			{
				id: "p3",
				label: "Датчик Д-14",
				disabled: !0
			}
		], T = [{
			id: "identify",
			label: "Сверить номера"
		}, {
			id: "confirm",
			label: "Уведомить смену"
		}], E = r(() => w.filter((e) => b.value.includes(e.id) || e.label.toLocaleLowerCase("ru").includes(y.value.trim().toLocaleLowerCase("ru"))));
		function D(e) {
			C.value = C.value.filter((t) => t.id !== e);
		}
		function O() {
			C.value = [];
		}
		function k() {
			S.value = "Назначено активов: " + b.value.length, b.value = [];
		}
		return (n, r) => (u(), a("div", _, [
			s(c(d), {
				modelValue: y.value,
				"onUpdate:modelValue": r[0] ||= (e) => y.value = e,
				label: "Поиск оборудования",
				placeholder: "Насос, датчик, привод"
			}, null, 8, ["modelValue"]),
			s(c(h), {
				filters: C.value,
				"on-remove": D,
				"on-clear": O
			}, null, 8, ["filters"]),
			s(c(p), {
				modelValue: b.value,
				"onUpdate:modelValue": r[1] ||= (e) => b.value = e,
				items: E.value,
				label: "Оборудование для обслуживания"
			}, null, 8, ["modelValue", "items"]),
			s(c(g), {
				modelValue: x.value,
				"onUpdate:modelValue": r[2] ||= (e) => x.value = e,
				items: T,
				label: "Подготовка списка"
			}, null, 8, ["modelValue"]),
			s(c(m), {
				count: b.value.length,
				onClear: r[3] ||= (e) => b.value = []
			}, {
				default: i(() => [s(c(f), {
					type: "button",
					size: "sm",
					disabled: x.value.length !== T.length,
					onClick: k
				}, {
					default: i(() => [...r[4] ||= [e("Назначить обслуживание", -1)]]),
					_: 1
				}, 8, ["disabled"])]),
				_: 1
			}, 8, ["count"]),
			S.value ? (u(), a("p", v, t(S.value), 1)) : o("v-if", !0)
		]));
	}
});
export { y as default };
