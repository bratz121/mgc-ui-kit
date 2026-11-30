import { $ as e, Ft as t, Q as n, St as r, V as i, X as a, bt as o, en as s, q as c, tt as l, xn as u } from "./PopperRoot-DIwaw-Cj.js";
import { Jn as d, Kn as f, L as p, Mi as m, Qn as h, Xn as g, Yn as _, Zn as v, ai as y, cs as b, hi as x, qn as S } from "./isolated-S2RZvPgx.js";
import { t as C } from "./wrench-BxZtS_N9.js";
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
}), T = { class: "mgc:grid mgc:w-full mgc:gap-6 mgc:md:grid-cols-2" }, E = { class: "mgc:p-3 mgc:text-sm" }, D = { class: "mgc:py-2" }, O = /* @__PURE__ */ l({
	__name: "items",
	setup(l) {
		return (l, b) => (o(), a("div", T, [e(s(g), null, {
			default: t(() => [e(s(f), {
				variant: "outline",
				role: "listitem"
			}, {
				default: t(() => [
					e(s(v), { variant: "icon" }, {
						default: t(() => [e(s(w))]),
						_: 1
					}),
					e(s(d), null, {
						default: t(() => [e(s(h), null, {
							default: t(() => [...b[0] ||= [n("Линия окраски №2", -1)]]),
							_: 1
						}), e(s(_), null, {
							default: t(() => [...b[1] ||= [n("Работает, OEE 82 %", -1)]]),
							_: 1
						})]),
						_: 1
					}),
					e(s(S), null, {
						default: t(() => [e(s(p), {
							size: "sm",
							variant: "outline"
						}, {
							default: t(() => [...b[2] ||= [n("Открыть", -1)]]),
							_: 1
						})]),
						_: 1
					})
				]),
				_: 1
			}), e(s(f), {
				variant: "outline",
				role: "listitem"
			}, {
				default: t(() => [
					e(s(v), { variant: "icon" }, {
						default: t(() => [e(s(C))]),
						_: 1
					}),
					e(s(d), null, {
						default: t(() => [e(s(h), null, {
							default: t(() => [...b[3] ||= [n("Сварочный робот R-12", -1)]]),
							_: 1
						}), e(s(_), null, {
							default: t(() => [...b[4] ||= [n("На обслуживании до 14:00", -1)]]),
							_: 1
						})]),
						_: 1
					}),
					e(s(S), null, {
						default: t(() => [e(s(m), { status: "waiting" })]),
						_: 1
					})
				]),
				_: 1
			})]),
			_: 1
		}), e(s(y), { class: "mgc:h-40 mgc:rounded-lg mgc:border" }, {
			default: t(() => [c("div", E, [(o(), a(i, null, r(12, (t) => c("div", { key: t }, [c("p", D, "Событие " + u(t), 1), e(s(x))])), 64))])]),
			_: 1
		})]));
	}
});
export { O as default };
