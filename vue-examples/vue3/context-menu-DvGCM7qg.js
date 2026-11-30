import { $ as e, Ft as t, J as n, Kt as r, Q as i, bt as a, en as o, tt as s } from "./PopperRoot-DIwaw-Cj.js";
import { At as c, Dt as l, Et as u, Mt as d, Nt as f, Ot as p, Pt as m, Tt as h, jt as g, kt as _, wt as v } from "./isolated-S2RZvPgx.js";
// packages/ui-vue/examples/dropdowns/context-menu.vue
var y = /* @__PURE__ */ s({
	__name: "context-menu",
	setup(s) {
		let y = r(!0), b = r("normal");
		return (r, s) => (a(), n(o(v), null, {
			default: t(() => [e(o(m), { class: "mgc:flex mgc:h-28 mgc:w-full mgc:items-center mgc:justify-center mgc:rounded-lg mgc:border mgc:border-dashed mgc:text-sm mgc:text-muted-foreground" }, {
				default: t(() => [...s[2] ||= [i(" Правый клик по строке ", -1)]]),
				_: 1
			}), e(o(u), null, {
				default: t(() => [
					e(o(l), null, {
						default: t(() => [...s[3] ||= [i("Открыть", -1)]]),
						_: 1
					}),
					e(o(h), {
						modelValue: y.value,
						"onUpdate:modelValue": s[0] ||= (e) => y.value = e
					}, {
						default: t(() => [...s[4] ||= [i("Следить", -1)]]),
						_: 1
					}, 8, ["modelValue"]),
					e(o(g), null, {
						default: t(() => [e(o(f), null, {
							default: t(() => [...s[5] ||= [i("Приоритет", -1)]]),
							_: 1
						}), e(o(d), null, {
							default: t(() => [e(o(p), {
								modelValue: b.value,
								"onUpdate:modelValue": s[1] ||= (e) => b.value = e
							}, {
								default: t(() => [e(o(_), { value: "normal" }, {
									default: t(() => [...s[6] ||= [i("Обычный", -1)]]),
									_: 1
								}), e(o(_), { value: "high" }, {
									default: t(() => [...s[7] ||= [i("Высокий", -1)]]),
									_: 1
								})]),
								_: 1
							}, 8, ["modelValue"])]),
							_: 1
						})]),
						_: 1
					}),
					e(o(c)),
					e(o(l), { "data-variant": "destructive" }, {
						default: t(() => [...s[8] ||= [i("Удалить", -1)]]),
						_: 1
					})
				]),
				_: 1
			})]),
			_: 1
		}));
	}
});
export { y as default };
