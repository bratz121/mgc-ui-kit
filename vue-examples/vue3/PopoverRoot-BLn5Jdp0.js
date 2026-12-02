import { $t as e, C as t, Cn as n, Ct as r, D as i, It as a, J as o, K as s, Kt as c, Mt as l, Nt as u, T as d, bt as f, c as p, d as m, dt as h, en as g, nn as _, nt as v, ot as y, qt as b, t as x, tn as S, tt as C, xt as w, z as T } from "./PopperRoot-C2lkHtXO.js";
import { t as E } from "./useForwardProps-tIax53qk.js";
import { t as D } from "./useTriggerId-SwQt30M7.js";
// packages/ui-vue/node_modules/reka-ui/dist/shared/getActiveElement.js
function O() {
	let e = document.activeElement;
	if (e == null) return null;
	for (; e != null && e.shadowRoot != null && e.shadowRoot.activeElement != null;) e = e.shadowRoot.activeElement;
	return e;
}
// packages/ui-vue/node_modules/reka-ui/dist/shared/useEmitAsProps.js
function k(e) {
	let t = v(), r = t?.type.emits, i = {};
	return r?.length || console.warn(`No emitted event found. Please check component: ${t?.type.__name}`), r?.forEach((t) => {
		i[n(_(t))] = (...n) => e(t, ...n);
	}), i;
}
// packages/ui-vue/node_modules/reka-ui/dist/shared/useFocusGuards.js
var A = 0;
function ee(e = !0) {
	u((t) => {
		if (!i || !g(e)) return;
		let n = document.querySelectorAll("[data-reka-focus-guard]");
		document.body.insertAdjacentElement("afterbegin", n[0] ?? j()), document.body.insertAdjacentElement("beforeend", n[1] ?? j()), A++, t(() => {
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
var ie = d(() => b([]));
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
		let n = e, s = t, { currentRef: d, currentElement: g } = m(), _ = b(null), v = ae(), x = { parent: y($, void 0) };
		w($, x), l(g, (e) => {
			e && R.set(e, x);
		}, { immediate: !0 });
		let C = /*#__PURE__*/ c({
			paused: !1,
			pause() {
				this.paused = !0;
			},
			resume() {
				this.paused = !1, T();
			}
		});
		function T() {
			let e = g.value, t = _.value;
			if (!n.trapped || C.paused || !e || t === null) return;
			let r = O();
			r && B(e, r) ? _.value = r : e.contains(t) || Z(e);
		}
		u((e) => {
			if (!i) return;
			let t = g.value;
			if (!n.trapped) return;
			let r = t?.ownerDocument ?? document, a = t ? t.getRootNode() : r;
			function o(e) {
				if (C.paused || !t) return;
				let n = e.target;
				t.contains(n) ? _.value = n : Z(_.value, { select: !0 });
			}
			function s(e) {
				if (C.paused || !t) return;
				let n = e.relatedTarget;
				n !== null && (t.contains(n) || Z(_.value, { select: !0 }));
			}
			function c(e) {
				e.some((e) => e.removedNodes.length > 0) && T();
			}
			function l(e) {
				if (C.paused || !t) return;
				let n = e.composedPath()[0];
				B(t, n) || Z(_.value, { select: !0 });
			}
			a.addEventListener("focusin", o), a.addEventListener("focusout", s), a !== r && r.addEventListener("focusin", l);
			let u = new MutationObserver(c);
			t && u.observe(t, {
				childList: !0,
				subtree: !0
			}), e(() => {
				a.removeEventListener("focusin", o), a.removeEventListener("focusout", s), a !== r && r.removeEventListener("focusin", l), u.disconnect();
			});
		});
		function E(e, t) {
			let n = new CustomEvent(F, L), r = (e) => s("mountAutoFocus", e);
			e.addEventListener(F, r), e.dispatchEvent(n), e.removeEventListener(F, r), n.defaultPrevented || (V(U(e), { select: !0 }), O() === t && Z(e));
		}
		u(async (e) => {
			let t = g.value, r = !1;
			if (e(() => {
				r = !0;
			}), await h(), !t || r) return;
			n.present !== !1 && v.add(C);
			let i = O();
			!t.contains(i) && n.present !== !1 && E(t, i), e(() => {
				let e = new CustomEvent(I, L), n = (e) => {
					s("unmountAutoFocus", e);
				};
				t.addEventListener(I, n), x.focusLeftAtUnmount = z(t), t.dispatchEvent(e), t.setAttribute("data-focus-scope-unmounting", ""), setTimeout(() => {
					!e.defaultPrevented && !z(t) && Z(i ?? document.body, { select: !0 }), t.removeEventListener(I, n), v.remove(C), t.removeAttribute("data-focus-scope-unmounting"), x.focusLeftAtUnmount = void 0;
				}, 0);
			});
		}), l(() => n.present, async (e, t) => {
			if (!i) return;
			if (e === !1 && t === !0) {
				v.remove(C);
				return;
			}
			if (e !== !0 || t !== !1) return;
			v.add(C), await h();
			let n = g.value;
			if (!n) return;
			let r = O();
			n.contains(r) || E(n, r);
		});
		function D(e) {
			if (!n.loop && !n.trapped || C.paused) return;
			let t = e.key === "Tab" && !e.altKey && !e.ctrlKey && !e.metaKey, r = O();
			if (t && r) {
				let t = e.currentTarget, i = U(t), [a, o] = H(t, i);
				a && o ? Y(J(e.shiftKey ? [...i].reverse() : i, r), t) || (e.preventDefault(), n.loop && Z(e.shiftKey ? o : a, { select: !0 })) : r === t && e.preventDefault();
			}
		}
		return (t, n) => (f(), o(S(p), {
			ref_key: "currentRef",
			ref: d,
			tabindex: "-1",
			"as-child": e.asChild,
			as: e.as,
			onKeydown: D
		}, {
			default: a(() => [r(t.$slots, "default")]),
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
	setup(n, { emit: i }) {
		let s = n, c = i, { modal: l, unmountOnHide: u } = e(s), d = t(s, "open", c, {
			defaultValue: s.defaultOpen,
			passive: s.open === void 0
		}), p = b(), m = b(!1);
		return N("popover", ce(D({
			contentId: "",
			triggerId: "",
			modal: l,
			open: d,
			unmountOnHide: u,
			onOpenChange: (e) => {
				d.value = e;
			},
			onOpenToggle: () => {
				d.value = !d.value;
			},
			triggerElement: p,
			hasCustomAnchor: m
		}, ["triggerId", "contentId"])), s), (e, t) => (f(), o(S(x), { scope: "popover" }, {
			default: a(() => [r(e.$slots, "default", {
				open: S(d),
				close: () => d.value = !1
			})]),
			_: 3
		}));
	}
});
export { Z as a, W as c, P as d, N as f, O as g, k as h, B as i, q as l, ee as m, se as n, J as o, te as p, oe as r, z as s, le as t, M as u };
