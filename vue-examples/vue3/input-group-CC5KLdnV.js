import { $ as e, Ft as t, J as n, Kt as r, Q as i, bt as a, en as o, q as s, tt as c, xn as l } from "./PopperRoot-DIwaw-Cj.js";
import { $o as u, Fn as d, In as f, Ln as p, Pn as m, Rn as h, Tn as g, as as _, cs as v, kn as y, ts as b, wn as x, zn as S } from "./isolated-CWv4uJsU.js";
var C = v({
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
}), w = /* @__PURE__ */ c({
	__name: "input-group",
	setup(c) {
		let v = r(""), w = r("ivanov"), T = r(""), E = () => u.success("Адрес скопирован");
		return (r, c) => (a(), n(o(x), { class: "mgc:w-full mgc:max-w-xl" }, {
			default: t(() => [
				e(o(y), null, {
					default: t(() => [e(o(g), { for: "ig-search" }, {
						default: t(() => [...c[3] ||= [i("Поиск", -1)]]),
						_: 1
					}), e(o(S), null, {
						default: t(() => [e(o(m), null, {
							default: t(() => [e(o(b))]),
							_: 1
						}), e(o(f), {
							id: "ig-search",
							modelValue: v.value,
							"onUpdate:modelValue": c[0] ||= (e) => v.value = e,
							placeholder: "Номер заявки"
						}, null, 8, ["modelValue"])]),
						_: 1
					})]),
					_: 1
				}),
				e(o(y), null, {
					default: t(() => [e(o(g), { for: "ig-mail" }, {
						default: t(() => [...c[4] ||= [i("Почта", -1)]]),
						_: 1
					}), e(o(S), null, {
						default: t(() => [
							e(o(m), null, {
								default: t(() => [e(o(C))]),
								_: 1
							}),
							e(o(f), {
								id: "ig-mail",
								modelValue: w.value,
								"onUpdate:modelValue": c[1] ||= (e) => w.value = e
							}, null, 8, ["modelValue"]),
							e(o(m), { align: "inline-end" }, {
								default: t(() => [e(o(p), null, {
									default: t(() => [...c[5] ||= [i("@mgc-group.ru", -1)]]),
									_: 1
								}), e(o(d), {
									size: "icon-xs",
									onClick: E
								}, {
									default: t(() => [e(o(_)), c[6] ||= s("span", { class: "mgc:sr-only" }, "Скопировать", -1)]),
									_: 1
								})]),
								_: 1
							})
						]),
						_: 1
					})]),
					_: 1
				}),
				e(o(y), null, {
					default: t(() => [e(o(g), { for: "ig-reply" }, {
						default: t(() => [...c[7] ||= [i("Ответ мастеру", -1)]]),
						_: 1
					}), e(o(S), null, {
						default: t(() => [e(o(h), {
							id: "ig-reply",
							modelValue: T.value,
							"onUpdate:modelValue": c[2] ||= (e) => T.value = e,
							placeholder: "Что сделано"
						}, null, 8, ["modelValue"]), e(o(m), { align: "block-end" }, {
							default: t(() => [e(o(p), null, {
								default: t(() => [i(l(T.value.length) + " из 500", 1)]),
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
