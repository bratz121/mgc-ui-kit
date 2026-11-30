import { $ as e, Ft as t, J as n, Kt as r, Q as i, bt as a, en as o, tt as s } from "./PopperRoot-DIwaw-Cj.js";
import { ar as c, cr as l, dr as u, fr as d, gr as f, hr as p, ir as m, lr as h, mr as g, nr as _, or as v, pr as y, rr as b, sr as x, ur as S } from "./isolated-S2RZvPgx.js";
// packages/ui-vue/examples/navigation/menubar.vue
var C = /* @__PURE__ */ s({
	__name: "menubar",
	setup(s) {
		let C = r(!0), w = r("100");
		return (r, s) => (a(), n(o(_), null, {
			default: t(() => [e(o(l), null, {
				default: t(() => [e(o(f), null, {
					default: t(() => [...s[2] ||= [i("Файл", -1)]]),
					_: 1
				}), e(o(m), null, {
					default: t(() => [
						e(o(c), null, {
							default: t(() => [e(o(v), null, {
								default: t(() => [s[4] ||= i("Новый отчёт", -1), e(o(d), null, {
									default: t(() => [...s[3] ||= [i("Ctrl+N", -1)]]),
									_: 1
								})]),
								_: 1
							}), e(o(y), null, {
								default: t(() => [e(o(p), null, {
									default: t(() => [...s[5] ||= [i("Экспорт", -1)]]),
									_: 1
								}), e(o(g), null, {
									default: t(() => [e(o(v), null, {
										default: t(() => [...s[6] ||= [i("Excel", -1)]]),
										_: 1
									}), e(o(v), null, {
										default: t(() => [...s[7] ||= [i("PDF", -1)]]),
										_: 1
									})]),
									_: 1
								})]),
								_: 1
							})]),
							_: 1
						}),
						e(o(u)),
						e(o(v), { "data-variant": "destructive" }, {
							default: t(() => [...s[8] ||= [i("Удалить", -1)]]),
							_: 1
						})
					]),
					_: 1
				})]),
				_: 1
			}), e(o(l), null, {
				default: t(() => [e(o(f), null, {
					default: t(() => [...s[9] ||= [i("Вид", -1)]]),
					_: 1
				}), e(o(m), null, {
					default: t(() => [
						e(o(b), {
							modelValue: C.value,
							"onUpdate:modelValue": s[0] ||= (e) => C.value = e
						}, {
							default: t(() => [...s[10] ||= [i("Показывать сетку", -1)]]),
							_: 1
						}, 8, ["modelValue"]),
						e(o(u)),
						e(o(x), null, {
							default: t(() => [...s[11] ||= [i("Масштаб", -1)]]),
							_: 1
						}),
						e(o(h), {
							modelValue: w.value,
							"onUpdate:modelValue": s[1] ||= (e) => w.value = e
						}, {
							default: t(() => [e(o(S), { value: "100" }, {
								default: t(() => [...s[12] ||= [i("100%", -1)]]),
								_: 1
							}), e(o(S), { value: "150" }, {
								default: t(() => [...s[13] ||= [i("150%", -1)]]),
								_: 1
							})]),
							_: 1
						}, 8, ["modelValue"])
					]),
					_: 1
				})]),
				_: 1
			})]),
			_: 1
		}));
	}
});
export { C as default };
