import { Ft as e, J as t, Kt as n, bt as r, en as i, q as a, tt as o, xn as s } from "./PopperRoot-DIwaw-Cj.js";
import { ki as c } from "./isolated-S2RZvPgx.js";
// packages/ui-vue/examples/widgets/list.vue?vue&type=script&setup=true&lang.ts
var l = { class: "mgc:w-6 mgc:text-sm mgc:text-muted-foreground mgc:tabular-nums" }, u = { class: "mgc:flex-1 mgc:text-sm mgc:font-medium" }, d = { class: "mgc:text-sm mgc:text-muted-foreground mgc:tabular-nums" }, f = /* @__PURE__ */ o({
	__name: "list",
	setup(o) {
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
		return (n, o) => (r(), t(i(c), {
			modelValue: f.value,
			"onUpdate:modelValue": o[0] ||= (e) => f.value = e,
			"get-label": p,
			class: "mgc:w-full mgc:max-w-lg"
		}, {
			default: e(({ item: e, index: t }) => [
				a("span", l, s(t + 1), 1),
				a("span", u, s(e.name), 1),
				a("span", d, s(e.time), 1)
			]),
			_: 1
		}, 8, ["modelValue"]));
	}
});
export { f as default };
