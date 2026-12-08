import { $ as e, Cn as t, Jt as n, Lt as r, X as i, et as a, nn as o, nt as s, q as c, xt as l } from "./PopperRoot-B1MCp0uD.js";
import { $c as u, An as d, Bn as f, Fn as p, G as m, In as h, Ln as g, Mn as _, Nn as v, Pn as y, Rn as b, Xc as x, il as S, jn as C, kn as w, ol as T, zn as E } from "./isolated-B8xG9IF4.js";
// packages/ui-vue/examples/dropdowns/menu.vue?vue&type=script&setup=true&lang.ts
var D = { class: "mgc:flex mgc:items-center mgc:gap-4" }, O = { class: "mgc:text-sm mgc:text-muted-foreground" }, k = /* @__PURE__ */ s({
	__name: "menu",
	setup(s) {
		let k = n(!1), A = n("—");
		return (n, s) => (l(), i("div", D, [a(o(w), null, {
			default: r(() => [a(o(f), { "as-child": "" }, {
				default: r(() => [a(o(m), {
					variant: "outline",
					size: "icon"
				}, {
					default: r(() => [a(o(S)), s[6] ||= c("span", { class: "mgc:sr-only" }, "Действия с заявкой", -1)]),
					_: 1
				})]),
				_: 1
			}), a(o(C), null, {
				default: r(() => [
					a(o(_), null, {
						default: r(() => [
							a(o(y), null, {
								default: r(() => [...s[7] ||= [e("Заявка", -1)]]),
								_: 1
							}),
							a(o(v), { onSelect: s[0] ||= (e) => A.value = "Изменить" }, {
								default: r(() => [
									a(o(u)),
									s[9] ||= e("Изменить", -1),
									a(o(h), null, {
										default: r(() => [...s[8] ||= [e("Ctrl+E", -1)]]),
										_: 1
									})
								]),
								_: 1
							}),
							a(o(v), { onSelect: s[1] ||= (e) => A.value = "Дублировать" }, {
								default: r(() => [a(o(T)), s[10] ||= e("Дублировать", -1)]),
								_: 1
							}),
							a(o(g), null, {
								default: r(() => [a(o(E), null, {
									default: r(() => [...s[11] ||= [e("Назначить", -1)]]),
									_: 1
								}), a(o(b), null, {
									default: r(() => [a(o(v), { onSelect: s[2] ||= (e) => A.value = "Иванов" }, {
										default: r(() => [...s[12] ||= [e("Иванов И. И.", -1)]]),
										_: 1
									}), a(o(v), { onSelect: s[3] ||= (e) => A.value = "Петров" }, {
										default: r(() => [...s[13] ||= [e("Петров П. П.", -1)]]),
										_: 1
									})]),
									_: 1
								})]),
								_: 1
							}),
							a(o(d), {
								modelValue: k.value,
								"onUpdate:modelValue": s[4] ||= (e) => k.value = e
							}, {
								default: r(() => [...s[14] ||= [e("Следить за изменениями", -1)]]),
								_: 1
							}, 8, ["modelValue"])
						]),
						_: 1
					}),
					a(o(p)),
					a(o(v), {
						variant: "destructive",
						onSelect: s[5] ||= (e) => A.value = "Удалить"
					}, {
						default: r(() => [a(o(x)), s[15] ||= e("Удалить", -1)]),
						_: 1
					})
				]),
				_: 1
			})]),
			_: 1
		}), c("span", O, "Выбрано: " + t(A.value), 1)]));
	}
});
export { k as default };
