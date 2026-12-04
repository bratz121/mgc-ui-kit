import { $ as e, Cn as t, Jt as n, Lt as r, X as i, et as a, nn as o, nt as s, q as c, xt as l } from "./PopperRoot-B1MCp0uD.js";
import { G as u, Va as d, Yn as f, _t as p, gt as m, vt as h } from "./isolated-_j-c-Yq-.js";
// packages/ui-vue/examples/selection/disclosure.vue?vue&type=script&setup=true&lang.ts
var g = { class: "mgc:grid mgc:w-full mgc:gap-6 mgc:md:grid-cols-2" }, _ = { class: "mgc:flex mgc:gap-3 mgc:border-b mgc:py-1.5 mgc:text-sm" }, v = { class: "mgc:font-mono mgc:text-muted-foreground mgc:tabular-nums" }, y = { class: "mgc:flex mgc:flex-col mgc:gap-4" }, b = /* @__PURE__ */ s({
	__name: "disclosure",
	setup(s) {
		let b = n(!1), x = Array.from({ length: 8 }, (e, t) => ({
			time: `${8 + t}:15`,
			text: t % 2 ? "Остановка: смена оснастки" : "Пуск линии"
		}));
		return (n, s) => (l(), i("div", g, [a(o(d), {
			items: o(x),
			initial: 3,
			step: 3
		}, {
			item: r(({ item: n }) => [c("div", _, [c("span", v, t(n.time), 1), e(t(n.text), 1)])]),
			_: 1
		}, 8, ["items"]), c("div", y, [a(o(f), { lines: 2 }, {
			default: r(() => [...s[1] ||= [e(" Пресс остановлен для замены уплотнений гидроцилиндра. Обнаружена течь масла в районе штока, уровень масла снизился на 12 %. После ремонта нужны проверка давления и пробный цикл, результаты запишите в журнал. ", -1)]]),
			_: 1
		}), a(o(m), {
			open: b.value,
			"onUpdate:open": s[0] ||= (e) => b.value = e
		}, {
			default: r(() => [a(o(h), { "as-child": "" }, {
				default: r(() => [a(o(u), {
					variant: "outline",
					size: "sm"
				}, {
					default: r(() => [e(t(b.value ? "Скрыть параметры" : "Показать параметры"), 1)]),
					_: 1
				})]),
				_: 1
			}), a(o(p), { class: "mgc:pt-3 mgc:text-sm mgc:text-muted-foreground" }, {
				default: r(() => [...s[2] ||= [e("Давление 160 бар, температура масла 45 °C", -1)]]),
				_: 1
			})]),
			_: 1
		}, 8, ["open"])])]));
	}
});
export { b as default };
