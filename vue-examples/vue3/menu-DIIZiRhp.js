import { $ as e, Cn as t, Jt as n, Lt as r, X as i, et as a, nn as o, nt as s, q as c, xt as l } from "./PopperRoot-B1MCp0uD.js";
import { An as u, Fn as d, G as f, In as p, Ln as m, Mn as h, Nn as g, On as _, Pn as v, Rn as y, Vc as b, Wc as x, Yc as S, Zc as C, jn as w, kn as T, zn as E } from "./isolated-_j-c-Yq-.js";
// packages/ui-vue/examples/dropdowns/menu.vue?vue&type=script&setup=true&lang.ts
var D = { class: "mgc:flex mgc:items-center mgc:gap-4" }, O = { class: "mgc:text-sm mgc:text-muted-foreground" }, k = /* @__PURE__ */ s({
	__name: "menu",
	setup(s) {
		let k = n(!1), A = n("—");
		return (n, s) => (l(), i("div", D, [a(o(_), null, {
			default: r(() => [a(o(E), { "as-child": "" }, {
				default: r(() => [a(o(f), {
					variant: "outline",
					size: "icon"
				}, {
					default: r(() => [a(o(S)), s[6] ||= c("span", { class: "mgc:sr-only" }, "Действия с заявкой", -1)]),
					_: 1
				})]),
				_: 1
			}), a(o(u), null, {
				default: r(() => [
					a(o(w), null, {
						default: r(() => [
							a(o(g), null, {
								default: r(() => [...s[7] ||= [e("Заявка", -1)]]),
								_: 1
							}),
							a(o(h), { onSelect: s[0] ||= (e) => A.value = "Изменить" }, {
								default: r(() => [
									a(o(x)),
									s[9] ||= e("Изменить", -1),
									a(o(d), null, {
										default: r(() => [...s[8] ||= [e("Ctrl+E", -1)]]),
										_: 1
									})
								]),
								_: 1
							}),
							a(o(h), { onSelect: s[1] ||= (e) => A.value = "Дублировать" }, {
								default: r(() => [a(o(C)), s[10] ||= e("Дублировать", -1)]),
								_: 1
							}),
							a(o(p), null, {
								default: r(() => [a(o(y), null, {
									default: r(() => [...s[11] ||= [e("Назначить", -1)]]),
									_: 1
								}), a(o(m), null, {
									default: r(() => [a(o(h), { onSelect: s[2] ||= (e) => A.value = "Иванов" }, {
										default: r(() => [...s[12] ||= [e("Иванов И. И.", -1)]]),
										_: 1
									}), a(o(h), { onSelect: s[3] ||= (e) => A.value = "Петров" }, {
										default: r(() => [...s[13] ||= [e("Петров П. П.", -1)]]),
										_: 1
									})]),
									_: 1
								})]),
								_: 1
							}),
							a(o(T), {
								modelValue: k.value,
								"onUpdate:modelValue": s[4] ||= (e) => k.value = e
							}, {
								default: r(() => [...s[14] ||= [e("Следить за изменениями", -1)]]),
								_: 1
							}, 8, ["modelValue"])
						]),
						_: 1
					}),
					a(o(v)),
					a(o(h), {
						variant: "destructive",
						onSelect: s[5] ||= (e) => A.value = "Удалить"
					}, {
						default: r(() => [a(o(b)), s[15] ||= e("Удалить", -1)]),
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
