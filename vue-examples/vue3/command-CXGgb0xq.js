import { $ as e, Cn as t, Jt as n, Lt as r, X as i, et as a, nn as o, nt as s, q as c, xt as l } from "./PopperRoot-B1MCp0uD.js";
import { Ft as u, G as d, It as f, Lt as p, Mt as m, Nt as h, Pt as g, Rt as _, zt as v } from "./isolated-CwRmNRyr.js";
// packages/ui-vue/examples/dropdowns/command.vue?vue&type=script&setup=true&lang.ts
var y = { class: "mgc:flex mgc:w-full mgc:flex-col mgc:gap-4" }, b = { class: "mgc:flex mgc:items-center mgc:gap-4" }, x = { class: "mgc:text-sm mgc:text-muted-foreground" }, S = /* @__PURE__ */ s({
	__name: "command",
	setup(s) {
		let S = n(!1), C = n("—");
		function w(e) {
			C.value = e, S.value = !1;
		}
		return (n, s) => (l(), i("div", y, [
			a(o(v), { class: "mgc:max-w-sm mgc:rounded-lg mgc:border" }, {
				default: r(() => [a(o(u), { placeholder: "Раздел или действие" }), a(o(p), null, {
					default: r(() => [
						a(o(h), null, {
							default: r(() => [...s[6] ||= [e("Ничего не найдено", -1)]]),
							_: 1
						}),
						a(o(g), { heading: "Разделы" }, {
							default: r(() => [a(o(f), {
								value: "Заявки",
								onSelect: s[0] ||= (e) => C.value = "Заявки"
							}, {
								default: r(() => [...s[7] ||= [e("Заявки", -1)]]),
								_: 1
							}), a(o(f), {
								value: "Оборудование",
								onSelect: s[1] ||= (e) => C.value = "Оборудование"
							}, {
								default: r(() => [...s[8] ||= [e("Оборудование", -1)]]),
								_: 1
							})]),
							_: 1
						}),
						a(o(_)),
						a(o(g), { heading: "Действия" }, {
							default: r(() => [a(o(f), {
								value: "Создать заявку",
								onSelect: s[2] ||= (e) => C.value = "Создать заявку"
							}, {
								default: r(() => [...s[9] ||= [e("Создать заявку", -1)]]),
								_: 1
							})]),
							_: 1
						})
					]),
					_: 1
				})]),
				_: 1
			}),
			c("div", b, [a(o(d), {
				variant: "outline",
				onClick: s[3] ||= (e) => S.value = !0
			}, {
				default: r(() => [...s[10] ||= [e("Открыть в окне", -1)]]),
				_: 1
			}), c("span", x, "Выбрано: " + t(C.value), 1)]),
			a(o(m), {
				open: S.value,
				"onUpdate:open": s[5] ||= (e) => S.value = e,
				title: "Поиск",
				description: "Разделы и действия"
			}, {
				default: r(() => [a(o(u), { placeholder: "Что найти" }), a(o(p), null, {
					default: r(() => [a(o(h), null, {
						default: r(() => [...s[11] ||= [e("Ничего не найдено", -1)]]),
						_: 1
					}), a(o(g), { heading: "Разделы" }, {
						default: r(() => [a(o(f), {
							value: "Отчёты",
							onSelect: s[4] ||= (e) => w("Отчёты")
						}, {
							default: r(() => [...s[12] ||= [e("Отчёты", -1)]]),
							_: 1
						})]),
						_: 1
					})]),
					_: 1
				})]),
				_: 1
			}, 8, ["open"])
		]));
	}
});
export { S as default };
