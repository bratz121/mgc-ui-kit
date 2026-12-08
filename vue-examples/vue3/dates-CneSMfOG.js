import { $ as e, Jt as t, Lt as n, X as r, et as i, nn as a, nt as o, q as s, xt as c } from "./PopperRoot-B1MCp0uD.js";
import { cr as l, nr as u, on as d, q as f, rr as p, sn as m, sr as h } from "./isolated-B8xG9IF4.js";
// packages/ui-vue/examples/inputs/dates.vue?vue&type=script&setup=true&lang.ts
var g = { class: "mgc:grid mgc:w-full mgc:gap-6 mgc:md:grid-cols-2" }, _ = { class: "mgc:w-fit mgc:rounded-lg mgc:border" }, v = /* @__PURE__ */ o({
	__name: "dates",
	setup(o) {
		let v = new Date(2026, 10, 28), y = t(v), b = t(), x = t(new Date(2026, 10, 1)), S = t(v);
		return (t, o) => (c(), r("div", g, [i(a(u), null, {
			default: n(() => [i(a(l), null, {
				default: n(() => [i(a(p), { for: "dp-date" }, {
					default: n(() => [...o[4] ||= [e("Дата обнаружения", -1)]]),
					_: 1
				}), i(a(d), {
					id: "dp-date",
					modelValue: y.value,
					"onUpdate:modelValue": o[0] ||= (e) => y.value = e
				}, null, 8, ["modelValue"])]),
				_: 1
			}), i(a(l), null, {
				default: n(() => [i(a(h), null, {
					default: n(() => [...o[5] ||= [e("Период отчёта", -1)]]),
					_: 1
				}), i(a(m), {
					modelValue: b.value,
					"onUpdate:modelValue": o[1] ||= (e) => b.value = e,
					today: a(v)
				}, null, 8, ["modelValue", "today"])]),
				_: 1
			})]),
			_: 1
		}), s("div", _, [i(a(f), {
			date: S.value,
			"onUpdate:date": o[2] ||= (e) => S.value = e,
			month: x.value,
			"onUpdate:month": o[3] ||= (e) => x.value = e
		}, null, 8, ["date", "month"])])]));
	}
});
export { v as default };
