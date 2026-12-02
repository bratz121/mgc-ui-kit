import { It as e, J as t, Sn as n, bt as r, q as i, qt as a, tn as o, tt as s } from "./PopperRoot-C2lkHtXO.js";
import { Ri as c } from "./isolated-Bg_zYGkT.js";
// packages/ui-vue/examples/widgets/list.vue?vue&type=script&setup=true&lang.ts
var l = { class: "mgc:w-6 mgc:text-sm mgc:text-muted-foreground mgc:tabular-nums" }, u = { class: "mgc:flex-1 mgc:text-sm mgc:font-medium" }, d = { class: "mgc:text-sm mgc:text-muted-foreground mgc:tabular-nums" }, f = /* @__PURE__ */ s({
	__name: "list",
	setup(s) {
		let f = a([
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
		return (a, s) => (r(), t(o(c), {
			modelValue: f.value,
			"onUpdate:modelValue": s[0] ||= (e) => f.value = e,
			"get-label": p,
			class: "mgc:w-full mgc:max-w-lg"
		}, {
			default: e(({ item: e, index: t }) => [
				i("span", l, n(t + 1), 1),
				i("span", u, n(e.name), 1),
				i("span", d, n(e.time), 1)
			]),
			_: 1
		}, 8, ["modelValue"]));
	}
});
export { f as default };
