import { $ as e, J as t, Lt as n, et as r, nn as i, nt as a, q as o, xt as s } from "./PopperRoot-B1MCp0uD.js";
import { $ as c, D as l, E as u, G as d, J as f, O as p, Q as m, X as h, Y as g, Z as _, aa as v, et as y, io as b, k as x } from "./isolated-CwRmNRyr.js";
// packages/ui-vue/examples/cards/card.vue?vue&type=script&setup=true&lang.ts
var S = { class: "mgc:flex mgc:items-center mgc:justify-between mgc:gap-2" }, C = /* @__PURE__ */ a({
	__name: "card",
	setup(a) {
		return (a, C) => (s(), t(i(f), { class: "mgc:w-full mgc:max-w-md" }, {
			default: n(() => [
				r(i(c), null, {
					default: n(() => [
						r(i(y), null, {
							default: n(() => [...C[0] ||= [e("Пресс П-400", -1)]]),
							_: 1
						}),
						r(i(_), null, {
							default: n(() => [...C[1] ||= [e("Прессовый цех · инв. ПР-0042", -1)]]),
							_: 1
						}),
						r(i(g), null, {
							default: n(() => [r(i(b), { status: "in_progress" })]),
							_: 1
						})
					]),
					_: 1
				}),
				r(i(h), { class: "mgc:flex mgc:flex-col mgc:gap-4" }, {
					default: n(() => [r(i(v), {
						value: 64,
						label: "Выполнение ППР",
						"show-value": ""
					}), o("div", S, [C[5] ||= o("span", { class: "mgc:text-sm mgc:text-muted-foreground" }, "Исполнители", -1), r(i(p), null, {
						default: n(() => [
							r(i(u), null, {
								default: n(() => [r(i(l), null, {
									default: n(() => [...C[2] ||= [e("ИИ", -1)]]),
									_: 1
								})]),
								_: 1
							}),
							r(i(u), null, {
								default: n(() => [r(i(l), null, {
									default: n(() => [...C[3] ||= [e("ПП", -1)]]),
									_: 1
								})]),
								_: 1
							}),
							r(i(x), null, {
								default: n(() => [...C[4] ||= [e("+2", -1)]]),
								_: 1
							})
						]),
						_: 1
					})])]),
					_: 1
				}),
				r(i(m), { class: "mgc:justify-end" }, {
					default: n(() => [r(i(d), { variant: "outline" }, {
						default: n(() => [...C[6] ||= [e("Открыть карточку", -1)]]),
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
