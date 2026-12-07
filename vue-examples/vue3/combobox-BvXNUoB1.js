import { $ as e, Cn as t, Jt as n, Lt as r, X as i, et as a, nn as o, nt as s, xt as c } from "./PopperRoot-B1MCp0uD.js";
import { At as l, Ct as u, Dt as d, Et as f, Ot as p, St as m, Tt as h, cr as g, jt as _, kt as v, rr as y, wt as b } from "./isolated-CwRmNRyr.js";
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
		return (n, s) => (c(), i("div", x, [a(o(g), null, {
			default: r(() => [a(o(y), { for: "cb-equipment" }, {
				default: r(() => [...s[2] ||= [e("Оборудование", -1)]]),
				_: 1
			}), a(o(_), {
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
				default: r(() => [a(o(f), {
					id: "cb-equipment",
					placeholder: "Найти оборудование",
					"show-clear": ""
				}), a(o(u), null, {
					default: r(() => [a(o(b), null, {
						default: r(() => [...s[3] ||= [e("Ничего не найдено", -1)]]),
						_: 1
					}), a(o(v), null, {
						default: r(() => [
							a(o(h), { items: S }, {
								default: r(() => [a(o(p), null, {
									default: r(() => [...s[4] ||= [e("Прессовый цех", -1)]]),
									_: 1
								}), a(o(m), null, {
									default: r(({ item: n }) => [a(o(d), { value: n.value }, {
										default: r(() => [e(t(n.label), 1)]),
										_: 2
									}, 1032, ["value"])]),
									_: 1
								})]),
								_: 1
							}),
							a(o(l)),
							a(o(h), { items: C }, {
								default: r(() => [a(o(p), null, {
									default: r(() => [...s[5] ||= [e("Сварочный цех", -1)]]),
									_: 1
								}), a(o(m), null, {
									default: r(({ item: n }) => [a(o(d), { value: n.value }, {
										default: r(() => [e(t(n.label), 1)]),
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
		}), a(o(g), null, {
			default: r(() => [a(o(y), { for: "cb-team" }, {
				default: r(() => [...s[6] ||= [e("Бригада", -1)]]),
				_: 1
			}), a(o(_), {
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
