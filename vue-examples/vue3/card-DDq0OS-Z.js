import { $ as e, It as t, J as n, Q as r, bt as i, q as a, tn as o, tt as s } from "./PopperRoot-C2lkHtXO.js";
import { B as c, C as l, G as u, H as d, Hi as f, L as p, S as m, U as h, V as g, W as _, ai as v, w as y, x as b, z as x } from "./isolated-Bg_zYGkT.js";
// packages/ui-vue/examples/cards/card.vue?vue&type=script&setup=true&lang.ts
var S = { class: "mgc:flex mgc:items-center mgc:justify-between mgc:gap-2" }, C = /* @__PURE__ */ s({
	__name: "card",
	setup(s) {
		return (s, C) => (i(), n(o(x), { class: "mgc:w-full mgc:max-w-md" }, {
			default: t(() => [
				e(o(_), null, {
					default: t(() => [
						e(o(u), null, {
							default: t(() => [...C[0] ||= [r("Пресс П-400", -1)]]),
							_: 1
						}),
						e(o(d), null, {
							default: t(() => [...C[1] ||= [r("Прессовый цех · инв. ПР-0042", -1)]]),
							_: 1
						}),
						e(o(c), null, {
							default: t(() => [e(o(f), { status: "in_progress" })]),
							_: 1
						})
					]),
					_: 1
				}),
				e(o(g), { class: "mgc:flex mgc:flex-col mgc:gap-4" }, {
					default: t(() => [e(o(v), {
						value: 64,
						label: "Выполнение ППР",
						"show-value": ""
					}), a("div", S, [C[5] ||= a("span", { class: "mgc:text-sm mgc:text-muted-foreground" }, "Исполнители", -1), e(o(l), null, {
						default: t(() => [
							e(o(b), null, {
								default: t(() => [e(o(m), null, {
									default: t(() => [...C[2] ||= [r("ИИ", -1)]]),
									_: 1
								})]),
								_: 1
							}),
							e(o(b), null, {
								default: t(() => [e(o(m), null, {
									default: t(() => [...C[3] ||= [r("ПП", -1)]]),
									_: 1
								})]),
								_: 1
							}),
							e(o(y), null, {
								default: t(() => [...C[4] ||= [r("+2", -1)]]),
								_: 1
							})
						]),
						_: 1
					})])]),
					_: 1
				}),
				e(o(h), { class: "mgc:justify-end" }, {
					default: t(() => [e(o(p), { variant: "outline" }, {
						default: t(() => [...C[6] ||= [r("Открыть карточку", -1)]]),
						_: 1
					})]),
					_: 1
				})
			]),
			_: 1
		}));
	}
});
export { C as default };
