import { $ as e, Jt as t, Lt as n, X as r, et as i, nn as a, nt as o, q as s, xt as c } from "./PopperRoot-B1MCp0uD.js";
import { An as l, Eo as u, G as d, H as f, Hr as p, Mn as m, On as h, To as g, U as _, Vr as v, W as y, ol as b, rl as x, wo as S, zn as C } from "./isolated-B96tTngu.js";
var w = b({
	name: "italic",
	size: 24,
	node: [
		["line", {
			x1: "19",
			x2: "10",
			y1: "4",
			y2: "4",
			key: "15jd3p"
		}],
		["line", {
			x1: "14",
			x2: "5",
			y1: "20",
			y2: "20",
			key: "bu0au3"
		}],
		["line", {
			x1: "15",
			x2: "9",
			y1: "4",
			y2: "20",
			key: "uljnxc"
		}]
	]
}), T = b({
	name: "letter-b",
	size: 24,
	node: [["path", {
		d: "M6 12h9a4 4 0 010 8H7a1 1 0 01-1-1V5a1 1 0 011-1h7a4 4 0 010 8",
		key: "n8tvfh"
	}]],
	aliases: ["bold"]
}), E = { class: "mgc:flex mgc:flex-wrap mgc:items-center mgc:gap-4" }, D = /* @__PURE__ */ o({
	__name: "groups",
	setup(o) {
		let b = t("week"), D = t(["bold"]), O = t(!1);
		return (t, o) => (c(), r("div", E, [
			i(a(f), null, {
				default: n(() => [
					i(a(d), { variant: "outline" }, {
						default: n(() => [...o[3] ||= [e("Сохранить", -1)]]),
						_: 1
					}),
					i(a(_)),
					i(a(h), null, {
						default: n(() => [i(a(C), { "as-child": "" }, {
							default: n(() => [i(a(d), {
								variant: "outline",
								size: "icon"
							}, {
								default: n(() => [i(a(x)), o[4] ||= s("span", { class: "mgc:sr-only" }, "Ещё способы сохранить", -1)]),
								_: 1
							})]),
							_: 1
						}), i(a(l), { align: "end" }, {
							default: n(() => [i(a(m), null, {
								default: n(() => [...o[5] ||= [e("Сохранить и закрыть", -1)]]),
								_: 1
							}), i(a(m), null, {
								default: n(() => [...o[6] ||= [e("Сохранить как черновик", -1)]]),
								_: 1
							})]),
							_: 1
						})]),
						_: 1
					})
				]),
				_: 1
			}),
			i(a(f), null, {
				default: n(() => [
					i(a(y), null, {
						default: n(() => [...o[7] ||= [e("Смена", -1)]]),
						_: 1
					}),
					i(a(d), { variant: "outline" }, {
						default: n(() => [...o[8] ||= [e("1", -1)]]),
						_: 1
					}),
					i(a(d), { variant: "outline" }, {
						default: n(() => [...o[9] ||= [e("2", -1)]]),
						_: 1
					})
				]),
				_: 1
			}),
			i(a(g), {
				modelValue: b.value,
				"onUpdate:modelValue": o[0] ||= (e) => b.value = e,
				type: "single",
				variant: "outline",
				spacing: 0,
				"aria-label": "Период"
			}, {
				default: n(() => [
					i(a(S), { value: "day" }, {
						default: n(() => [...o[10] ||= [e("День", -1)]]),
						_: 1
					}),
					i(a(S), { value: "week" }, {
						default: n(() => [...o[11] ||= [e("Неделя", -1)]]),
						_: 1
					}),
					i(a(S), { value: "month" }, {
						default: n(() => [...o[12] ||= [e("Месяц", -1)]]),
						_: 1
					})
				]),
				_: 1
			}, 8, ["modelValue"]),
			i(a(g), {
				modelValue: D.value,
				"onUpdate:modelValue": o[1] ||= (e) => D.value = e,
				type: "multiple",
				"aria-label": "Начертание"
			}, {
				default: n(() => [i(a(S), {
					value: "bold",
					"aria-label": "Жирный"
				}, {
					default: n(() => [i(a(T))]),
					_: 1
				}), i(a(S), {
					value: "italic",
					"aria-label": "Курсив"
				}, {
					default: n(() => [i(a(w))]),
					_: 1
				})]),
				_: 1
			}, 8, ["modelValue"]),
			i(a(u), {
				modelValue: O.value,
				"onUpdate:modelValue": o[2] ||= (e) => O.value = e,
				variant: "outline"
			}, {
				default: n(() => [...o[13] ||= [e("Только мои", -1)]]),
				_: 1
			}, 8, ["modelValue"]),
			i(a(p), null, {
				default: n(() => [i(a(v), null, {
					default: n(() => [...o[14] ||= [e("Ctrl", -1)]]),
					_: 1
				}), i(a(v), null, {
					default: n(() => [...o[15] ||= [e("K", -1)]]),
					_: 1
				})]),
				_: 1
			})
		]));
	}
});
export { D as default };
