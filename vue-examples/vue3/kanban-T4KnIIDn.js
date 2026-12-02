import { $ as e, It as t, Sn as n, X as r, bt as i, q as a, qt as o, tn as s, tt as c } from "./PopperRoot-C2lkHtXO.js";
import { Yt as l, or as u } from "./isolated-Bg_zYGkT.js";
// packages/ui-vue/examples/widgets/kanban.vue?vue&type=script&setup=true&lang.ts
var d = { class: "mgc:w-full" }, f = { class: "mgc:flex mgc:items-center mgc:gap-2 mgc:rounded-lg mgc:border mgc:bg-card mgc:p-3 mgc:text-sm mgc:shadow-xs" }, p = { class: "mgc:flex-1 mgc:font-medium" }, m = /* @__PURE__ */ c({
	__name: "kanban",
	setup(c) {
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
		], h = o([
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
		return (o, c) => (i(), r("div", d, [e(s(u), {
			modelValue: h.value,
			"onUpdate:modelValue": c[0] ||= (e) => h.value = e,
			columns: m,
			"get-label": g
		}, {
			default: t(({ item: t }) => [a("div", f, [a("span", p, n(t.title), 1), e(s(l), { class: "mgc:-my-1 mgc:-mr-1" })])]),
			_: 1
		}, 8, ["modelValue"])]));
	}
});
export { m as default };
