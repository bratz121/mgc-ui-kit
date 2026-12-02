import { $ as e, Cn as t, Jt as n, Lt as r, Rt as i, X as a, et as o, nn as s, nt as c, q as l, xt as u } from "./PopperRoot-B1MCp0uD.js";
import { n as d } from "./runtime-dom.esm-bundler-Dfm4xEXO.js";
import { Mo as f, Ro as p, ho as m, zr as h } from "./isolated-CyEpcHjm.js";
// packages/ui-vue/examples/inspection-bench/views.vue?vue&type=script&setup=true&lang.ts
var g = { class: "mgc:grid mgc:w-full mgc:min-w-0 mgc:gap-4 mgc:lg:grid-cols-2" }, _ = { class: "mgc:grid mgc:min-w-0 mgc:content-start mgc:gap-2" }, v = { class: "mgc:flex mgc:items-center mgc:gap-2 mgc:text-sm" }, y = { class: "mgc:grid mgc:min-w-0 mgc:content-start mgc:gap-2" }, b = { class: "mgc:text-sm" }, x = /* @__PURE__ */ c({
	__name: "views",
	setup(c) {
		let x = n([]), S = [{
			id: "l1",
			label: "Линия А",
			cells: ["Активна"],
			children: [{
				id: "n1",
				label: "Шлюз Север",
				cells: ["В норме"]
			}, {
				id: "n2",
				label: "Шлюз Юг",
				cells: ["Недоступен"]
			}]
		}], C = Array.from({ length: 1e3 }, (e, t) => ({
			id: String(t + 1),
			label: "Запись № " + (t + 1)
		})), w = (e) => e.id, T = n(!1);
		return (n, c) => (u(), a("div", g, [l("div", _, [
			l("label", v, [i(l("input", {
				"onUpdate:modelValue": c[0] ||= (e) => T.value = e,
				type: "checkbox",
				class: "mgc:size-4 mgc:accent-primary"
			}, null, 512), [[d, T.value]]), c[2] ||= e("Только изменения", -1)]),
			o(s(m), {
				before: "Статус: в норме",
				after: "Статус: недоступен",
				"changes-only": T.value
			}, null, 8, ["changes-only"]),
			o(s(h), { value: {
				site: "Цех 4",
				readings: [184, 31],
				ready: !1
			} })
		]), l("div", y, [o(s(f), {
			expanded: x.value,
			"onUpdate:expanded": c[1] ||= (e) => x.value = e,
			columns: ["Состояние"],
			rows: S
		}, null, 8, ["expanded"]), o(s(p), {
			items: s(C),
			"get-key": w,
			label: "Виртуальный архив"
		}, {
			default: r(({ item: e }) => [l("span", b, t(e.label), 1)]),
			_: 1
		}, 8, ["items"])])]));
	}
});
export { x as default };
