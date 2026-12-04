import { $ as e, Cn as t, Jt as n, Lt as r, X as i, et as a, nn as o, nt as s, q as c, xt as l } from "./PopperRoot-B1MCp0uD.js";
import { $ as u, Bo as d, G as f, J as p, X as m, Y as h, et as g, yn as _ } from "./isolated-CnIcWZmI.js";
// packages/ui-vue/examples/widgets/board.vue?vue&type=script&setup=true&lang.ts
var v = { class: "mgc:flex mgc:w-full mgc:flex-col mgc:gap-4" }, y = /* @__PURE__ */ s({
	__name: "board",
	setup(s) {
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
		return (n, s) => (l(), i("div", v, [c("div", null, [a(o(f), {
			variant: y.value ? "default" : "outline",
			"aria-pressed": y.value,
			onClick: s[0] ||= (e) => y.value = !y.value
		}, {
			default: r(() => [e(t(y.value ? "Готово" : "Настроить дашборд"), 1)]),
			_: 1
		}, 8, ["variant", "aria-pressed"])]), a(o(d), {
			modelValue: b.value,
			"onUpdate:modelValue": s[1] ||= (e) => b.value = e,
			editing: y.value,
			"get-label": x
		}, {
			default: r(({ item: n }) => [a(o(p), { class: "mgc:h-full" }, {
				default: r(() => [a(o(u), null, {
					default: r(() => [a(o(g), null, {
						default: r(() => [e(t(n.type), 1)]),
						_: 2
					}, 1024), a(o(h), null, {
						default: r(() => [a(o(_))]),
						_: 1
					})]),
					_: 2
				}, 1024), a(o(m), { class: "mgc:text-sm mgc:text-muted-foreground" }, {
					default: r(() => [e("Виджет шириной " + t(n.size), 1)]),
					_: 2
				}, 1024)]),
				_: 2
			}, 1024)]),
			_: 1
		}, 8, ["modelValue", "editing"])]));
	}
});
export { y as default };
