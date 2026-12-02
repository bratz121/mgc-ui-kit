import { $ as e, It as t, Q as n, X as r, bt as i, q as a, qt as o, tn as s, tt as c } from "./PopperRoot-C2lkHtXO.js";
import { As as l, F as u, I as d, L as f, Os as p, P as m, cn as h, cr as g, da as _, fa as v, hn as y, in as b, on as x, pa as S, sr as C } from "./isolated-Bg_zYGkT.js";
var w = l({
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
}), T = l({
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
		let l = o("week"), D = o(["bold"]), O = o(!1);
		return (o, c) => (i(), r("div", E, [
			e(s(m), null, {
				default: t(() => [
					e(s(f), { variant: "outline" }, {
						default: t(() => [...c[3] ||= [n("Сохранить", -1)]]),
						_: 1
					}),
					e(s(u)),
					e(s(b), null, {
						default: t(() => [e(s(y), { "as-child": "" }, {
							default: t(() => [e(s(f), {
								variant: "outline",
								size: "icon"
							}, {
								default: t(() => [e(s(p)), c[4] ||= a("span", { class: "mgc:sr-only" }, "Ещё способы сохранить", -1)]),
								_: 1
							})]),
							_: 1
						}), e(s(x), { align: "end" }, {
							default: t(() => [e(s(h), null, {
								default: t(() => [...c[5] ||= [n("Сохранить и закрыть", -1)]]),
								_: 1
							}), e(s(h), null, {
								default: t(() => [...c[6] ||= [n("Сохранить как черновик", -1)]]),
								_: 1
							})]),
							_: 1
						})]),
						_: 1
					})
				]),
				_: 1
			}),
			e(s(m), null, {
				default: t(() => [
					e(s(d), null, {
						default: t(() => [...c[7] ||= [n("Смена", -1)]]),
						_: 1
					}),
					e(s(f), { variant: "outline" }, {
						default: t(() => [...c[8] ||= [n("1", -1)]]),
						_: 1
					}),
					e(s(f), { variant: "outline" }, {
						default: t(() => [...c[9] ||= [n("2", -1)]]),
						_: 1
					})
				]),
				_: 1
			}),
			e(s(v), {
				modelValue: l.value,
				"onUpdate:modelValue": c[0] ||= (e) => l.value = e,
				type: "single",
				variant: "outline",
				spacing: 0,
				"aria-label": "Период"
			}, {
				default: t(() => [
					e(s(_), { value: "day" }, {
						default: t(() => [...c[10] ||= [n("День", -1)]]),
						_: 1
					}),
					e(s(_), { value: "week" }, {
						default: t(() => [...c[11] ||= [n("Неделя", -1)]]),
						_: 1
					}),
					e(s(_), { value: "month" }, {
						default: t(() => [...c[12] ||= [n("Месяц", -1)]]),
						_: 1
					})
				]),
				_: 1
			}, 8, ["modelValue"]),
			e(s(v), {
				modelValue: D.value,
				"onUpdate:modelValue": c[1] ||= (e) => D.value = e,
				type: "multiple",
				"aria-label": "Начертание"
			}, {
				default: t(() => [e(s(_), {
					value: "bold",
					"aria-label": "Жирный"
				}, {
					default: t(() => [e(s(T))]),
					_: 1
				}), e(s(_), {
					value: "italic",
					"aria-label": "Курсив"
				}, {
					default: t(() => [e(s(w))]),
					_: 1
				})]),
				_: 1
			}, 8, ["modelValue"]),
			e(s(S), {
				modelValue: O.value,
				"onUpdate:modelValue": c[2] ||= (e) => O.value = e,
				variant: "outline"
			}, {
				default: t(() => [...c[13] ||= [n("Только мои", -1)]]),
				_: 1
			}, 8, ["modelValue"]),
			e(s(g), null, {
				default: t(() => [e(s(C), null, {
					default: t(() => [...c[14] ||= [n("Ctrl", -1)]]),
					_: 1
				}), e(s(C), null, {
					default: t(() => [...c[15] ||= [n("K", -1)]]),
					_: 1
				})]),
				_: 1
			})
		]));
	}
});
export { D as default };
