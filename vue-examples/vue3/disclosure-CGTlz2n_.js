import { $ as e, It as t, Q as n, Sn as r, X as i, bt as a, q as o, qt as s, tn as c, tt as l } from "./PopperRoot-C2lkHtXO.js";
import { Cn as u, L as d, Ni as f, at as p, it as m, rt as h } from "./isolated-Bg_zYGkT.js";
// packages/ui-vue/examples/selection/disclosure.vue?vue&type=script&setup=true&lang.ts
var g = { class: "mgc:grid mgc:w-full mgc:gap-6 mgc:md:grid-cols-2" }, _ = { class: "mgc:flex mgc:gap-3 mgc:border-b mgc:py-1.5 mgc:text-sm" }, v = { class: "mgc:font-mono mgc:text-muted-foreground mgc:tabular-nums" }, y = { class: "mgc:flex mgc:flex-col mgc:gap-4" }, b = /* @__PURE__ */ l({
	__name: "disclosure",
	setup(l) {
		let b = s(!1), x = Array.from({ length: 8 }, (e, t) => ({
			time: `${8 + t}:15`,
			text: t % 2 ? "Остановка: смена оснастки" : "Пуск линии"
		}));
		return (s, l) => (a(), i("div", g, [e(c(f), {
			items: c(x),
			initial: 3,
			step: 3
		}, {
			item: t(({ item: e }) => [o("div", _, [o("span", v, r(e.time), 1), n(r(e.text), 1)])]),
			_: 1
		}, 8, ["items"]), o("div", y, [e(c(u), { lines: 2 }, {
			default: t(() => [...l[1] ||= [n(" Пресс остановлен для замены уплотнений гидроцилиндра. Обнаружена течь масла в районе штока, уровень масла снизился на 12 %. После ремонта нужны проверка давления и пробный цикл, результаты запишите в журнал. ", -1)]]),
			_: 1
		}), e(c(h), {
			open: b.value,
			"onUpdate:open": l[0] ||= (e) => b.value = e
		}, {
			default: t(() => [e(c(p), { "as-child": "" }, {
				default: t(() => [e(c(d), {
					variant: "outline",
					size: "sm"
				}, {
					default: t(() => [n(r(b.value ? "Скрыть параметры" : "Показать параметры"), 1)]),
					_: 1
				})]),
				_: 1
			}), e(c(m), { class: "mgc:pt-3 mgc:text-sm mgc:text-muted-foreground" }, {
				default: t(() => [...l[2] ||= [n("Давление 160 бар, температура масла 45 °C", -1)]]),
				_: 1
			})]),
			_: 1
		}, 8, ["open"])])]));
	}
});
export { b as default };
