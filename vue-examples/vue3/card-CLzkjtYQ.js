import { $ as e, Ft as t, J as n, Q as r, bt as i, en as a, q as o, tt as s } from "./PopperRoot-DIwaw-Cj.js";
import { B as c, C as l, G as u, H as d, L as f, Mi as p, S as m, U as h, V as g, W as _, Xr as v, w as y, x as b, z as x } from "./isolated-CWv4uJsU.js";
// packages/ui-vue/examples/cards/card.vue?vue&type=script&setup=true&lang.ts
var S = { class: "mgc:flex mgc:items-center mgc:justify-between mgc:gap-2" }, C = /* @__PURE__ */ s({
	__name: "card",
	setup(s) {
		return (s, C) => (i(), n(a(x), { class: "mgc:w-full mgc:max-w-md" }, {
			default: t(() => [
				e(a(_), null, {
					default: t(() => [
						e(a(u), null, {
							default: t(() => [...C[0] ||= [r("Пресс П-400", -1)]]),
							_: 1
						}),
						e(a(d), null, {
							default: t(() => [...C[1] ||= [r("Прессовый цех · инв. ПР-0042", -1)]]),
							_: 1
						}),
						e(a(c), null, {
							default: t(() => [e(a(p), { status: "in_progress" })]),
							_: 1
						})
					]),
					_: 1
				}),
				e(a(g), { class: "mgc:flex mgc:flex-col mgc:gap-4" }, {
					default: t(() => [e(a(v), {
						value: 64,
						label: "Выполнение ППР",
						"show-value": ""
					}), o("div", S, [C[5] ||= o("span", { class: "mgc:text-sm mgc:text-muted-foreground" }, "Исполнители", -1), e(a(l), null, {
						default: t(() => [
							e(a(b), null, {
								default: t(() => [e(a(m), null, {
									default: t(() => [...C[2] ||= [r("ИИ", -1)]]),
									_: 1
								})]),
								_: 1
							}),
							e(a(b), null, {
								default: t(() => [e(a(m), null, {
									default: t(() => [...C[3] ||= [r("ПП", -1)]]),
									_: 1
								})]),
								_: 1
							}),
							e(a(y), null, {
								default: t(() => [...C[4] ||= [r("+2", -1)]]),
								_: 1
							})
						]),
						_: 1
					})])]),
					_: 1
				}),
				e(a(h), { class: "mgc:justify-end" }, {
					default: t(() => [e(a(f), { variant: "outline" }, {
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
