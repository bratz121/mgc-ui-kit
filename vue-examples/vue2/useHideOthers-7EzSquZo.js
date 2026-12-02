import { A as e, C as t, F as n, K as r, Mt as i, S as a, _ as o, d as s, dt as c, j as l, k as u, mt as d, qt as f, u as p } from "./PopperContent-C2PoOZ0T.js";
import { m } from "./PopoverRoot-C9cQVv-r.js";
// packages/ui-vue2/dist/lib/vendor/reka-ui/dist/shared/useBodyScrollLock.js
var h = Symbol("useBodyScrollLock"), g = u(() => {
	let n = f(/* @__PURE__ */ new Map()), a = f(), u, d = r(() => {
		for (let e of n.value.values()) if (e) return !0;
		return !1;
	}), m = o({ scrollBody: f(!0) }), g = null, _ = () => {
		u &&= (document.body.style.paddingRight = u.paddingRight, document.body.style.marginRight = u.marginRight, void 0), s(document, h), document.documentElement.style.removeProperty("--scrollbar-width"), document.body.style.overflow = a.value ?? "", l && g?.(), a.value = void 0;
	};
	return i(d, (n, r) => {
		if (!e) return;
		if (!n) {
			r && _();
			return;
		}
		a.value === void 0 && (a.value = document.body.style.overflow);
		let i = window.innerWidth - document.documentElement.clientWidth;
		if (i > 0) {
			let { style: e } = document.body;
			u ??= {
				paddingRight: e.paddingRight,
				marginRight: e.marginRight
			};
			let t = m.scrollBody?.value;
			if (t) {
				let n = typeof t == "object" ? t : {}, { padding: r = n.margin !== !0, margin: a = !1 } = n, o = getComputedStyle(document.body), s = (e, t) => e === !0 ? `${(Number.parseFloat(t) || 0) + i}px` : typeof e == "number" ? `${e}px` : String(e), c = r === !1 ? void 0 : s(r, o.paddingRight), l = a === !1 ? void 0 : s(a, o.marginRight);
				c !== void 0 && (e.paddingRight = c), l !== void 0 && (e.marginRight = l);
			}
			document.documentElement.style.setProperty("--scrollbar-width", `${i}px`), document.body.style.overflow = "hidden";
		}
		if (l) {
			let e, n = t(document, [
				"touchstart",
				"touchend",
				"touchcancel"
			], (t) => {
				let n = t.touches[0];
				e = t.type === "touchstart" && t.touches.length === 1 ? {
					identifier: n.identifier,
					x: n.clientX,
					y: n.clientY
				} : void 0;
			}, { passive: !0 }), r = t(document, "touchmove", (t) => {
				let n = t.touches[0];
				e && t.touches.length === 1 && n.identifier === e.identifier && Math.hypot(n.clientX - e.x, n.clientY - e.y) <= .01 || (e = void 0, y(t));
			}, { passive: !1 });
			g = () => {
				n(), r();
			};
		}
		c(() => {
			d.value && (p(document, h), document.body.style.overflow = "hidden");
		});
	}, {
		immediate: !0,
		flush: "sync"
	}), n;
});
function _(e) {
	let t = Math.random().toString(36).substring(2, 7), i = g();
	i.value.set(t, e ?? !1);
	let a = r({
		get: () => i.value.get(t) ?? !1,
		set: (e) => i.value.set(t, e)
	});
	return n(() => {
		i.value.delete(t);
	}), a;
}
function v(e) {
	let t = window.getComputedStyle(e);
	if (t.overflowX === "scroll" || t.overflowY === "scroll" || t.overflowX === "auto" && e.clientWidth < e.scrollWidth || t.overflowY === "auto" && e.clientHeight < e.scrollHeight) return !0;
	{
		let t = e.parentNode;
		return !(t instanceof Element) || t.tagName === "BODY" ? !1 : v(t);
	}
}
function y(e) {
	let t = e || window.event, n = t.target;
	return n instanceof Element && v(n) ? !1 : t.touches.length > 1 || (t.preventDefault && t.cancelable && t.preventDefault(), !1);
}
// packages/ui-vue2/dist/lib/vendor/aria-hidden/dist/es2015/index.js
var b = function(e) {
	return typeof document > "u" ? null : (Array.isArray(e) ? e[0] : e).ownerDocument.body;
}, x = /* @__PURE__ */ new WeakMap(), S = /* @__PURE__ */ new WeakMap(), C = {}, w = 0, T = function(e) {
	return e && (e.host || T(e.parentNode));
}, E = function(e, t) {
	return t.map(function(t) {
		if (e.contains(t)) return t;
		var n = T(t);
		return n && e.contains(n) ? n : (console.error("aria-hidden", t, "in not contained inside", e, ". Doing nothing"), null);
	}).filter(function(e) {
		return !!e;
	});
}, D = function(e, t, n, r) {
	var i = E(t, Array.isArray(e) ? e : [e]);
	C[n] || (C[n] = /* @__PURE__ */ new WeakMap());
	var a = C[n], o = [], s = /* @__PURE__ */ new Set(), c = new Set(i), l = function(e) {
		e && !s.has(e) && (s.add(e), l(e.parentNode));
	};
	i.forEach(l);
	var u = function(e) {
		e && !c.has(e) && Array.prototype.forEach.call(e.children, function(e) {
			if (s.has(e)) u(e);
			else try {
				var t = e.getAttribute(r), i = t !== null && t !== "false", c = (x.get(e) || 0) + 1, l = (a.get(e) || 0) + 1;
				x.set(e, c), a.set(e, l), o.push(e), c === 1 && i && S.set(e, !0), l === 1 && e.setAttribute(n, "true"), i || e.setAttribute(r, "true");
			} catch (t) {
				console.error("aria-hidden: cannot operate on ", e, t);
			}
		});
	};
	return u(t), s.clear(), w++, function() {
		o.forEach(function(e) {
			var t = x.get(e) - 1, i = a.get(e) - 1;
			x.set(e, t), a.set(e, i), t || (S.has(e) || e.removeAttribute(r), S.delete(e)), i || e.removeAttribute(n);
		}), w--, w || (x = /* @__PURE__ */ new WeakMap(), x = /* @__PURE__ */ new WeakMap(), S = /* @__PURE__ */ new WeakMap(), C = {});
	};
}, O = function(e, t, n) {
	n === void 0 && (n = "data-aria-hidden");
	var r = Array.from(Array.isArray(e) ? e : [e]), i = t || b(e);
	return i ? (r.push.apply(r, Array.from(i.querySelectorAll("[aria-live], script"))), D(r, i, n, "aria-hidden")) : function() {
		return null;
	};
};
// packages/ui-vue2/dist/lib/vendor/reka-ui/dist/shared/useHideOthers.js
function k(e) {
	let t;
	function n() {
		t?.(), t = void 0;
	}
	i(() => a(e), async (e, r, i) => {
		if (n(), !e) return;
		let a = !1;
		if (i(() => {
			a = !0;
		}), await c(), await c(), a) return;
		let o = !1;
		try {
			o = !!e?.closest("[popover]:not(:popover-open)");
		} catch {}
		o || (m.hiding?.(), t = O(e));
	}, { flush: "sync" }), d(n);
}
export { _ as n, k as t };
