import { $ as e, It as t, Q as n, Sn as r, St as i, V as a, X as o, bt as s, q as c, tn as l, tt as u } from "./PopperRoot-C2lkHtXO.js";
import { o as d } from "./runtime-dom.esm-bundler-C0Eey8YY.js";
import { Fr as f, Ir as p, Mr as m, Nr as h, Pr as g, jr as _ } from "./isolated-Bg_zYGkT.js";
// packages/ui-vue/examples/navigation/navigation-menu.vue?vue&type=script&setup=true&lang.ts
var v = { class: "mgc:flex mgc:min-h-56 mgc:w-full mgc:items-start" }, y = { class: "mgc:grid mgc:w-[22rem] mgc:max-w-full mgc:gap-1 mgc:sm:grid-cols-2" }, b = { class: "mgc:font-medium" }, x = { class: "mgc:text-muted-foreground" }, S = /* @__PURE__ */ u({
	__name: "navigation-menu",
	setup(u) {
		let S = [
			{
				title: "Выпуск",
				text: "План и факт по линиям"
			},
			{
				title: "Простои",
				text: "Причины и длительность"
			},
			{
				title: "Качество",
				text: "Брак по участкам"
			},
			{
				title: "OEE",
				text: "Загрузка оборудования"
			}
		];
		return (u, C) => (s(), o("div", v, [e(l(p), null, {
			default: t(() => [e(l(g), null, {
				default: t(() => [e(l(m), null, {
					default: t(() => [e(l(f), null, {
						default: t(() => [...C[2] ||= [n("Отчёты", -1)]]),
						_: 1
					}), e(l(_), null, {
						default: t(() => [c("ul", y, [(s(), o(a, null, i(S, (n) => c("li", { key: n.title }, [e(l(h), {
							href: "#",
							class: "mgc:flex-col mgc:items-start mgc:gap-0.5",
							onClick: C[0] ||= d(() => {}, ["prevent"])
						}, {
							default: t(() => [c("span", b, r(n.title), 1), c("span", x, r(n.text), 1)]),
							_: 2
						}, 1024)])), 64))])]),
						_: 1
					})]),
					_: 1
				}), e(l(m), null, {
					default: t(() => [e(l(h), {
						href: "#",
						onClick: C[1] ||= d(() => {}, ["prevent"])
					}, {
						default: t(() => [...C[3] ||= [n("Справочники", -1)]]),
						_: 1
					})]),
					_: 1
				})]),
				_: 1
			})]),
			_: 1
		})]));
	}
});
export { S as default };
