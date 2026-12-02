import { $ as e, It as t, Q as n, X as r, bt as i, q as a, qt as o, tn as s, tt as c } from "./PopperRoot-C2lkHtXO.js";
import { Lt as l, Mn as u, Nn as d, On as f, R as p, Rt as m, kn as h } from "./isolated-Bg_zYGkT.js";
// packages/ui-vue/examples/inputs/dates.vue?vue&type=script&setup=true&lang.ts
var g = { class: "mgc:grid mgc:w-full mgc:gap-6 mgc:md:grid-cols-2" }, _ = { class: "mgc:w-fit mgc:rounded-lg mgc:border" }, v = /* @__PURE__ */ c({
	__name: "dates",
	setup(c) {
		let v = new Date(2026, 10, 28), y = o(v), b = o(), x = o(new Date(2026, 10, 1)), S = o(v);
		return (o, c) => (i(), r("div", g, [e(s(f), null, {
			default: t(() => [e(s(d), null, {
				default: t(() => [e(s(h), { for: "dp-date" }, {
					default: t(() => [...c[4] ||= [n("Дата обнаружения", -1)]]),
					_: 1
				}), e(s(l), {
					id: "dp-date",
					modelValue: y.value,
					"onUpdate:modelValue": c[0] ||= (e) => y.value = e
				}, null, 8, ["modelValue"])]),
				_: 1
			}), e(s(d), null, {
				default: t(() => [e(s(u), null, {
					default: t(() => [...c[5] ||= [n("Период отчёта", -1)]]),
					_: 1
				}), e(s(m), {
					modelValue: b.value,
					"onUpdate:modelValue": c[1] ||= (e) => b.value = e,
					today: s(v)
				}, null, 8, ["modelValue", "today"])]),
				_: 1
			})]),
			_: 1
		}), a("div", _, [e(s(p), {
			date: S.value,
			"onUpdate:date": c[2] ||= (e) => S.value = e,
			month: x.value,
			"onUpdate:month": c[3] ||= (e) => x.value = e
		}, null, 8, ["date", "month"])])]));
	}
});
export { v as default };
