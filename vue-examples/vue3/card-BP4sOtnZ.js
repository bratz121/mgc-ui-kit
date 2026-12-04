import { $ as e, J as t, Lt as n, et as r, nn as i, nt as a, q as o, xt as s } from "./PopperRoot-B1MCp0uD.js";
import { $ as c, $a as l, D as u, E as d, G as f, J as p, O as m, Q as h, X as g, Y as _, Z as v, et as y, k as b, ta as x } from "./isolated-_j-c-Yq-.js";
// packages/ui-vue/examples/cards/card.vue?vue&type=script&setup=true&lang.ts
var S = { class: "mgc:flex mgc:items-center mgc:justify-between mgc:gap-2" }, C = /* @__PURE__ */ a({
	__name: "card",
	setup(a) {
		return (a, C) => (s(), t(i(p), { class: "mgc:w-full mgc:max-w-md" }, {
			default: n(() => [
				r(i(c), null, {
					default: n(() => [
						r(i(y), null, {
							default: n(() => [...C[0] ||= [e("Пресс П-400", -1)]]),
							_: 1
						}),
						r(i(v), null, {
							default: n(() => [...C[1] ||= [e("Прессовый цех · инв. ПР-0042", -1)]]),
							_: 1
						}),
						r(i(_), null, {
							default: n(() => [r(i(l), { status: "in_progress" })]),
							_: 1
						})
					]),
					_: 1
				}),
				r(i(g), { class: "mgc:flex mgc:flex-col mgc:gap-4" }, {
					default: n(() => [r(i(x), {
						value: 64,
						label: "Выполнение ППР",
						"show-value": ""
					}), o("div", S, [C[5] ||= o("span", { class: "mgc:text-sm mgc:text-muted-foreground" }, "Исполнители", -1), r(i(m), null, {
						default: n(() => [
							r(i(d), null, {
								default: n(() => [r(i(u), null, {
									default: n(() => [...C[2] ||= [e("ИИ", -1)]]),
									_: 1
								})]),
								_: 1
							}),
							r(i(d), null, {
								default: n(() => [r(i(u), null, {
									default: n(() => [...C[3] ||= [e("ПП", -1)]]),
									_: 1
								})]),
								_: 1
							}),
							r(i(b), null, {
								default: n(() => [...C[4] ||= [e("+2", -1)]]),
								_: 1
							})
						]),
						_: 1
					})])]),
					_: 1
				}),
				r(i(h), { class: "mgc:justify-end" }, {
					default: n(() => [r(i(f), { variant: "outline" }, {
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
