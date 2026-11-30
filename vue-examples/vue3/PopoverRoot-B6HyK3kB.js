import { $t as e, C as t, Ct as n, D as r, Ft as i, Gt as a, J as o, K as s, Kt as c, Mt as l, Qt as u, Sn as d, T as f, bt as p, c as m, d as h, dt as g, en as _, jt as v, nt as y, ot as b, t as x, tn as S, tt as C, xt as w, z as T } from "./PopperRoot-DIwaw-Cj.js";
import { t as E } from "./useForwardProps-CO7OjR_w.js";
import { t as D } from "./useTriggerId-6iNpLHMz.js";
// packages/ui-vue/node_modules/reka-ui/dist/shared/getActiveElement.js
function O() {
	let e = document.activeElement;
	if (e == null) return null;
	for (; e != null && e.shadowRoot != null && e.shadowRoot.activeElement != null;) e = e.shadowRoot.activeElement;
	return e;
}
// packages/ui-vue/node_modules/reka-ui/dist/shared/useEmitAsProps.js
function k(e) {
	let t = y(), n = t?.type.emits, r = {};
	return n?.length || console.warn(`No emitted event found. Please check component: ${t?.type.__name}`), n?.forEach((t) => {
		r[d(S(t))] = (...n) => e(t, ...n);
	}), r;
}
// packages/ui-vue/node_modules/reka-ui/dist/shared/useFocusGuards.js
var A = 0;
function ee(t = !0) {
	l((n) => {
		if (!r || !e(t)) return;
		let i = document.querySelectorAll("[data-reka-focus-guard]");
		document.body.insertAdjacentElement("afterbegin", i[0] ?? j()), document.body.insertAdjacentElement("beforeend", i[1] ?? j()), A++, n(() => {
			A === 1 && document.querySelectorAll("[data-reka-focus-guard]").forEach((e) => e.remove()), A--;
		});
	});
}
function j() {
	let e = document.createElement("span");
	return e.setAttribute("data-reka-focus-guard", ""), e.tabIndex = 0, e.style.outline = "none", e.style.opacity = "0", e.style.position = "fixed", e.style.pointerEvents = "none", e;
}
// packages/ui-vue/node_modules/reka-ui/dist/shared/useForwardPropsEmits.js
function te(e, t) {
	let n = E(e), r = t ? k(t) : {};
	return s(() => ({
		...n.value,
		...r
	}));
}
// packages/ui-vue/node_modules/reka-ui/dist/shared/useAgentRegistration.js
var ne = Symbol.for("reka-ui:agent"), M = globalThis[ne] ||= {};
function N(e, t, n, r, i) {
	M.root?.(e, t, n, r, i);
}
function P(e, t, n, r) {
	M.item?.(e, t, n, r);
}
// packages/ui-vue/node_modules/reka-ui/dist/FocusScope/utils.js
var F = "focusScope.autoFocusOnMount", I = "focusScope.autoFocusOnUnmount", L = {
	bubbles: !1,
	cancelable: !0
}, R = /* @__PURE__ */ new WeakMap();
function z(e) {
	let t = e?.ownerDocument;
	if (!t) return !1;
	let n = R.get(e);
	for (let e = n?.parent; e; e = e.parent) if (e.focusLeftAtUnmount !== void 0) return e.focusLeftAtUnmount;
	let r = t.activeElement;
	for (; r?.shadowRoot?.activeElement;) r = r.shadowRoot.activeElement;
	if (!r || r === t.body || r === t.documentElement) return !1;
	for (let t = r; t; t = t.parentElement ?? t.getRootNode().host ?? null) {
		if (t === e) return !1;
		for (let e = R.get(t); e; e = e.parent) if (e === n) return !1;
	}
	return !0;
}
function B(e, t) {
	let n = t;
	for (; n;) {
		if (e.contains(n)) return !0;
		n = n.getRootNode().host ?? null;
	}
	return !1;
}
function V(e, { select: t = !1 } = {}) {
	let n = O();
	for (let r of e) if (Z(r, { select: t }), O() !== n) return !0;
}
function H(e, t = U(e)) {
	return [Y(t, e), Y([...t].reverse(), e)];
}
function U(e) {
	let t = [], n = document.createTreeWalker(e, NodeFilter.SHOW_ELEMENT, { acceptNode: (e) => {
		let t = e.tagName === "INPUT" && e.type === "hidden";
		return W(e) || e.hidden || t ? NodeFilter.FILTER_SKIP : e.tabIndex >= 0 ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_SKIP;
	} });
	for (; n.nextNode();) t.push(n.currentNode);
	return q(t, e).sort((e, t) => e.tabIndex === t.tabIndex ? 0 : e.tabIndex === 0 ? 1 : t.tabIndex === 0 ? -1 : e.tabIndex - t.tabIndex);
}
function W(e) {
	return !!e.disabled || e.matches(":disabled");
}
function G(e) {
	return e?.tagName === "INPUT" && e.type === "radio";
}
function K(e, t) {
	return G(e) && G(t) && e.name !== "" && e.name === t.name && e.form === t.form && e.getRootNode() === t.getRootNode();
}
function q(e, t) {
	let n = e.filter((e) => G(e) && e.checked && e.name !== "" && !X(e, { upTo: t }));
	if (!n.length) return e;
	let r = O();
	return e.filter((e) => !G(e) || e === r || n.includes(e) || !n.some((t) => K(t, e)));
}
function J(e, t) {
	let n = e.indexOf(t);
	n === -1 && (n = e.findIndex((e) => K(e, t)));
	let r = G(t) ? [t] : [];
	return e.filter((e, t) => !G(e) || e.name === "" ? t > n : X(e, {}) || !e.checked && r.some((t) => K(t, e)) ? !1 : (r.push(e), t > n));
}
function Y(e, t) {
	for (let n of e) if (!X(n, { upTo: t })) return n;
}
function X(e, { upTo: t }) {
	if (getComputedStyle(e).visibility === "hidden") return !0;
	for (; e;) {
		if (t !== void 0 && e === t) return !1;
		if (getComputedStyle(e).display === "none") return !0;
		e = e.parentElement;
	}
	return !1;
}
function re(e) {
	return e instanceof HTMLInputElement && "select" in e;
}
function Z(e, { select: t = !1 } = {}) {
	if (e && e.focus) {
		let n = O();
		e.focus({ preventScroll: !0 }), e !== n && re(e) && t && e.select();
	}
}
// packages/ui-vue/node_modules/reka-ui/dist/FocusScope/stack.js
var ie = f(() => c([]));
function ae() {
	let e = ie();
	return {
		add(t) {
			let n = e.value[0];
			t !== n && n?.pause(), e.value = Q(e.value, t), e.value.unshift(t), t.resume();
		},
		remove(t) {
			e.value = Q(e.value, t), e.value[0]?.resume();
		}
	};
}
function Q(e, t) {
	let n = [...e], r = n.indexOf(t);
	return r !== -1 && n.splice(r, 1), n;
}
// packages/ui-vue/node_modules/reka-ui/dist/FocusScope/FocusScope.js
var $ = Symbol("FocusScopeNode"), oe = /* @__PURE__ */ C({
	__name: "FocusScope",
	props: {
		loop: {
			type: Boolean,
			required: !1,
			default: !1
		},
		trapped: {
			type: Boolean,
			required: !1,
			default: !1
		},
		present: {
			type: Boolean,
			required: !1,
			default: !0
		},
		asChild: {
			type: Boolean,
			required: !1
		},
		as: {
			type: [
				String,
				Object,
				Function
			],
			required: !1
		}
	},
	emits: ["mountAutoFocus", "unmountAutoFocus"],
	setup(e, { emit: t }) {
		let s = e, u = t, { currentRef: d, currentElement: f } = h(), y = c(null), x = ae(), S = { parent: b($, void 0) };
		w($, S), v(f, (e) => {
			e && R.set(e, S);
		}, { immediate: !0 });
		let C = /*#__PURE__*/ a({
			paused: !1,
			pause() {
				this.paused = !0;
			},
			resume() {
				this.paused = !1, T();
			}
		});
		function T() {
			let e = f.value, t = y.value;
			if (!s.trapped || C.paused || !e || t === null) return;
			let n = O();
			n && B(e, n) ? y.value = n : e.contains(t) || Z(e);
		}
		l((e) => {
			if (!r) return;
			let t = f.value;
			if (!s.trapped) return;
			let n = t?.ownerDocument ?? document, i = t ? t.getRootNode() : n;
			function a(e) {
				if (C.paused || !t) return;
				let n = e.target;
				t.contains(n) ? y.value = n : Z(y.value, { select: !0 });
			}
			function o(e) {
				if (C.paused || !t) return;
				let n = e.relatedTarget;
				n !== null && (t.contains(n) || Z(y.value, { select: !0 }));
			}
			function c(e) {
				e.some((e) => e.removedNodes.length > 0) && T();
			}
			function l(e) {
				if (C.paused || !t) return;
				let n = e.composedPath()[0];
				B(t, n) || Z(y.value, { select: !0 });
			}
			i.addEventListener("focusin", a), i.addEventListener("focusout", o), i !== n && n.addEventListener("focusin", l);
			let u = new MutationObserver(c);
			t && u.observe(t, {
				childList: !0,
				subtree: !0
			}), e(() => {
				i.removeEventListener("focusin", a), i.removeEventListener("focusout", o), i !== n && n.removeEventListener("focusin", l), u.disconnect();
			});
		});
		function E(e, t) {
			let n = new CustomEvent(F, L), r = (e) => u("mountAutoFocus", e);
			e.addEventListener(F, r), e.dispatchEvent(n), e.removeEventListener(F, r), n.defaultPrevented || (V(U(e), { select: !0 }), O() === t && Z(e));
		}
		l(async (e) => {
			let t = f.value, n = !1;
			if (e(() => {
				n = !0;
			}), await g(), !t || n) return;
			s.present !== !1 && x.add(C);
			let r = O();
			!t.contains(r) && s.present !== !1 && E(t, r), e(() => {
				let e = new CustomEvent(I, L), n = (e) => {
					u("unmountAutoFocus", e);
				};
				t.addEventListener(I, n), S.focusLeftAtUnmount = z(t), t.dispatchEvent(e), t.setAttribute("data-focus-scope-unmounting", ""), setTimeout(() => {
					!e.defaultPrevented && !z(t) && Z(r ?? document.body, { select: !0 }), t.removeEventListener(I, n), x.remove(C), t.removeAttribute("data-focus-scope-unmounting"), S.focusLeftAtUnmount = void 0;
				}, 0);
			});
		}), v(() => s.present, async (e, t) => {
			if (!r) return;
			if (e === !1 && t === !0) {
				x.remove(C);
				return;
			}
			if (e !== !0 || t !== !1) return;
			x.add(C), await g();
			let n = f.value;
			if (!n) return;
			let i = O();
			n.contains(i) || E(n, i);
		});
		function D(e) {
			if (!s.loop && !s.trapped || C.paused) return;
			let t = e.key === "Tab" && !e.altKey && !e.ctrlKey && !e.metaKey, n = O();
			if (t && n) {
				let t = e.currentTarget, r = U(t), [i, a] = H(t, r);
				i && a ? Y(J(e.shiftKey ? [...r].reverse() : r, n), t) || (e.preventDefault(), s.loop && Z(e.shiftKey ? a : i, { select: !0 })) : n === t && e.preventDefault();
			}
		}
		return (t, r) => (p(), o(_(m), {
			ref_key: "currentRef",
			ref: d,
			tabindex: "-1",
			"as-child": e.asChild,
			as: e.as,
			onKeydown: D
		}, {
			default: i(() => [n(t.$slots, "default")]),
			_: 3
		}, 8, ["as-child", "as"]));
	}
}), [se, ce] = /*#__PURE__*/ T("PopoverRoot"), le = /* @__PURE__ */ C({
	__name: "PopoverRoot",
	props: {
		defaultOpen: {
			type: Boolean,
			required: !1,
			default: !1
		},
		open: {
			type: Boolean,
			required: !1,
			default: void 0
		},
		modal: {
			type: Boolean,
			required: !1,
			default: !1
		},
		unmountOnHide: {
			type: Boolean,
			required: !1,
			default: !0
		}
	},
	emits: ["update:open"],
	setup(e, { emit: r }) {
		let a = e, s = r, { modal: l, unmountOnHide: d } = u(a), f = t(a, "open", s, {
			defaultValue: a.defaultOpen,
			passive: a.open === void 0
		}), m = c(), h = c(!1);
		return N("popover", ce(D({
			contentId: "",
			triggerId: "",
			modal: l,
			open: f,
			unmountOnHide: d,
			onOpenChange: (e) => {
				f.value = e;
			},
			onOpenToggle: () => {
				f.value = !f.value;
			},
			triggerElement: m,
			hasCustomAnchor: h
		}, ["triggerId", "contentId"])), a), (e, t) => (p(), o(_(x), { scope: "popover" }, {
			default: i(() => [n(e.$slots, "default", {
				open: _(f),
				close: () => f.value = !1
			})]),
			_: 3
		}));
	}
});
export { Z as a, W as c, P as d, N as f, O as g, k as h, B as i, q as l, ee as m, se as n, J as o, te as p, oe as r, z as s, le as t, M as u };
