import { $ as e, Ft as t, Kt as n, Q as r, X as i, bt as a, en as o, q as s, tt as c, xn as l } from "./PopperRoot-DIwaw-Cj.js";
import { B as u, G as d, Kt as f, L as p, V as m, W as h, ia as g, z as _ } from "./isolated-S2RZvPgx.js";
// packages/ui-vue/examples/widgets/board.vue?vue&type=script&setup=true&lang.ts
var v = { class: "mgc:flex mgc:w-full mgc:flex-col mgc:gap-4" }, y = /* @__PURE__ */ c({
	__name: "board",
	setup(c) {
		let y = n(!1), b = n([
			{
				id: "w1",
				type: "Выпуск за смену",
				size: 1
			},
			{
				id: "w2",
				type: "Простои",
				size: 1
			},
			{
				id: "w3",
				type: "OEE",
				size: 1
			},
			{
				id: "w4",
				type: "Заявки",
				size: 3
			}
		]), x = (e) => e.type;
		return (n, c) => (a(), i("div", v, [s("div", null, [e(o(p), {
			variant: y.value ? "default" : "outline",
			"aria-pressed": y.value,
			onClick: c[0] ||= (e) => y.value = !y.value
		}, {
			default: t(() => [r(l(y.value ? "Готово" : "Настроить дашборд"), 1)]),
			_: 1
		}, 8, ["variant", "aria-pressed"])]), e(o(g), {
			modelValue: b.value,
			"onUpdate:modelValue": c[1] ||= (e) => b.value = e,
			editing: y.value,
			"get-label": x
		}, {
			default: t(({ item: n }) => [e(o(_), { class: "mgc:h-full" }, {
				default: t(() => [e(o(h), null, {
					default: t(() => [e(o(d), null, {
						default: t(() => [r(l(n.type), 1)]),
						_: 2
					}, 1024), e(o(u), null, {
						default: t(() => [e(o(f))]),
						_: 1
					})]),
					_: 2
				}, 1024), e(o(m), { class: "mgc:text-sm mgc:text-muted-foreground" }, {
					default: t(() => [r("Виджет шириной " + l(n.size), 1)]),
					_: 2
				}, 1024)]),
				_: 2
			}, 1024)]),
			_: 1
		}, 8, ["modelValue", "editing"])]));
	}
});
export { y as default };
