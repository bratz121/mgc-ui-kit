import { $ as e, Ft as t, Kt as n, Q as r, X as i, bt as a, en as o, q as s, tt as c } from "./PopperRoot-DIwaw-Cj.js";
import { F as l, I as u, L as d, P as f, Qi as p, Xi as m, Zi as h, an as g, cs as _, er as v, fn as y, rn as b, ss as x, tn as S, tr as C } from "./isolated-CWv4uJsU.js";
var w = _({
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
}), T = _({
	name: "letter-b",
	size: 24,
	node: [["path", {
		d: "M6 12h9a4 4 0 010 8H7a1 1 0 01-1-1V5a1 1 0 011-1h7a4 4 0 010 8",
		key: "n8tvfh"
	}]],
	aliases: ["bold"]
}), E = { class: "mgc:flex mgc:flex-wrap mgc:items-center mgc:gap-4" }, D = /* @__PURE__ */ c({
	__name: "groups",
	setup(c) {
		let _ = n("week"), D = n(["bold"]), O = n(!1);
		return (n, c) => (a(), i("div", E, [
			e(o(f), null, {
				default: t(() => [
					e(o(d), { variant: "outline" }, {
						default: t(() => [...c[3] ||= [r("Сохранить", -1)]]),
						_: 1
					}),
					e(o(l)),
					e(o(S), null, {
						default: t(() => [e(o(y), { "as-child": "" }, {
							default: t(() => [e(o(d), {
								variant: "outline",
								size: "icon"
							}, {
								default: t(() => [e(o(x)), c[4] ||= s("span", { class: "mgc:sr-only" }, "Ещё способы сохранить", -1)]),
								_: 1
							})]),
							_: 1
						}), e(o(b), { align: "end" }, {
							default: t(() => [e(o(g), null, {
								default: t(() => [...c[5] ||= [r("Сохранить и закрыть", -1)]]),
								_: 1
							}), e(o(g), null, {
								default: t(() => [...c[6] ||= [r("Сохранить как черновик", -1)]]),
								_: 1
							})]),
							_: 1
						})]),
						_: 1
					})
				]),
				_: 1
			}),
			e(o(f), null, {
				default: t(() => [
					e(o(u), null, {
						default: t(() => [...c[7] ||= [r("Смена", -1)]]),
						_: 1
					}),
					e(o(d), { variant: "outline" }, {
						default: t(() => [...c[8] ||= [r("1", -1)]]),
						_: 1
					}),
					e(o(d), { variant: "outline" }, {
						default: t(() => [...c[9] ||= [r("2", -1)]]),
						_: 1
					})
				]),
				_: 1
			}),
			e(o(h), {
				modelValue: _.value,
				"onUpdate:modelValue": c[0] ||= (e) => _.value = e,
				type: "single",
				variant: "outline",
				spacing: 0,
				"aria-label": "Период"
			}, {
				default: t(() => [
					e(o(m), { value: "day" }, {
						default: t(() => [...c[10] ||= [r("День", -1)]]),
						_: 1
					}),
					e(o(m), { value: "week" }, {
						default: t(() => [...c[11] ||= [r("Неделя", -1)]]),
						_: 1
					}),
					e(o(m), { value: "month" }, {
						default: t(() => [...c[12] ||= [r("Месяц", -1)]]),
						_: 1
					})
				]),
				_: 1
			}, 8, ["modelValue"]),
			e(o(h), {
				modelValue: D.value,
				"onUpdate:modelValue": c[1] ||= (e) => D.value = e,
				type: "multiple",
				"aria-label": "Начертание"
			}, {
				default: t(() => [e(o(m), {
					value: "bold",
					"aria-label": "Жирный"
				}, {
					default: t(() => [e(o(T))]),
					_: 1
				}), e(o(m), {
					value: "italic",
					"aria-label": "Курсив"
				}, {
					default: t(() => [e(o(w))]),
					_: 1
				})]),
				_: 1
			}, 8, ["modelValue"]),
			e(o(p), {
				modelValue: O.value,
				"onUpdate:modelValue": c[2] ||= (e) => O.value = e,
				variant: "outline"
			}, {
				default: t(() => [...c[13] ||= [r("Только мои", -1)]]),
				_: 1
			}, 8, ["modelValue"]),
			e(o(C), null, {
				default: t(() => [e(o(v), null, {
					default: t(() => [...c[14] ||= [r("Ctrl", -1)]]),
					_: 1
				}), e(o(v), null, {
					default: t(() => [...c[15] ||= [r("K", -1)]]),
					_: 1
				})]),
				_: 1
			})
		]));
	}
});
export { D as default };
