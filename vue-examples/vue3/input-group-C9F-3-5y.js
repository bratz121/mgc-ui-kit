import { $ as e, It as t, J as n, Q as r, Sn as i, bt as a, q as o, qt as s, tn as c, tt as l } from "./PopperRoot-C2lkHtXO.js";
import { As as u, Gn as d, Hn as f, Kn as p, Nn as m, On as h, Ts as g, Un as _, Vn as v, Wn as y, hs as b, kn as x, vs as S } from "./isolated-Bg_zYGkT.js";
var C = u({
	name: "at-sign",
	size: 24,
	node: [["circle", {
		cx: "12",
		cy: "12",
		r: "4",
		key: "4exip2"
	}], ["path", {
		d: "M16 8v5a3 3 0 0 0 6 0v-1a10 10 0 1 0-4 8",
		key: "7n84p3"
	}]]
}), w = /* @__PURE__ */ l({
	__name: "input-group",
	setup(l) {
		let u = s(""), w = s("ivanov"), T = s(""), E = () => b.success("Адрес скопирован");
		return (s, l) => (a(), n(c(h), { class: "mgc:w-full mgc:max-w-xl" }, {
			default: t(() => [
				e(c(m), null, {
					default: t(() => [e(c(x), { for: "ig-search" }, {
						default: t(() => [...l[3] ||= [r("Поиск", -1)]]),
						_: 1
					}), e(c(p), null, {
						default: t(() => [e(c(v), null, {
							default: t(() => [e(c(S))]),
							_: 1
						}), e(c(_), {
							id: "ig-search",
							modelValue: u.value,
							"onUpdate:modelValue": l[0] ||= (e) => u.value = e,
							placeholder: "Номер заявки"
						}, null, 8, ["modelValue"])]),
						_: 1
					})]),
					_: 1
				}),
				e(c(m), null, {
					default: t(() => [e(c(x), { for: "ig-mail" }, {
						default: t(() => [...l[4] ||= [r("Почта", -1)]]),
						_: 1
					}), e(c(p), null, {
						default: t(() => [
							e(c(v), null, {
								default: t(() => [e(c(C))]),
								_: 1
							}),
							e(c(_), {
								id: "ig-mail",
								modelValue: w.value,
								"onUpdate:modelValue": l[1] ||= (e) => w.value = e
							}, null, 8, ["modelValue"]),
							e(c(v), { align: "inline-end" }, {
								default: t(() => [e(c(y), null, {
									default: t(() => [...l[5] ||= [r("@mgc-group.ru", -1)]]),
									_: 1
								}), e(c(f), {
									size: "icon-xs",
									onClick: E
								}, {
									default: t(() => [e(c(g)), l[6] ||= o("span", { class: "mgc:sr-only" }, "Скопировать", -1)]),
									_: 1
								})]),
								_: 1
							})
						]),
						_: 1
					})]),
					_: 1
				}),
				e(c(m), null, {
					default: t(() => [e(c(x), { for: "ig-reply" }, {
						default: t(() => [...l[7] ||= [r("Ответ мастеру", -1)]]),
						_: 1
					}), e(c(p), null, {
						default: t(() => [e(c(d), {
							id: "ig-reply",
							modelValue: T.value,
							"onUpdate:modelValue": l[2] ||= (e) => T.value = e,
							placeholder: "Что сделано"
						}, null, 8, ["modelValue"]), e(c(v), { align: "block-end" }, {
							default: t(() => [e(c(y), null, {
								default: t(() => [r(i(T.value.length) + " из 500", 1)]),
								_: 1
							})]),
							_: 1
						})]),
						_: 1
					})]),
					_: 1
				})
			]),
			_: 1
		}));
	}
});
export { w as default };
