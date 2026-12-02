import { $ as e, It as t, Q as n, Sn as r, X as i, bt as a, q as o, qt as s, tn as c, tt as l } from "./PopperRoot-C2lkHtXO.js";
import { B as u, G as d, L as f, V as p, W as m, Yt as h, ba as g, z as _ } from "./isolated-Bg_zYGkT.js";
// packages/ui-vue/examples/widgets/board.vue?vue&type=script&setup=true&lang.ts
var v = { class: "mgc:flex mgc:w-full mgc:flex-col mgc:gap-4" }, y = /* @__PURE__ */ l({
	__name: "board",
	setup(l) {
		let y = s(!1), b = s([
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
		return (s, l) => (a(), i("div", v, [o("div", null, [e(c(f), {
			variant: y.value ? "default" : "outline",
			"aria-pressed": y.value,
			onClick: l[0] ||= (e) => y.value = !y.value
		}, {
			default: t(() => [n(r(y.value ? "Готово" : "Настроить дашборд"), 1)]),
			_: 1
		}, 8, ["variant", "aria-pressed"])]), e(c(g), {
			modelValue: b.value,
			"onUpdate:modelValue": l[1] ||= (e) => b.value = e,
			editing: y.value,
			"get-label": x
		}, {
			default: t(({ item: i }) => [e(c(_), { class: "mgc:h-full" }, {
				default: t(() => [e(c(m), null, {
					default: t(() => [e(c(d), null, {
						default: t(() => [n(r(i.type), 1)]),
						_: 2
					}, 1024), e(c(u), null, {
						default: t(() => [e(c(h))]),
						_: 1
					})]),
					_: 2
				}, 1024), e(c(p), { class: "mgc:text-sm mgc:text-muted-foreground" }, {
					default: t(() => [n("Виджет шириной " + r(i.size), 1)]),
					_: 2
				}, 1024)]),
				_: 2
			}, 1024)]),
			_: 1
		}, 8, ["modelValue", "editing"])]));
	}
});
export { y as default };
