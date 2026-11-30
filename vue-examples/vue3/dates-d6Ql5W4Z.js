import { $ as e, Ft as t, Kt as n, Q as r, X as i, bt as a, en as o, q as s, tt as c } from "./PopperRoot-DIwaw-Cj.js";
import { It as l, Lt as u, On as d, R as f, Tn as p, kn as m, wn as h } from "./isolated-S2RZvPgx.js";
// packages/ui-vue/examples/inputs/dates.vue?vue&type=script&setup=true&lang.ts
var g = { class: "mgc:grid mgc:w-full mgc:gap-6 mgc:md:grid-cols-2" }, _ = { class: "mgc:w-fit mgc:rounded-lg mgc:border" }, v = /* @__PURE__ */ c({
	__name: "dates",
	setup(c) {
		let v = new Date(2026, 10, 28), y = n(v), b = n(), x = n(new Date(2026, 10, 1)), S = n(v);
		return (n, c) => (a(), i("div", g, [e(o(h), null, {
			default: t(() => [e(o(m), null, {
				default: t(() => [e(o(p), { for: "dp-date" }, {
					default: t(() => [...c[4] ||= [r("Дата обнаружения", -1)]]),
					_: 1
				}), e(o(l), {
					id: "dp-date",
					modelValue: y.value,
					"onUpdate:modelValue": c[0] ||= (e) => y.value = e
				}, null, 8, ["modelValue"])]),
				_: 1
			}), e(o(m), null, {
				default: t(() => [e(o(d), null, {
					default: t(() => [...c[5] ||= [r("Период отчёта", -1)]]),
					_: 1
				}), e(o(u), {
					modelValue: b.value,
					"onUpdate:modelValue": c[1] ||= (e) => b.value = e,
					today: o(v)
				}, null, 8, ["modelValue", "today"])]),
				_: 1
			})]),
			_: 1
		}), s("div", _, [e(o(f), {
			date: S.value,
			"onUpdate:date": c[2] ||= (e) => S.value = e,
			month: x.value,
			"onUpdate:month": c[3] ||= (e) => x.value = e
		}, null, 8, ["date", "month"])])]));
	}
});
export { v as default };
