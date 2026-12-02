import { $ as e, Cn as t, J as n, Jt as r, Lt as i, et as a, nn as o, nt as s, q as c, xt as l } from "./PopperRoot-B1MCp0uD.js";
import { Cr as u, Hc as d, Sr as f, Tr as p, Zc as m, br as h, er as g, or as _, rl as v, tr as y, wr as b, xr as x, zc as S } from "./isolated-CyEpcHjm.js";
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
}), w = /* @__PURE__ */ s({
	__name: "input-group",
	setup(s) {
		let v = r(""), w = r("ivanov"), T = r(""), E = () => S.success("Адрес скопирован");
		return (r, s) => (l(), n(o(g), { class: "mgc:w-full mgc:max-w-xl" }, {
			default: i(() => [
				a(o(_), null, {
					default: i(() => [a(o(y), { for: "ig-search" }, {
						default: i(() => [...s[3] ||= [e("Поиск", -1)]]),
						_: 1
					}), a(o(p), null, {
						default: i(() => [a(o(h), null, {
							default: i(() => [a(o(d))]),
							_: 1
						}), a(o(f), {
							id: "ig-search",
							modelValue: v.value,
							"onUpdate:modelValue": s[0] ||= (e) => v.value = e,
							placeholder: "Номер заявки"
						}, null, 8, ["modelValue"])]),
						_: 1
					})]),
					_: 1
				}),
				a(o(_), null, {
					default: i(() => [a(o(y), { for: "ig-mail" }, {
						default: i(() => [...s[4] ||= [e("Почта", -1)]]),
						_: 1
					}), a(o(p), null, {
						default: i(() => [
							a(o(h), null, {
								default: i(() => [a(o(C))]),
								_: 1
							}),
							a(o(f), {
								id: "ig-mail",
								modelValue: w.value,
								"onUpdate:modelValue": s[1] ||= (e) => w.value = e
							}, null, 8, ["modelValue"]),
							a(o(h), { align: "inline-end" }, {
								default: i(() => [a(o(u), null, {
									default: i(() => [...s[5] ||= [e("@mgc-group.ru", -1)]]),
									_: 1
								}), a(o(x), {
									size: "icon-xs",
									onClick: E
								}, {
									default: i(() => [a(o(m)), s[6] ||= c("span", { class: "mgc:sr-only" }, "Скопировать", -1)]),
									_: 1
								})]),
								_: 1
							})
						]),
						_: 1
					})]),
					_: 1
				}),
				a(o(_), null, {
					default: i(() => [a(o(y), { for: "ig-reply" }, {
						default: i(() => [...s[7] ||= [e("Ответ мастеру", -1)]]),
						_: 1
					}), a(o(p), null, {
						default: i(() => [a(o(b), {
							id: "ig-reply",
							modelValue: T.value,
							"onUpdate:modelValue": s[2] ||= (e) => T.value = e,
							placeholder: "Что сделано"
						}, null, 8, ["modelValue"]), a(o(h), { align: "block-end" }, {
							default: i(() => [a(o(u), null, {
								default: i(() => [e(t(T.value.length) + " из 500", 1)]),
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
