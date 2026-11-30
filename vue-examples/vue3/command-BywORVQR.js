import { $ as e, Ft as t, Kt as n, Q as r, X as i, bt as a, en as o, q as s, tt as c, xn as l } from "./PopperRoot-DIwaw-Cj.js";
import { Ct as u, L as d, St as f, _t as p, bt as m, gt as h, vt as g, xt as _, yt as v } from "./isolated-CWv4uJsU.js";
// packages/ui-vue/examples/dropdowns/command.vue?vue&type=script&setup=true&lang.ts
var y = { class: "mgc:flex mgc:w-full mgc:flex-col mgc:gap-4" }, b = { class: "mgc:flex mgc:items-center mgc:gap-4" }, x = { class: "mgc:text-sm mgc:text-muted-foreground" }, S = /* @__PURE__ */ c({
	__name: "command",
	setup(c) {
		let S = n(!1), C = n("—");
		function w(e) {
			C.value = e, S.value = !1;
		}
		return (n, c) => (a(), i("div", y, [
			e(o(u), { class: "mgc:max-w-sm mgc:rounded-lg mgc:border" }, {
				default: t(() => [e(o(v), { placeholder: "Раздел или действие" }), e(o(_), null, {
					default: t(() => [
						e(o(p), null, {
							default: t(() => [...c[6] ||= [r("Ничего не найдено", -1)]]),
							_: 1
						}),
						e(o(g), { heading: "Разделы" }, {
							default: t(() => [e(o(m), {
								value: "Заявки",
								onSelect: c[0] ||= (e) => C.value = "Заявки"
							}, {
								default: t(() => [...c[7] ||= [r("Заявки", -1)]]),
								_: 1
							}), e(o(m), {
								value: "Оборудование",
								onSelect: c[1] ||= (e) => C.value = "Оборудование"
							}, {
								default: t(() => [...c[8] ||= [r("Оборудование", -1)]]),
								_: 1
							})]),
							_: 1
						}),
						e(o(f)),
						e(o(g), { heading: "Действия" }, {
							default: t(() => [e(o(m), {
								value: "Создать заявку",
								onSelect: c[2] ||= (e) => C.value = "Создать заявку"
							}, {
								default: t(() => [...c[9] ||= [r("Создать заявку", -1)]]),
								_: 1
							})]),
							_: 1
						})
					]),
					_: 1
				})]),
				_: 1
			}),
			s("div", b, [e(o(d), {
				variant: "outline",
				onClick: c[3] ||= (e) => S.value = !0
			}, {
				default: t(() => [...c[10] ||= [r("Открыть в окне", -1)]]),
				_: 1
			}), s("span", x, "Выбрано: " + l(C.value), 1)]),
			e(o(h), {
				open: S.value,
				"onUpdate:open": c[5] ||= (e) => S.value = e,
				title: "Поиск",
				description: "Разделы и действия"
			}, {
				default: t(() => [e(o(v), { placeholder: "Что найти" }), e(o(_), null, {
					default: t(() => [e(o(p), null, {
						default: t(() => [...c[11] ||= [r("Ничего не найдено", -1)]]),
						_: 1
					}), e(o(g), { heading: "Разделы" }, {
						default: t(() => [e(o(m), {
							value: "Отчёты",
							onSelect: c[4] ||= (e) => w("Отчёты")
						}, {
							default: t(() => [...c[12] ||= [r("Отчёты", -1)]]),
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
