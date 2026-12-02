import { $ as e, It as t, Q as n, Sn as r, X as i, bt as a, q as o, qt as s, tn as c, tt as l } from "./PopperRoot-C2lkHtXO.js";
import { L as u, Ts as d, _s as f, an as p, bs as m, cn as h, dn as g, fn as _, hn as v, in as y, ln as b, mn as x, on as S, pn as C, sn as w, un as T, ws as E } from "./isolated-Bg_zYGkT.js";
// packages/ui-vue/examples/dropdowns/menu.vue?vue&type=script&setup=true&lang.ts
var D = { class: "mgc:flex mgc:items-center mgc:gap-4" }, O = { class: "mgc:text-sm mgc:text-muted-foreground" }, k = /* @__PURE__ */ l({
	__name: "menu",
	setup(l) {
		let k = s(!1), A = s("—");
		return (s, l) => (a(), i("div", D, [e(c(y), null, {
			default: t(() => [e(c(v), { "as-child": "" }, {
				default: t(() => [e(c(u), {
					variant: "outline",
					size: "icon"
				}, {
					default: t(() => [e(c(E)), l[6] ||= o("span", { class: "mgc:sr-only" }, "Действия с заявкой", -1)]),
					_: 1
				})]),
				_: 1
			}), e(c(S), null, {
				default: t(() => [
					e(c(w), null, {
						default: t(() => [
							e(c(b), null, {
								default: t(() => [...l[7] ||= [n("Заявка", -1)]]),
								_: 1
							}),
							e(c(h), { onSelect: l[0] ||= (e) => A.value = "Изменить" }, {
								default: t(() => [
									e(c(m)),
									l[9] ||= n("Изменить", -1),
									e(c(g), null, {
										default: t(() => [...l[8] ||= [n("Ctrl+E", -1)]]),
										_: 1
									})
								]),
								_: 1
							}),
							e(c(h), { onSelect: l[1] ||= (e) => A.value = "Дублировать" }, {
								default: t(() => [e(c(d)), l[10] ||= n("Дублировать", -1)]),
								_: 1
							}),
							e(c(_), null, {
								default: t(() => [e(c(x), null, {
									default: t(() => [...l[11] ||= [n("Назначить", -1)]]),
									_: 1
								}), e(c(C), null, {
									default: t(() => [e(c(h), { onSelect: l[2] ||= (e) => A.value = "Иванов" }, {
										default: t(() => [...l[12] ||= [n("Иванов И. И.", -1)]]),
										_: 1
									}), e(c(h), { onSelect: l[3] ||= (e) => A.value = "Петров" }, {
										default: t(() => [...l[13] ||= [n("Петров П. П.", -1)]]),
										_: 1
									})]),
									_: 1
								})]),
								_: 1
							}),
							e(c(p), {
								modelValue: k.value,
								"onUpdate:modelValue": l[4] ||= (e) => k.value = e
							}, {
								default: t(() => [...l[14] ||= [n("Следить за изменениями", -1)]]),
								_: 1
							}, 8, ["modelValue"])
						]),
						_: 1
					}),
					e(c(T)),
					e(c(h), {
						variant: "destructive",
						onSelect: l[5] ||= (e) => A.value = "Удалить"
					}, {
						default: t(() => [e(c(f)), l[15] ||= n("Удалить", -1)]),
						_: 1
					})
				]),
				_: 1
			})]),
			_: 1
		}), o("span", O, "Выбрано: " + r(A.value), 1)]));
	}
});
export { k as default };
