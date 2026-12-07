import { $ as e, J as t, Jt as n, Lt as r, et as i, nn as a, nt as o, xt as s } from "./PopperRoot-B1MCp0uD.js";
import { $t as c, Gt as l, Jt as u, Kt as d, Qt as f, Ut as p, Wt as m, Xt as h, Yt as g, Zt as _, qt as v } from "./isolated-CwRmNRyr.js";
// packages/ui-vue/examples/dropdowns/context-menu.vue
var y = /* @__PURE__ */ o({
	__name: "context-menu",
	setup(o) {
		let y = n(!0), b = n("normal");
		return (n, o) => (s(), t(a(p), null, {
			default: r(() => [i(a(c), { class: "mgc:flex mgc:h-28 mgc:w-full mgc:items-center mgc:justify-center mgc:rounded-lg mgc:border mgc:border-dashed mgc:text-sm mgc:text-muted-foreground" }, {
				default: r(() => [...o[2] ||= [e(" Правый клик по строке ", -1)]]),
				_: 1
			}), i(a(l), null, {
				default: r(() => [
					i(a(d), null, {
						default: r(() => [...o[3] ||= [e("Открыть", -1)]]),
						_: 1
					}),
					i(a(m), {
						modelValue: y.value,
						"onUpdate:modelValue": o[0] ||= (e) => y.value = e
					}, {
						default: r(() => [...o[4] ||= [e("Следить", -1)]]),
						_: 1
					}, 8, ["modelValue"]),
					i(a(h), null, {
						default: r(() => [i(a(f), null, {
							default: r(() => [...o[5] ||= [e("Приоритет", -1)]]),
							_: 1
						}), i(a(_), null, {
							default: r(() => [i(a(v), {
								modelValue: b.value,
								"onUpdate:modelValue": o[1] ||= (e) => b.value = e
							}, {
								default: r(() => [i(a(u), { value: "normal" }, {
									default: r(() => [...o[6] ||= [e("Обычный", -1)]]),
									_: 1
								}), i(a(u), { value: "high" }, {
									default: r(() => [...o[7] ||= [e("Высокий", -1)]]),
									_: 1
								})]),
								_: 1
							}, 8, ["modelValue"])]),
							_: 1
						})]),
						_: 1
					}),
					i(a(g)),
					i(a(d), { "data-variant": "destructive" }, {
						default: r(() => [...o[8] ||= [e("Удалить", -1)]]),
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
