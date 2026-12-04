import { $ as e, K as t, Lt as n, X as r, Zt as i, et as a, nn as o, nt as s, xt as c } from "./PopperRoot-B1MCp0uD.js";
import { G as l, Jo as u, Ko as d, Mi as f, Po as p, Uo as m, vo as h } from "./isolated-CnIcWZmI.js";
// packages/ui-vue/examples/form-studio/schedule.vue?vue&type=script&setup=true&lang.ts
var g = { class: "mgc:grid mgc:w-full mgc:min-w-0 mgc:gap-3" }, _ = /* @__PURE__ */ s({
	__name: "schedule",
	setup(s) {
		let { value: _, canUndo: v, canRedo: y, push: b, undo: x, redo: S } = u({
			rule: {
				frequency: "weekly",
				interval: 1,
				days: [2, 4]
			},
			bands: [{
				id: "am",
				label: "Обход",
				start: "08:00",
				end: "09:00"
			}, {
				id: "pm",
				label: "Замеры",
				start: "10:00",
				end: "10:40"
			}]
		}), C = i(null), w = t(() => !d(_.value.bands).size && (_.value.rule.frequency === "once" || !!m(_.value.rule))), T = 1;
		function E(e) {
			b((t) => ({
				...t,
				rule: e
			}));
		}
		function D(e) {
			b((t) => ({
				...t,
				bands: e
			}));
		}
		function O() {
			let e = "window-" + T++;
			D([..._.value.bands, {
				id: e,
				label: "",
				start: "11:00",
				end: "11:30"
			}]);
		}
		return (t, i) => (c(), r("div", g, [
			a(o(p), {
				"can-undo": o(v),
				"can-redo": o(y),
				status: C.value === o(_) ? "План зафиксирован" : C.value ? "Есть изменения после сохранения" : void 0,
				onUndo: o(x),
				onRedo: o(S)
			}, null, 8, [
				"can-undo",
				"can-redo",
				"status",
				"onUndo",
				"onRedo"
			]),
			a(o(f), {
				"model-value": o(_).rule,
				"onUpdate:modelValue": E
			}, null, 8, ["model-value"]),
			a(o(h), {
				"model-value": o(_).bands,
				"onUpdate:modelValue": D,
				onAdd: O
			}, null, 8, ["model-value"]),
			a(o(l), {
				type: "button",
				size: "sm",
				disabled: !w.value,
				class: "mgc:justify-self-start",
				onClick: i[0] ||= (e) => C.value = o(_)
			}, {
				default: n(() => [...i[1] ||= [e("Зафиксировать план", -1)]]),
				_: 1
			}, 8, ["disabled"])
		]));
	}
});
export { _ as default };
