import { $ as e, Cn as t, Ct as n, Lt as r, V as i, X as a, et as o, nn as s, nt as c, q as l, xt as u } from "./PopperRoot-B1MCp0uD.js";
import { s as d } from "./runtime-dom.esm-bundler-Dfm4xEXO.js";
import { Ai as f, Di as p, Mi as m, Oi as h, ji as g, ki as _ } from "./isolated-B8xG9IF4.js";
// packages/ui-vue/examples/navigation/navigation-menu.vue?vue&type=script&setup=true&lang.ts
var v = { class: "mgc:flex mgc:min-h-56 mgc:w-full mgc:items-start" }, y = { class: "mgc:grid mgc:w-[22rem] mgc:max-w-full mgc:gap-1 mgc:sm:grid-cols-2" }, b = { class: "mgc:font-medium" }, x = { class: "mgc:text-muted-foreground" }, S = /* @__PURE__ */ c({
	__name: "navigation-menu",
	setup(c) {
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
		return (c, C) => (u(), a("div", v, [o(s(m), null, {
			default: r(() => [o(s(f), null, {
				default: r(() => [o(s(h), null, {
					default: r(() => [o(s(g), null, {
						default: r(() => [...C[2] ||= [e("Отчёты", -1)]]),
						_: 1
					}), o(s(p), null, {
						default: r(() => [l("ul", y, [(u(), a(i, null, n(S, (e) => l("li", { key: e.title }, [o(s(_), {
							href: "#",
							class: "mgc:flex-col mgc:items-start mgc:gap-0.5",
							onClick: C[0] ||= d(() => {}, ["prevent"])
						}, {
							default: r(() => [l("span", b, t(e.title), 1), l("span", x, t(e.text), 1)]),
							_: 2
						}, 1024)])), 64))])]),
						_: 1
					})]),
					_: 1
				}), o(s(h), null, {
					default: r(() => [o(s(_), {
						href: "#",
						onClick: C[1] ||= d(() => {}, ["prevent"])
					}, {
						default: r(() => [...C[3] ||= [e("Справочники", -1)]]),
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
