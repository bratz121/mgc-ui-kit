import { $ as e, J as t, Jt as n, Lt as r, et as i, nn as a, nt as o, xt as s } from "./PopperRoot-B1MCp0uD.js";
import { ai as c, ci as l, di as u, fi as d, hi as f, ii as p, li as m, mi as h, ni as g, oi as _, pi as v, ri as y, si as b, ti as x, ui as S } from "./isolated-CwRmNRyr.js";
// packages/ui-vue/examples/navigation/menubar.vue
var C = /* @__PURE__ */ o({
	__name: "menubar",
	setup(o) {
		let C = n(!0), w = n("100");
		return (n, o) => (s(), t(a(x), null, {
			default: r(() => [i(a(b), null, {
				default: r(() => [i(a(f), null, {
					default: r(() => [...o[2] ||= [e("Файл", -1)]]),
					_: 1
				}), i(a(y), null, {
					default: r(() => [
						i(a(p), null, {
							default: r(() => [i(a(c), null, {
								default: r(() => [o[4] ||= e("Новый отчёт", -1), i(a(u), null, {
									default: r(() => [...o[3] ||= [e("Ctrl+N", -1)]]),
									_: 1
								})]),
								_: 1
							}), i(a(d), null, {
								default: r(() => [i(a(h), null, {
									default: r(() => [...o[5] ||= [e("Экспорт", -1)]]),
									_: 1
								}), i(a(v), null, {
									default: r(() => [i(a(c), null, {
										default: r(() => [...o[6] ||= [e("Excel", -1)]]),
										_: 1
									}), i(a(c), null, {
										default: r(() => [...o[7] ||= [e("PDF", -1)]]),
										_: 1
									})]),
									_: 1
								})]),
								_: 1
							})]),
							_: 1
						}),
						i(a(S)),
						i(a(c), { "data-variant": "destructive" }, {
							default: r(() => [...o[8] ||= [e("Удалить", -1)]]),
							_: 1
						})
					]),
					_: 1
				})]),
				_: 1
			}), i(a(b), null, {
				default: r(() => [i(a(f), null, {
					default: r(() => [...o[9] ||= [e("Вид", -1)]]),
					_: 1
				}), i(a(y), null, {
					default: r(() => [
						i(a(g), {
							modelValue: C.value,
							"onUpdate:modelValue": o[0] ||= (e) => C.value = e
						}, {
							default: r(() => [...o[10] ||= [e("Показывать сетку", -1)]]),
							_: 1
						}, 8, ["modelValue"]),
						i(a(S)),
						i(a(_), null, {
							default: r(() => [...o[11] ||= [e("Масштаб", -1)]]),
							_: 1
						}),
						i(a(l), {
							modelValue: w.value,
							"onUpdate:modelValue": o[1] ||= (e) => w.value = e
						}, {
							default: r(() => [i(a(m), { value: "100" }, {
								default: r(() => [...o[12] ||= [e("100%", -1)]]),
								_: 1
							}), i(a(m), { value: "150" }, {
								default: r(() => [...o[13] ||= [e("150%", -1)]]),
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
