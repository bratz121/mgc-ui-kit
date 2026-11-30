import { $ as e, Ft as t, Kt as n, Q as r, X as i, bt as a, en as o, q as s, tt as c, xn as l } from "./PopperRoot-DIwaw-Cj.js";
import { L as u, at as d, it as f, rt as p, wi as m, yn as h } from "./isolated-CWv4uJsU.js";
// packages/ui-vue/examples/selection/disclosure.vue?vue&type=script&setup=true&lang.ts
var g = { class: "mgc:grid mgc:w-full mgc:gap-6 mgc:md:grid-cols-2" }, _ = { class: "mgc:flex mgc:gap-3 mgc:border-b mgc:py-1.5 mgc:text-sm" }, v = { class: "mgc:font-mono mgc:text-muted-foreground mgc:tabular-nums" }, y = { class: "mgc:flex mgc:flex-col mgc:gap-4" }, b = /* @__PURE__ */ c({
	__name: "disclosure",
	setup(c) {
		let b = n(!1), x = Array.from({ length: 8 }, (e, t) => ({
			time: `${8 + t}:15`,
			text: t % 2 ? "Остановка: смена оснастки" : "Пуск линии"
		}));
		return (n, c) => (a(), i("div", g, [e(o(m), {
			items: o(x),
			initial: 3,
			step: 3
		}, {
			item: t(({ item: e }) => [s("div", _, [s("span", v, l(e.time), 1), r(l(e.text), 1)])]),
			_: 1
		}, 8, ["items"]), s("div", y, [e(o(h), { lines: 2 }, {
			default: t(() => [...c[1] ||= [r(" Пресс остановлен для замены уплотнений гидроцилиндра. Обнаружена течь масла в районе штока, уровень масла снизился на 12 %. После ремонта нужны проверка давления и пробный цикл, результаты запишите в журнал. ", -1)]]),
			_: 1
		}), e(o(p), {
			open: b.value,
			"onUpdate:open": c[0] ||= (e) => b.value = e
		}, {
			default: t(() => [e(o(d), { "as-child": "" }, {
				default: t(() => [e(o(u), {
					variant: "outline",
					size: "sm"
				}, {
					default: t(() => [r(l(b.value ? "Скрыть параметры" : "Показать параметры"), 1)]),
					_: 1
				})]),
				_: 1
			}), e(o(f), { class: "mgc:pt-3 mgc:text-sm mgc:text-muted-foreground" }, {
				default: t(() => [...c[2] ||= [r("Давление 160 бар, температура масла 45 °C", -1)]]),
				_: 1
			})]),
			_: 1
		}, 8, ["open"])])]));
	}
});
export { b as default };
