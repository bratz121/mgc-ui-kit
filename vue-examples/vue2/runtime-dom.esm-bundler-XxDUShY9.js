import { W as e, Z as t, _n as n, an as r, cn as i, dn as a, dt as o, fn as s, gn as c, hn as l, in as u, ln as ee, mn as d, nn as f, on as te, pn as p, rn as ne, sn as m, tn as h, un as re } from "./PopperContent-DU5zgYLn.js";
// packages/ui-vue2/dist/lib/vendor/_vue/runtime-dom/dist/runtime-dom.esm-bundler.js
var g = void 0, _ = typeof window < "u" && window.trustedTypes;
if (_) try {
	g = /* @__PURE__ */ _.createPolicy("vue", { createHTML: (e) => e });
} catch {}
var v = g ? (e) => g.createHTML(e) : (e) => e, ie = "http://www.w3.org/2000/svg", ae = "http://www.w3.org/1998/Math/MathML", y = typeof document < "u" ? document : null, b = y && /* @__PURE__ */ y.createElement("template"), oe = {
	insert: (e, t, n) => {
		t.insertBefore(e, n || null);
	},
	remove: (e) => {
		let t = e.parentNode;
		t && t.removeChild(e);
	},
	createElement: (e, t, n, r) => {
		let i = t === "svg" ? y.createElementNS(ie, e) : t === "mathml" ? y.createElementNS(ae, e) : n ? y.createElement(e, { is: n }) : y.createElement(e);
		return e === "select" && r && r.multiple != null && i.setAttribute("multiple", r.multiple), i;
	},
	createText: (e) => y.createTextNode(e),
	createComment: (e) => y.createComment(e),
	setText: (e, t) => {
		e.nodeValue = t;
	},
	setElementText: (e, t) => {
		e.textContent = t;
	},
	parentNode: (e) => e.parentNode,
	nextSibling: (e) => e.nextSibling,
	querySelector: (e) => y.querySelector(e),
	setScopeId(e, t) {
		e.setAttribute(t, "");
	},
	insertStaticContent(e, t, n, r, i, a) {
		let o = n ? n.previousSibling : t.lastChild;
		if (i && (i === a || i.nextSibling)) for (; t.insertBefore(i.cloneNode(!0), n), i !== a && (i = i.nextSibling););
		else {
			b.innerHTML = v(r === "svg" ? `<svg>${e}</svg>` : r === "mathml" ? `<math>${e}</math>` : e);
			let i = b.content;
			if (r === "svg" || r === "mathml") {
				let e = i.firstChild;
				for (; e.firstChild;) i.appendChild(e.firstChild);
				i.removeChild(e);
			}
			t.insertBefore(i, n);
		}
		return [o ? o.nextSibling : t.firstChild, n ? n.previousSibling : t.lastChild];
	}
}, se = /* @__PURE__ */ Symbol("_vtc");
function ce(e, t, n) {
	let r = e[se];
	r && (t = (t ? [t, ...r] : [...r]).join(" ")), t == null ? e.removeAttribute("class") : n ? e.setAttribute("class", t) : e.className = t;
}
var x = /* @__PURE__ */ Symbol("_vod"), S = /* @__PURE__ */ Symbol("_vsh"), C = {
	name: "show",
	beforeMount(e, { value: t }, { transition: n }) {
		e[x] = e.style.display === "none" ? "" : e.style.display, n && t ? n.beforeEnter(e) : w(e, t);
	},
	mounted(e, { value: t }, { transition: n }) {
		n && t && n.enter(e);
	},
	updated(e, { value: t, oldValue: n }, { transition: r }) {
		!t != !n && (r ? t ? (r.beforeEnter(e), w(e, !0), r.enter(e)) : r.leave(e, () => {
			w(e, !1);
		}) : w(e, t));
	},
	beforeUnmount(e, { value: t }) {
		w(e, t);
	}
};
function w(e, t) {
	e.style.display = t ? e[x] : "none", e[S] = !t;
}
var T = /* @__PURE__ */ Symbol(""), E = /(?:^|;)\s*display\s*:/;
function D(e, t, n) {
	let r = e.style, i = p(n), a = !1;
	if (n && !i) {
		if (t) {
			if (p(t)) for (let e of t.split(";")) {
				let t = e.slice(0, e.indexOf(":")).trim();
				n[t] ?? k(r, t, "");
			}
			else for (let e in t) n[e] ?? k(r, e, "");
		}
		for (let i in n) {
			i === "display" && (a = !0);
			let o = n[i];
			o == null ? k(r, i, "") : ue(e, i, !p(t) && t ? t[i] : void 0, o) || k(r, i, o);
		}
	} else if (i) {
		if (t !== n) {
			let e = r[T];
			e && (n += ";" + e), r.cssText = n, a = E.test(n);
		}
	} else t && e.removeAttribute("style");
	x in e && (i && t === n || (e[x] = a ? r.display : ""), e[S] && (r.display = "none"));
}
var O = /\s*!important$/;
function k(e, t, n) {
	if (m(n)) n.forEach((n) => k(e, t, n));
	else if (n ??= "", t.startsWith("--")) O.test(n) ? e.setProperty(t, n.replace(O, ""), "important") : e.setProperty(t, n);
	else {
		let r = le(e, t);
		O.test(n) ? e.setProperty(u(r), n.replace(O, ""), "important") : e[r] = n;
	}
}
var A = [
	"Webkit",
	"Moz",
	"ms"
], j = {};
function le(e, t) {
	let n = j[t];
	if (n) return n;
	let r = h(t);
	if (r !== "filter" && r in e) return j[t] = r;
	r = f(r);
	for (let n = 0; n < A.length; n++) {
		let i = A[n] + r;
		if (i in e) return j[t] = i;
	}
	return t;
}
function ue(e, t, n, r) {
	return e.tagName === "TEXTAREA" && (t === "width" || t === "height") && p(r) && n === r;
}
var M = "http://www.w3.org/1999/xlink";
function N(e, t, n, i, a, o = s(t)) {
	i && t.startsWith("xlink:") ? n == null ? e.removeAttributeNS(M, t.slice(6, t.length)) : e.setAttributeNS(M, t, n) : n == null || o && !r(n) ? e.removeAttribute(t) : e.setAttribute(t, o ? "" : d(n) ? String(n) : n);
}
function P(e, t, n, i, a) {
	if (t === "innerHTML" || t === "textContent") {
		n != null && (e[t] = t === "innerHTML" ? v(n) : n);
		return;
	}
	let o = e.tagName;
	if (t === "value" && o !== "PROGRESS" && !o.includes("-")) {
		let r = o === "OPTION" ? e.getAttribute("value") || "" : e.value, i = n == null ? e.type === "checkbox" ? "on" : "" : String(n);
		r === i && "_value" in e || (e.value = i), n ?? e.removeAttribute(t), e._value = n;
		return;
	}
	let s = !1;
	if (n === "" || n == null) {
		let i = typeof e[t];
		i === "boolean" ? n = r(n) : n == null && i === "string" ? (n = "", s = !0) : i === "number" && (n = 0, s = !0);
	}
	try {
		e[t] = n;
	} catch {}
	s && e.removeAttribute(a || t);
}
function F(e, t, n, r) {
	e.addEventListener(t, n, r);
}
function I(e, t, n, r) {
	e.removeEventListener(t, n, r);
}
var L = /* @__PURE__ */ Symbol("_vei");
function R(e, t, n, r, i = null) {
	let a = e[L] || (e[L] = {}), o = a[t];
	if (r && o) o.value = r;
	else {
		let [n, s] = V(t);
		r ? F(e, n, a[t] = W(r, i), s) : o && (I(e, n, o, s), a[t] = void 0);
	}
}
var z = /(Once|Passive|Capture)$/, B = /^on:?(?:Once|Passive|Capture)$/;
function V(e) {
	let t, n;
	for (; (n = e.match(z)) && !B.test(e);) t ||= {}, e = e.slice(0, e.length - n[1].length), t[n[1].toLowerCase()] = !0;
	return [e[2] === ":" ? e.slice(3) : u(e.slice(2)), t];
}
var H = 0, U = /* @__PURE__ */ Promise.resolve(), de = () => H ||= (U.then(() => H = 0), Date.now());
function W(t, n) {
	let r = (t) => {
		if (!t._vts) t._vts = Date.now();
		else if (t._vts <= r.attached) return;
		let i = r.value;
		if (m(i)) {
			let r = t.stopImmediatePropagation;
			t.stopImmediatePropagation = () => {
				r.call(t), t._stopped = !0;
			};
			let a = i.slice(), o = [t];
			for (let r = 0; r < a.length && !t._stopped; r++) {
				let t = a[r];
				t && e(t, n, 5, o);
			}
		} else e(i, n, 5, [t]);
	};
	return r.value = t, r.attached = de(), r;
}
var G = (e) => e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && e.charCodeAt(2) > 96 && e.charCodeAt(2) < 123, fe = (e, t, n, r, i, a) => {
	let o = i === "svg";
	t === "class" ? ce(e, r, o) : t === "style" ? D(e, n, r) : re(t) ? ee(t) || R(e, t, n, r, a) : (t[0] === "." ? (t = t.slice(1), 1) : t[0] === "^" ? (t = t.slice(1), 0) : pe(e, t, r, o)) ? (P(e, t, r), e.tagName.includes("-") || t !== "value" && t !== "checked" && t !== "selected" || N(e, t, r, o, a, t !== "value")) : e._isVueCE && (me(e, t) || e._def.__asyncLoader && (/[A-Z]/.test(t) || !p(r))) ? P(e, h(t), r, a, t) : (t === "true-value" ? e._trueValue = r : t === "false-value" && (e._falseValue = r), N(e, t, r, o));
};
function pe(e, t, n, r) {
	if (r) return !!(t === "innerHTML" || t === "textContent" || t in e && G(t) && i(n));
	if (t === "spellcheck" || t === "draggable" || t === "translate" || t === "autocorrect" || t === "sandbox" && e.tagName === "IFRAME" || t === "form" || t === "list" && e.tagName === "INPUT" || t === "type" && e.tagName === "TEXTAREA") return !1;
	if (t === "width" || t === "height") {
		let t = e.tagName;
		if (t === "IMG" || t === "VIDEO" || t === "CANVAS" || t === "SOURCE") return !1;
	}
	return G(t) && p(n) ? !1 : t in e;
}
function me(e, t) {
	let n = e._def.props;
	if (!n) return !1;
	let r = h(t);
	return Array.isArray(n) ? n.some((e) => h(e) === r) : Object.keys(n).some((e) => h(e) === r);
}
var K = (e) => {
	let t = e.props["onUpdate:modelValue"] || !1;
	return m(t) ? (e) => te(t, e) : t;
};
function he(e) {
	e.target.composing = !0;
}
function q(e) {
	let t = e.target;
	t.composing && (t.composing = !1, t.dispatchEvent(new Event("input")));
}
var J = /* @__PURE__ */ Symbol("_assign"), Y = /* @__PURE__ */ Symbol("_initialValue");
function X(e, t, r) {
	return t && (e = e.trim()), r && (e = n(e)), e;
}
var ge = {
	created(e, { modifiers: { lazy: t, trim: n, number: r } }, i) {
		e.parentNode && (e.type === "text" ? e[Y] = e.defaultValue.replace(/[\r\n]/g, "") : e.type === "textarea" && (e[Y] = e.defaultValue.replace(/\r\n?/g, "\n"))), e[J] = K(i);
		let a = r || i.props && i.props.type === "number";
		F(e, t ? "change" : "input", (t) => {
			t.target.composing || e[J](X(e.value, n, a));
		}), (n || a) && F(e, "change", () => {
			e.value = X(e.value, n, a);
		}), t || (F(e, "compositionstart", he), F(e, "compositionend", q), F(e, "change", q));
	},
	mounted(e, { value: t, modifiers: { trim: n, number: r } }) {
		let i = t ?? "", a = e[Y];
		delete e[Y], a !== void 0 && (e.type === "text" || e.type === "textarea") && e.value !== a ? e[J](X(e.value, n, r)) : e.value = i;
	},
	beforeUpdate(e, { value: t, oldValue: r, modifiers: { lazy: i, trim: a, number: o } }, s) {
		if (e[J] = K(s), e.composing) return;
		let c = (o || e.type === "number") && !/^0\d/.test(e.value) ? n(e.value) : e.value, l = t ?? "";
		if (c === l) return;
		let u = e.getRootNode();
		(u instanceof Document || u instanceof ShadowRoot) && u.activeElement === e && e.type !== "range" && (i && t === r || a && e.value.trim() === l) || (e.value = l);
	}
}, _e = {
	deep: !0,
	created(e, { value: t, modifiers: { number: r } }, i) {
		e._modelValue = t, F(e, "change", () => {
			let t = Array.prototype.filter.call(e.options, (e) => e.selected).map((e) => r ? n(Q(e)) : Q(e)), i = e.multiple, s = i ? a(e._modelValue) ? new Set(t) : t : t[0], c = e._pendingValue = [i, i ? m(s) ? t.slice() : t : s];
			try {
				e[J](s);
			} finally {
				o(() => {
					e._pendingValue === c && (e._pendingValue = void 0);
				});
			}
		}), e[J] = K(i);
	},
	mounted(e, { value: t, modifiers: { number: n } }) {
		Z(e, t, n);
	},
	beforeUpdate(e, { value: t }, n) {
		e._modelValue = t, e[J] = K(n);
	},
	updated(e, { value: t, modifiers: { number: n } }) {
		let r = e._pendingValue;
		e._pendingValue = void 0, r && r[0] === e.multiple && ve(t, r[1], r[0]) || Z(e, t, n);
	}
};
function ve(e, t, n) {
	if (!n || m(e)) return l(e, t);
	if (a(e)) {
		if (e.size !== t.length) return !1;
		for (let n of t) if (!e.has(n)) return !1;
		return !0;
	}
	return !1;
}
function Z(e, t, r = !1) {
	let i = e.multiple, o = m(t);
	if (!i || o || a(t)) {
		for (let a = 0, s = e.options.length; a < s; a++) {
			let s = e.options[a], u = Q(s);
			if (i) {
				if (o) {
					let e = typeof u;
					s.selected = e === "string" || e === "number" ? t.some((e) => String(e) === String(u)) : c(t, u) > -1;
				} else s.selected = t.has(u) || r && typeof u == "string" && t.has(n(u));
			} else if (l(Q(s), t)) {
				e.selectedIndex !== a && (e.selectedIndex = a);
				return;
			}
		}
		!i && e.selectedIndex !== -1 && (e.selectedIndex = -1);
	}
}
function Q(e) {
	return "_value" in e ? e._value : e.value;
}
var ye = [
	"ctrl",
	"shift",
	"alt",
	"meta"
], be = {
	stop: (e) => e.stopPropagation(),
	prevent: (e) => e.preventDefault(),
	self: (e) => e.target !== e.currentTarget,
	ctrl: (e) => !e.ctrlKey,
	shift: (e) => !e.shiftKey,
	alt: (e) => !e.altKey,
	meta: (e) => !e.metaKey,
	left: (e) => "button" in e && e.button !== 0,
	middle: (e) => "button" in e && e.button !== 1,
	right: (e) => "button" in e && e.button !== 2,
	exact: (e, t) => ye.some((n) => e[`${n}Key`] && !t.includes(n))
}, xe = (e, t) => {
	if (!e) return e;
	let n = e._withMods ||= {}, r = t.join(".");
	return n[r] || (n[r] = ((n, ...r) => {
		for (let e = 0; e < t.length; e++) {
			let r = be[t[e]];
			if (r && r(n, t)) return;
		}
		return e(n, ...r);
	}));
}, Se = {
	esc: "escape",
	space: " ",
	up: "arrow-up",
	left: "arrow-left",
	right: "arrow-right",
	down: "arrow-down",
	delete: "backspace"
}, Ce = (e, t) => {
	let n = e._withKeys ||= {}, r = t.join(".");
	return n[r] || (n[r] = ((n) => {
		if (!("key" in n)) return;
		let r = u(n.key);
		if (t.some((e) => e === r || Se[e] === r)) return e(n);
	}));
}, we = /* @__PURE__ */ ne({ patchProp: fe }, oe), Te;
function $() {
	return Te ||= t(we);
}
var Ee = ((...e) => {
	$().render(...e);
}), De = ((...e) => {
	let t = $().createApp(...e), { mount: n } = t;
	return t.mount = (e) => {
		let r = ke(e);
		if (!r) return;
		let a = t._component;
		i(a) || a.render || a.template || (a.template = r.innerHTML), r.nodeType === 1 && (r.textContent = "");
		let o = n(r, !1, Oe(r));
		return r instanceof Element && (r.removeAttribute("v-cloak"), r.setAttribute("data-v-app", "")), o;
	}, t;
});
function Oe(e) {
	if (e instanceof SVGElement) return "svg";
	if (typeof MathMLElement == "function" && e instanceof MathMLElement) return "mathml";
}
function ke(e) {
	return p(e) ? document.querySelector(e) : e;
}
export { C as a, ge as i, Ee as n, Ce as o, _e as r, xe as s, De as t };
