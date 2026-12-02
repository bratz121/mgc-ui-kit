import { Cn as e, J as t, Jt as n, Lt as r, nn as i, nt as a, q as o, xt as s } from "./PopperRoot-B1MCp0uD.js";
import { Ya as c } from "./isolated-CyEpcHjm.js";
// packages/ui-vue/examples/widgets/list.vue?vue&type=script&setup=true&lang.ts
var l = { class: "mgc:w-6 mgc:text-sm mgc:text-muted-foreground mgc:tabular-nums" }, u = { class: "mgc:flex-1 mgc:text-sm mgc:font-medium" }, d = { class: "mgc:text-sm mgc:text-muted-foreground mgc:tabular-nums" }, f = /* @__PURE__ */ a({
	__name: "list",
	setup(a) {
		let f = n([
			{
				id: "cut",
				name: "Резка",
				time: "12 мин"
			},
			{
				id: "bend",
				name: "Гибка",
				time: "8 мин"
			},
			{
				id: "weld",
				name: "Сварка",
				time: "25 мин"
			},
			{
				id: "paint",
				name: "Окраска",
				time: "40 мин"
			}
		]), p = (e) => e.name;
		return (n, a) => (s(), t(i(c), {
			modelValue: f.value,
			"onUpdate:modelValue": a[0] ||= (e) => f.value = e,
			"get-label": p,
			class: "mgc:w-full mgc:max-w-lg"
		}, {
			default: r(({ item: t, index: n }) => [
				o("span", l, e(n + 1), 1),
				o("span", u, e(t.name), 1),
				o("span", d, e(t.time), 1)
			]),
			_: 1
		}, 8, ["modelValue"]));
	}
});
export { f as default };
