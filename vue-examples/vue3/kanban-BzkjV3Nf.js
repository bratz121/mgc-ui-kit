import { $ as e, Ft as t, Kt as n, X as r, bt as i, en as a, q as o, tt as s, xn as c } from "./PopperRoot-DIwaw-Cj.js";
import { $n as l, Kt as u } from "./isolated-S2RZvPgx.js";
// packages/ui-vue/examples/widgets/kanban.vue?vue&type=script&setup=true&lang.ts
var d = { class: "mgc:w-full" }, f = { class: "mgc:flex mgc:items-center mgc:gap-2 mgc:rounded-lg mgc:border mgc:bg-card mgc:p-3 mgc:text-sm mgc:shadow-xs" }, p = { class: "mgc:flex-1 mgc:font-medium" }, m = /* @__PURE__ */ s({
	__name: "kanban",
	setup(s) {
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
		], h = n([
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
		return (n, s) => (i(), r("div", d, [e(a(l), {
			modelValue: h.value,
			"onUpdate:modelValue": s[0] ||= (e) => h.value = e,
			columns: m,
			"get-label": g
		}, {
			default: t(({ item: t }) => [o("div", f, [o("span", p, c(t.title), 1), e(a(u), { class: "mgc:-my-1 mgc:-mr-1" })])]),
			_: 1
		}, 8, ["modelValue"])]));
	}
});
export { m as default };
