import { Cn as e, Jt as t, Lt as n, X as r, et as i, nn as a, nt as o, q as s, xt as c } from "./PopperRoot-B1MCp0uD.js";
import { Br as l, yn as u } from "./isolated-C-c7tuuM.js";
// packages/ui-vue/examples/widgets/kanban.vue?vue&type=script&setup=true&lang.ts
var d = { class: "mgc:w-full" }, f = { class: "mgc:flex mgc:items-center mgc:gap-2 mgc:rounded-lg mgc:border mgc:bg-card mgc:p-3 mgc:text-sm mgc:shadow-xs" }, p = { class: "mgc:flex-1 mgc:font-medium" }, m = /* @__PURE__ */ o({
	__name: "kanban",
	setup(o) {
		let m = [
			{
				id: "new",
				title: "Новые",
				accent: "var(--info)"
			},
			{
				id: "work",
				title: "В работе",
				accent: "var(--warning)"
			},
			{
				id: "done",
				title: "Выполнены",
				accent: "var(--success)"
			}
		], h = t([
			{
				id: "r481",
				column: "new",
				title: "Течь масла"
			},
			{
				id: "r482",
				column: "new",
				title: "Замена датчика"
			},
			{
				id: "r483",
				column: "work",
				title: "Калибровка"
			}
		]), g = (e) => e.title;
		return (t, o) => (c(), r("div", d, [i(a(l), {
			modelValue: h.value,
			"onUpdate:modelValue": o[0] ||= (e) => h.value = e,
			columns: m,
			"get-label": g
		}, {
			default: n(({ item: t }) => [s("div", f, [s("span", p, e(t.title), 1), i(a(u), { class: "mgc:-my-1 mgc:-mr-1" })])]),
			_: 1
		}, 8, ["modelValue"])]));
	}
});
export { m as default };
