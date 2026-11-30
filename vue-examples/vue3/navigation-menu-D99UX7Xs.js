import { $ as e, Ft as t, Q as n, St as r, V as i, X as a, bt as o, en as s, q as c, tt as l, xn as u } from "./PopperRoot-DIwaw-Cj.js";
import { o as d } from "./runtime-dom.esm-bundler-Dhdt28Gn.js";
import { Cr as f, Dr as p, Er as m, Or as h, Tr as g, wr as _ } from "./isolated-CWv4uJsU.js";
// packages/ui-vue/examples/navigation/navigation-menu.vue?vue&type=script&setup=true&lang.ts
var v = { class: "mgc:flex mgc:min-h-56 mgc:w-full mgc:items-start" }, y = { class: "mgc:grid mgc:w-[22rem] mgc:max-w-full mgc:gap-1 mgc:sm:grid-cols-2" }, b = { class: "mgc:font-medium" }, x = { class: "mgc:text-muted-foreground" }, S = /* @__PURE__ */ l({
	__name: "navigation-menu",
	setup(l) {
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
		return (l, C) => (o(), a("div", v, [e(s(h), null, {
			default: t(() => [e(s(m), null, {
				default: t(() => [e(s(_), null, {
					default: t(() => [e(s(p), null, {
						default: t(() => [...C[2] ||= [n("Отчёты", -1)]]),
						_: 1
					}), e(s(f), null, {
						default: t(() => [c("ul", y, [(o(), a(i, null, r(S, (n) => c("li", { key: n.title }, [e(s(g), {
							href: "#",
							class: "mgc:flex-col mgc:items-start mgc:gap-0.5",
							onClick: C[0] ||= d(() => {}, ["prevent"])
						}, {
							default: t(() => [c("span", b, u(n.title), 1), c("span", x, u(n.text), 1)]),
							_: 2
						}, 1024)])), 64))])]),
						_: 1
					})]),
					_: 1
				}), e(s(_), null, {
					default: t(() => [e(s(g), {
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
