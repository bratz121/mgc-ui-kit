import { Jt as e, K as t, Lt as n, X as r, et as i, nn as a, nt as o, q as s, xt as c } from "./PopperRoot-B1MCp0uD.js";
import { Ar as l, ua as u, vr as d, yt as f } from "./isolated-CyEpcHjm.js";
// packages/ui-vue/examples/form-studio/annotations.vue?vue&type=script&setup=true&lang.ts
var p = { class: "mgc:grid mgc:w-full mgc:min-w-0 mgc:gap-4 mgc:lg:grid-cols-2" }, m = { class: "mgc:grid mgc:min-w-0 mgc:gap-3" }, h = /* @__PURE__ */ o({
	__name: "annotations",
	setup(o) {
		let h = e("center"), g = e([{
			id: "center",
			label: "Привод",
			x: 50,
			y: 45
		}, {
			id: "meter",
			label: "Датчик",
			x: 75,
			y: 65
		}]), _ = [
			{
				label: "Сталь",
				value: "#365BA1"
			},
			{
				label: "Охра",
				value: "#92601C"
			},
			{
				label: "Зелёный",
				value: "#367349"
			}
		], v = t({
			get: () => g.value.find((e) => e.id === h.value)?.color ?? "#365BA1",
			set: (e) => {
				g.value = g.value.map((t) => t.id === h.value ? {
					...t,
					color: e
				} : t);
			}
		}), y = 1;
		function b(e) {
			let t = "mark-" + y++;
			g.value = [...g.value, {
				...e,
				id: t,
				label: "Метка " + y,
				color: v.value
			}], h.value = t;
		}
		function x(e) {
			g.value = g.value.filter((t) => t.id !== e), h.value === e && (h.value = g.value[0]?.id ?? null);
		}
		let S = e([{
			id: "first",
			name: "Осмотреть привод"
		}]);
		function C(e, t) {
			S.value = S.value.map((n) => n.id === e ? {
				...n,
				name: String(t ?? "")
			} : n);
		}
		function w() {
			S.value = [...S.value, {
				id: "work-" + y++,
				name: ""
			}];
		}
		return (e, t) => (c(), r("div", p, [s("div", m, [i(a(d), {
			modelValue: h.value,
			"onUpdate:modelValue": t[0] ||= (e) => h.value = e,
			items: g.value,
			editable: "",
			onAdd: b,
			onRemove: x
		}, {
			default: n(() => [...t[3] ||= [s("svg", {
				viewBox: "0 0 600 180",
				preserveAspectRatio: "none",
				class: "mgc:h-full mgc:w-full mgc:text-muted-foreground",
				fill: "none",
				stroke: "currentColor",
				"aria-hidden": "true"
			}, [
				s("rect", {
					x: "80",
					y: "55",
					width: "210",
					height: "72",
					rx: "12"
				}),
				s("rect", {
					x: "330",
					y: "65",
					width: "140",
					height: "54",
					rx: "9"
				}),
				s("path", {
					d: "M100 92H500 M285 55V127 M430 65V119",
					"stroke-dasharray": "5 5"
				})
			], -1)]]),
			_: 1
		}, 8, ["modelValue", "items"]), i(a(f), {
			modelValue: v.value,
			"onUpdate:modelValue": t[1] ||= (e) => v.value = e,
			label: "Цвет выбранной отметки",
			swatches: _,
			disabled: !h.value
		}, null, 8, ["modelValue", "disabled"])]), i(a(u), {
			modelValue: S.value,
			"onUpdate:modelValue": t[2] ||= (e) => S.value = e,
			minimum: 1,
			maximum: 5,
			label: "Работы по схеме",
			onAdd: w
		}, {
			default: n(({ item: e, index: t }) => [i(a(l), {
				"aria-label": "Работа " + (t + 1),
				"model-value": e.name,
				"onUpdate:modelValue": (t) => C(e.id, t)
			}, null, 8, [
				"aria-label",
				"model-value",
				"onUpdate:modelValue"
			])]),
			_: 1
		}, 8, ["modelValue"])]));
	}
});
export { h as default };
