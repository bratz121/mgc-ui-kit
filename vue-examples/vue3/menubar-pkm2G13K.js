import { $ as e, It as t, J as n, Q as r, bt as i, qt as a, tn as o, tt as s } from "./PopperRoot-C2lkHtXO.js";
import { Cr as c, Sr as l, _r as u, br as d, dr as f, fr as p, gr as m, hr as h, lr as g, mr as _, pr as v, ur as y, vr as b, xr as x, yr as S } from "./isolated-Bg_zYGkT.js";
// packages/ui-vue/examples/navigation/menubar.vue
var C = /* @__PURE__ */ s({
	__name: "menubar",
	setup(s) {
		let C = a(!0), w = a("100");
		return (a, s) => (i(), n(o(g), null, {
			default: t(() => [e(o(h), null, {
				default: t(() => [e(o(c), null, {
					default: t(() => [...s[2] ||= [r("Файл", -1)]]),
					_: 1
				}), e(o(f), null, {
					default: t(() => [
						e(o(p), null, {
							default: t(() => [e(o(v), null, {
								default: t(() => [s[4] ||= r("Новый отчёт", -1), e(o(S), null, {
									default: t(() => [...s[3] ||= [r("Ctrl+N", -1)]]),
									_: 1
								})]),
								_: 1
							}), e(o(d), null, {
								default: t(() => [e(o(l), null, {
									default: t(() => [...s[5] ||= [r("Экспорт", -1)]]),
									_: 1
								}), e(o(x), null, {
									default: t(() => [e(o(v), null, {
										default: t(() => [...s[6] ||= [r("Excel", -1)]]),
										_: 1
									}), e(o(v), null, {
										default: t(() => [...s[7] ||= [r("PDF", -1)]]),
										_: 1
									})]),
									_: 1
								})]),
								_: 1
							})]),
							_: 1
						}),
						e(o(b)),
						e(o(v), { "data-variant": "destructive" }, {
							default: t(() => [...s[8] ||= [r("Удалить", -1)]]),
							_: 1
						})
					]),
					_: 1
				})]),
				_: 1
			}), e(o(h), null, {
				default: t(() => [e(o(c), null, {
					default: t(() => [...s[9] ||= [r("Вид", -1)]]),
					_: 1
				}), e(o(f), null, {
					default: t(() => [
						e(o(y), {
							modelValue: C.value,
							"onUpdate:modelValue": s[0] ||= (e) => C.value = e
						}, {
							default: t(() => [...s[10] ||= [r("Показывать сетку", -1)]]),
							_: 1
						}, 8, ["modelValue"]),
						e(o(b)),
						e(o(_), null, {
							default: t(() => [...s[11] ||= [r("Масштаб", -1)]]),
							_: 1
						}),
						e(o(m), {
							modelValue: w.value,
							"onUpdate:modelValue": s[1] ||= (e) => w.value = e
						}, {
							default: t(() => [e(o(u), { value: "100" }, {
								default: t(() => [...s[12] ||= [r("100%", -1)]]),
								_: 1
							}), e(o(u), { value: "150" }, {
								default: t(() => [...s[13] ||= [r("150%", -1)]]),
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
