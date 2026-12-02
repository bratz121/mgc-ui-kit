import { $ as e, It as t, Q as n, Sn as r, X as i, bt as a, q as o, qt as s, tn as c, tt as l } from "./PopperRoot-C2lkHtXO.js";
import { Ct as u, L as d, St as f, _t as p, bt as m, gt as h, vt as g, xt as _, yt as v } from "./isolated-Bg_zYGkT.js";
// packages/ui-vue/examples/dropdowns/command.vue?vue&type=script&setup=true&lang.ts
var y = { class: "mgc:flex mgc:w-full mgc:flex-col mgc:gap-4" }, b = { class: "mgc:flex mgc:items-center mgc:gap-4" }, x = { class: "mgc:text-sm mgc:text-muted-foreground" }, S = /* @__PURE__ */ l({
	__name: "command",
	setup(l) {
		let S = s(!1), C = s("—");
		function w(e) {
			C.value = e, S.value = !1;
		}
		return (s, l) => (a(), i("div", y, [
			e(c(u), { class: "mgc:max-w-sm mgc:rounded-lg mgc:border" }, {
				default: t(() => [e(c(v), { placeholder: "Раздел или действие" }), e(c(_), null, {
					default: t(() => [
						e(c(p), null, {
							default: t(() => [...l[6] ||= [n("Ничего не найдено", -1)]]),
							_: 1
						}),
						e(c(g), { heading: "Разделы" }, {
							default: t(() => [e(c(m), {
								value: "Заявки",
								onSelect: l[0] ||= (e) => C.value = "Заявки"
							}, {
								default: t(() => [...l[7] ||= [n("Заявки", -1)]]),
								_: 1
							}), e(c(m), {
								value: "Оборудование",
								onSelect: l[1] ||= (e) => C.value = "Оборудование"
							}, {
								default: t(() => [...l[8] ||= [n("Оборудование", -1)]]),
								_: 1
							})]),
							_: 1
						}),
						e(c(f)),
						e(c(g), { heading: "Действия" }, {
							default: t(() => [e(c(m), {
								value: "Создать заявку",
								onSelect: l[2] ||= (e) => C.value = "Создать заявку"
							}, {
								default: t(() => [...l[9] ||= [n("Создать заявку", -1)]]),
								_: 1
							})]),
							_: 1
						})
					]),
					_: 1
				})]),
				_: 1
			}),
			o("div", b, [e(c(d), {
				variant: "outline",
				onClick: l[3] ||= (e) => S.value = !0
			}, {
				default: t(() => [...l[10] ||= [n("Открыть в окне", -1)]]),
				_: 1
			}), o("span", x, "Выбрано: " + r(C.value), 1)]),
			e(c(h), {
				open: S.value,
				"onUpdate:open": l[5] ||= (e) => S.value = e,
				title: "Поиск",
				description: "Разделы и действия"
			}, {
				default: t(() => [e(c(v), { placeholder: "Что найти" }), e(c(_), null, {
					default: t(() => [e(c(p), null, {
						default: t(() => [...l[11] ||= [n("Ничего не найдено", -1)]]),
						_: 1
					}), e(c(g), { heading: "Разделы" }, {
						default: t(() => [e(c(m), {
							value: "Отчёты",
							onSelect: l[4] ||= (e) => w("Отчёты")
						}, {
							default: t(() => [...l[12] ||= [n("Отчёты", -1)]]),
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
