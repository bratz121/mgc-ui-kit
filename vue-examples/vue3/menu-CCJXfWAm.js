import { $ as e, Ft as t, Kt as n, Q as r, X as i, bt as a, en as o, q as s, tt as c, xn as l } from "./PopperRoot-DIwaw-Cj.js";
import { L as u, an as d, as as f, cn as p, dn as m, fn as h, in as g, is as _, ln as v, nn as y, on as b, rn as x, sn as S, tn as C, un as w } from "./isolated-CWv4uJsU.js";
import { t as T } from "./pencil-CndVwOgP.js";
import { t as E } from "./trash-BMA6GS2-.js";
// packages/ui-vue/examples/dropdowns/menu.vue?vue&type=script&setup=true&lang.ts
var D = { class: "mgc:flex mgc:items-center mgc:gap-4" }, O = { class: "mgc:text-sm mgc:text-muted-foreground" }, k = /* @__PURE__ */ c({
	__name: "menu",
	setup(c) {
		let k = n(!1), A = n("—");
		return (n, c) => (a(), i("div", D, [e(o(C), null, {
			default: t(() => [e(o(h), { "as-child": "" }, {
				default: t(() => [e(o(u), {
					variant: "outline",
					size: "icon"
				}, {
					default: t(() => [e(o(_)), c[6] ||= s("span", { class: "mgc:sr-only" }, "Действия с заявкой", -1)]),
					_: 1
				})]),
				_: 1
			}), e(o(x), null, {
				default: t(() => [
					e(o(g), null, {
						default: t(() => [
							e(o(b), null, {
								default: t(() => [...c[7] ||= [r("Заявка", -1)]]),
								_: 1
							}),
							e(o(d), { onSelect: c[0] ||= (e) => A.value = "Изменить" }, {
								default: t(() => [
									e(o(T)),
									c[9] ||= r("Изменить", -1),
									e(o(p), null, {
										default: t(() => [...c[8] ||= [r("Ctrl+E", -1)]]),
										_: 1
									})
								]),
								_: 1
							}),
							e(o(d), { onSelect: c[1] ||= (e) => A.value = "Дублировать" }, {
								default: t(() => [e(o(f)), c[10] ||= r("Дублировать", -1)]),
								_: 1
							}),
							e(o(v), null, {
								default: t(() => [e(o(m), null, {
									default: t(() => [...c[11] ||= [r("Назначить", -1)]]),
									_: 1
								}), e(o(w), null, {
									default: t(() => [e(o(d), { onSelect: c[2] ||= (e) => A.value = "Иванов" }, {
										default: t(() => [...c[12] ||= [r("Иванов И. И.", -1)]]),
										_: 1
									}), e(o(d), { onSelect: c[3] ||= (e) => A.value = "Петров" }, {
										default: t(() => [...c[13] ||= [r("Петров П. П.", -1)]]),
										_: 1
									})]),
									_: 1
								})]),
								_: 1
							}),
							e(o(y), {
								modelValue: k.value,
								"onUpdate:modelValue": c[4] ||= (e) => k.value = e
							}, {
								default: t(() => [...c[14] ||= [r("Следить за изменениями", -1)]]),
								_: 1
							}, 8, ["modelValue"])
						]),
						_: 1
					}),
					e(o(S)),
					e(o(d), {
						variant: "destructive",
						onSelect: c[5] ||= (e) => A.value = "Удалить"
					}, {
						default: t(() => [e(o(E)), c[15] ||= r("Удалить", -1)]),
						_: 1
					})
				]),
				_: 1
			})]),
			_: 1
		}), s("span", O, "Выбрано: " + l(A.value), 1)]));
	}
});
export { k as default };
