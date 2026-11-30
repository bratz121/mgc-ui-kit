import { $ as e, Ft as t, Kt as n, Q as r, X as i, bt as a, en as o, tt as s, xn as c } from "./PopperRoot-DIwaw-Cj.js";
import { Tn as l, ct as u, dt as d, ft as f, ht as p, kn as m, lt as h, mt as g, ot as _, pt as v, st as y, ut as b } from "./isolated-CWv4uJsU.js";
// packages/ui-vue/examples/dropdowns/combobox.vue?vue&type=script&setup=true&lang.ts
var x = { class: "mgc:grid mgc:w-full mgc:gap-6 mgc:md:grid-cols-2" }, S = /* @__PURE__ */ s({
	__name: "combobox",
	setup(s) {
		let S = [{
			value: "p400",
			label: "Пресс П-400"
		}, {
			value: "p630",
			label: "Пресс П-630"
		}], C = [{
			value: "r1",
			label: "Робот сварки R-1"
		}, {
			value: "r2",
			label: "Робот сварки R-2"
		}], w = [
			{
				value: "ivanov",
				label: "Иванов И. И."
			},
			{
				value: "petrov",
				label: "Петров П. П."
			},
			{
				value: "sidorova",
				label: "Сидорова А. В."
			}
		], T = n(""), E = n(["ivanov"]);
		return (n, s) => (a(), i("div", x, [e(o(m), null, {
			default: t(() => [e(o(l), { for: "cb-equipment" }, {
				default: t(() => [...s[2] ||= [r("Оборудование", -1)]]),
				_: 1
			}), e(o(p), {
				modelValue: T.value,
				"onUpdate:modelValue": s[0] ||= (e) => T.value = e,
				items: [{
					label: "Прессовый цех",
					items: S
				}, {
					label: "Сварочный цех",
					items: C
				}]
			}, {
				default: t(() => [e(o(b), {
					id: "cb-equipment",
					placeholder: "Найти оборудование",
					"show-clear": ""
				}), e(o(y), null, {
					default: t(() => [e(o(u), null, {
						default: t(() => [...s[3] ||= [r("Ничего не найдено", -1)]]),
						_: 1
					}), e(o(v), null, {
						default: t(() => [
							e(o(h), { items: S }, {
								default: t(() => [e(o(f), null, {
									default: t(() => [...s[4] ||= [r("Прессовый цех", -1)]]),
									_: 1
								}), e(o(_), null, {
									default: t(({ item: n }) => [e(o(d), { value: n.value }, {
										default: t(() => [r(c(n.label), 1)]),
										_: 2
									}, 1032, ["value"])]),
									_: 1
								})]),
								_: 1
							}),
							e(o(g)),
							e(o(h), { items: C }, {
								default: t(() => [e(o(f), null, {
									default: t(() => [...s[5] ||= [r("Сварочный цех", -1)]]),
									_: 1
								}), e(o(_), null, {
									default: t(({ item: n }) => [e(o(d), { value: n.value }, {
										default: t(() => [r(c(n.label), 1)]),
										_: 2
									}, 1032, ["value"])]),
									_: 1
								})]),
								_: 1
							})
						]),
						_: 1
					})]),
					_: 1
				})]),
				_: 1
			}, 8, ["modelValue", "items"])]),
			_: 1
		}), e(o(m), null, {
			default: t(() => [e(o(l), { for: "cb-team" }, {
				default: t(() => [...s[6] ||= [r("Бригада", -1)]]),
				_: 1
			}), e(o(p), {
				id: "cb-team",
				modelValue: E.value,
				"onUpdate:modelValue": s[1] ||= (e) => E.value = e,
				multiple: "",
				items: w,
				placeholder: "Добавить"
			}, null, 8, ["modelValue"])]),
			_: 1
		})]));
	}
});
export { S as default };
