import { $ as e, It as t, Q as n, Sn as r, X as i, bt as a, qt as o, tn as s, tt as c } from "./PopperRoot-C2lkHtXO.js";
import { Nn as l, ct as u, dt as d, ft as f, ht as p, kn as m, lt as h, mt as g, ot as _, pt as v, st as y, ut as b } from "./isolated-Bg_zYGkT.js";
// packages/ui-vue/examples/dropdowns/combobox.vue?vue&type=script&setup=true&lang.ts
var x = { class: "mgc:grid mgc:w-full mgc:gap-6 mgc:md:grid-cols-2" }, S = /* @__PURE__ */ c({
	__name: "combobox",
	setup(c) {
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
		], T = o(""), E = o(["ivanov"]);
		return (o, c) => (a(), i("div", x, [e(s(l), null, {
			default: t(() => [e(s(m), { for: "cb-equipment" }, {
				default: t(() => [...c[2] ||= [n("Оборудование", -1)]]),
				_: 1
			}), e(s(p), {
				modelValue: T.value,
				"onUpdate:modelValue": c[0] ||= (e) => T.value = e,
				items: [{
					label: "Прессовый цех",
					items: S
				}, {
					label: "Сварочный цех",
					items: C
				}]
			}, {
				default: t(() => [e(s(b), {
					id: "cb-equipment",
					placeholder: "Найти оборудование",
					"show-clear": ""
				}), e(s(y), null, {
					default: t(() => [e(s(u), null, {
						default: t(() => [...c[3] ||= [n("Ничего не найдено", -1)]]),
						_: 1
					}), e(s(v), null, {
						default: t(() => [
							e(s(h), { items: S }, {
								default: t(() => [e(s(f), null, {
									default: t(() => [...c[4] ||= [n("Прессовый цех", -1)]]),
									_: 1
								}), e(s(_), null, {
									default: t(({ item: i }) => [e(s(d), { value: i.value }, {
										default: t(() => [n(r(i.label), 1)]),
										_: 2
									}, 1032, ["value"])]),
									_: 1
								})]),
								_: 1
							}),
							e(s(g)),
							e(s(h), { items: C }, {
								default: t(() => [e(s(f), null, {
									default: t(() => [...c[5] ||= [n("Сварочный цех", -1)]]),
									_: 1
								}), e(s(_), null, {
									default: t(({ item: i }) => [e(s(d), { value: i.value }, {
										default: t(() => [n(r(i.label), 1)]),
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
		}), e(s(l), null, {
			default: t(() => [e(s(m), { for: "cb-team" }, {
				default: t(() => [...c[6] ||= [n("Бригада", -1)]]),
				_: 1
			}), e(s(p), {
				id: "cb-team",
				modelValue: E.value,
				"onUpdate:modelValue": c[1] ||= (e) => E.value = e,
				multiple: "",
				items: w,
				placeholder: "Добавить"
			}, null, 8, ["modelValue"])]),
			_: 1
		})]));
	}
});
export { S as default };
