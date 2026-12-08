import { $ as e, Cn as t, Ct as n, Lt as r, V as i, X as a, et as o, nn as s, nt as c, q as l, xt as u } from "./PopperRoot-B1MCp0uD.js";
import { Br as d, Fr as f, G as p, Ia as m, Ir as h, Lr as g, Pr as _, Rr as v, Ta as y, fl as b, io as x, zr as S } from "./isolated-B8xG9IF4.js";
import { t as C } from "./wrench-Bv9NHmCz.js";
var w = b({
	name: "factory",
	size: 24,
	node: [
		["path", {
			d: "M12 16h.01",
			key: "1drbdi"
		}],
		["path", {
			d: "M16 16h.01",
			key: "1f9h7w"
		}],
		["path", {
			d: "M3 19a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V8.5a.5.5 0 0 0-.769-.422l-4.462 2.844A.5.5 0 0 1 15 10.5v-2a.5.5 0 0 0-.769-.422L9.77 10.922A.5.5 0 0 1 9 10.5V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2z",
			key: "1iv0i2"
		}],
		["path", {
			d: "M8 16h.01",
			key: "18s6g9"
		}]
	]
}), T = { class: "mgc:grid mgc:w-full mgc:gap-6 mgc:md:grid-cols-2" }, E = { class: "mgc:p-3 mgc:text-sm" }, D = { class: "mgc:py-2" }, O = /* @__PURE__ */ c({
	__name: "items",
	setup(c) {
		return (c, b) => (u(), a("div", T, [o(s(v), null, {
			default: r(() => [o(s(_), {
				variant: "outline",
				role: "listitem"
			}, {
				default: r(() => [
					o(s(S), { variant: "icon" }, {
						default: r(() => [o(s(w))]),
						_: 1
					}),
					o(s(h), null, {
						default: r(() => [o(s(d), null, {
							default: r(() => [...b[0] ||= [e("Линия окраски №2", -1)]]),
							_: 1
						}), o(s(g), null, {
							default: r(() => [...b[1] ||= [e("Работает, OEE 82 %", -1)]]),
							_: 1
						})]),
						_: 1
					}),
					o(s(f), null, {
						default: r(() => [o(s(p), {
							size: "sm",
							variant: "outline"
						}, {
							default: r(() => [...b[2] ||= [e("Открыть", -1)]]),
							_: 1
						})]),
						_: 1
					})
				]),
				_: 1
			}), o(s(_), {
				variant: "outline",
				role: "listitem"
			}, {
				default: r(() => [
					o(s(S), { variant: "icon" }, {
						default: r(() => [o(s(C))]),
						_: 1
					}),
					o(s(h), null, {
						default: r(() => [o(s(d), null, {
							default: r(() => [...b[3] ||= [e("Сварочный робот R-12", -1)]]),
							_: 1
						}), o(s(g), null, {
							default: r(() => [...b[4] ||= [e("На обслуживании до 14:00", -1)]]),
							_: 1
						})]),
						_: 1
					}),
					o(s(f), null, {
						default: r(() => [o(s(x), { status: "waiting" })]),
						_: 1
					})
				]),
				_: 1
			})]),
			_: 1
		}), o(s(y), { class: "mgc:h-40 mgc:rounded-lg mgc:border" }, {
			default: r(() => [l("div", E, [(u(), a(i, null, n(12, (e) => l("div", { key: e }, [l("p", D, "Событие " + t(e), 1), o(s(m))])), 64))])]),
			_: 1
		})]));
	}
});
export { O as default };
