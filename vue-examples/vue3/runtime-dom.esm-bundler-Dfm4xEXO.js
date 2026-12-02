import { W as e, Z as t, _n as n, an as r, cn as i, dn as a, fn as o, ft as s, gn as c, hn as l, in as u, ln as d, mn as ee, on as f, pn as p, rn as m, sn as h, un as g, vn as _, yn as v } from "./PopperRoot-B1MCp0uD.js";
// packages/ui-vue/node_modules/@vue/runtime-dom/dist/runtime-dom.esm-bundler.js
var y = void 0, b = typeof window < "u" && window.trustedTypes;
if (b) try {
	y = /* @__PURE__ */ b.createPolicy("vue", { createHTML: (e) => e });
} catch {}
var x = y ? (e) => y.createHTML(e) : (e) => e, te = "http://www.w3.org/2000/svg", ne = "http://www.w3.org/1998/Math/MathML", S = typeof document < "u" ? document : null, C = S && /* @__PURE__ */ S.createElement("template"), re = {
	insert: (e, t, n) => {
		t.insertBefore(e, n || null);
	},
	remove: (e) => {
		let t = e.parentNode;
		t && t.removeChild(e);
	},
	createElement: (e, t, n, r) => {
		let i = t === "svg" ? S.createElementNS(te, e) : t === "mathml" ? S.createElementNS(ne, e) : n ? S.createElement(e, { is: n }) : S.createElement(e);
		return e === "select" && r && r.multiple != null && i.setAttribute("multiple", r.multiple), i;
	},
	createText: (e) => S.createTextNode(e),
	createComment: (e) => S.createComment(e),
	setText: (e, t) => {
		e.nodeValue = t;
	},
	setElementText: (e, t) => {
		e.textContent = t;
	},
	parentNode: (e) => e.parentNode,
	nextSibling: (e) => e.nextSibling,
	querySelector: (e) => S.querySelector(e),
	setScopeId(e, t) {
		e.setAttribute(t, "");
	},
	insertStaticContent(e, t, n, r, i, a) {
		let o = n ? n.previousSibling : t.lastChild;
		if (i && (i === a || i.nextSibling)) for (; t.insertBefore(i.cloneNode(!0), n), i !== a && (i = i.nextSibling););
		else {
			C.innerHTML = x(r === "svg" ? `<svg>${e}</svg>` : r === "mathml" ? `<math>${e}</math>` : e);
			let i = C.content;
			if (r === "svg" || r === "mathml") {
				let e = i.firstChild;
				for (; e.firstChild;) i.appendChild(e.firstChild);
				i.removeChild(e);
			}
			t.insertBefore(i, n);
		}
		return [o ? o.nextSibling : t.firstChild, n ? n.previousSibling : t.lastChild];
	}
}, ie = /* @__PURE__ */ Symbol("_vtc");
function ae(e, t, n) {
	let r = e[ie];
	r && (t = (t ? [t, ...r] : [...r]).join(" ")), t == null ? e.removeAttribute("class") : n ? e.setAttribute("class", t) : e.className = t;
}
var w = /* @__PURE__ */ Symbol("_vod"), T = /* @__PURE__ */ Symbol("_vsh"), oe = {
	name: "show",
	beforeMount(e, { value: t }, { transition: n }) {
		e[w] = e.style.display === "none" ? "" : e.style.display, n && t ? n.beforeEnter(e) : E(e, t);
	},
	mounted(e, { value: t }, { transition: n }) {
		n && t && n.enter(e);
	},
	updated(e, { value: t, oldValue: n }, { transition: r }) {
		!t != !n && (r ? t ? (r.beforeEnter(e), E(e, !0), r.enter(e)) : r.leave(e, () => {
			E(e, !1);
		}) : E(e, t));
	},
	beforeUnmount(e, { value: t }) {
		E(e, t);
	}
};
function E(e, t) {
	e.style.display = t ? e[w] : "none", e[T] = !t;
}
var D = /* @__PURE__ */ Symbol(""), se = /(?:^|;)\s*display\s*:/;
function ce(e, t, n) {
	let r = e.style, i = l(n), a = !1;
	if (n && !i) {
		if (t) {
			if (l(t)) for (let e of t.split(";")) {
				let t = e.slice(0, e.indexOf(":")).trim();
				n[t] ?? k(r, t, "");
			}
			else for (let e in t) n[e] ?? k(r, e, "");
		}
		for (let i in n) {
			i === "display" && (a = !0);
			let o = n[i];
			o == null ? k(r, i, "") : ue(e, i, !l(t) && t ? t[i] : void 0, o) || k(r, i, o);
		}
	} else if (i) {
		if (t !== n) {
			let e = r[D];
			e && (n += ";" + e), r.cssText = n, a = se.test(n);
		}
	} else t && e.removeAttribute("style");
	w in e && (i && t === n || (e[w] = a ? r.display : ""), e[T] && (r.display = "none"));
}
var O = /\s*!important$/;
function k(e, t, n) {
	if (d(n)) n.forEach((n) => k(e, t, n));
	else if (n ??= "", t.startsWith("--")) O.test(n) ? e.setProperty(t, n.replace(O, ""), "important") : e.setProperty(t, n);
	else {
		let r = le(e, t);
		O.test(n) ? e.setProperty(f(r), n.replace(O, ""), "important") : e[r] = n;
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
	let r = m(t);
	if (r !== "filter" && r in e) return j[t] = r;
	r = u(r);
	for (let n = 0; n < A.length; n++) {
		let i = A[n] + r;
		if (i in e) return j[t] = i;
	}
	return t;
}
function ue(e, t, n, r) {
	return e.tagName === "TEXTAREA" && (t === "width" || t === "height") && l(r) && n === r;
}
var M = "http://www.w3.org/1999/xlink";
function N(e, t, n, r, i, a = ee(t)) {
	r && t.startsWith("xlink:") ? n == null ? e.removeAttributeNS(M, t.slice(6, t.length)) : e.setAttributeNS(M, t, n) : n == null || a && !h(n) ? e.removeAttribute(t) : e.setAttribute(t, a ? "" : c(n) ? String(n) : n);
}
function P(e, t, n, r, i) {
	if (t === "innerHTML" || t === "textContent") {
		n != null && (e[t] = t === "innerHTML" ? x(n) : n);
		return;
	}
	let a = e.tagName;
	if (t === "value" && a !== "PROGRESS" && !a.includes("-")) {
		let r = a === "OPTION" ? e.getAttribute("value") || "" : e.value, i = n == null ? e.type === "checkbox" ? "on" : "" : String(n);
		r === i && "_value" in e || (e.value = i), n ?? e.removeAttribute(t), e._value = n;
		return;
	}
	let o = !1;
	if (n === "" || n == null) {
		let r = typeof e[t];
		r === "boolean" ? n = h(n) : n == null && r === "string" ? (n = "", o = !0) : r === "number" && (n = 0, o = !0);
	}
	try {
		e[t] = n;
	} catch {}
	o && e.removeAttribute(i || t);
}
function F(e, t, n, r) {
	e.addEventListener(t, n, r);
}
function de(e, t, n, r) {
	e.removeEventListener(t, n, r);
}
var I = /* @__PURE__ */ Symbol("_vei");
function L(e, t, n, r, i = null) {
	let a = e[I] || (e[I] = {}), o = a[t];
	if (r && o) o.value = r;
	else {
		let [n, s] = B(t);
		r ? F(e, n, a[t] = pe(r, i), s) : o && (de(e, n, o, s), a[t] = void 0);
	}
}
var R = /(Once|Passive|Capture)$/, z = /^on:?(?:Once|Passive|Capture)$/;
function B(e) {
	let t, n;
	for (; (n = e.match(R)) && !z.test(e);) t ||= {}, e = e.slice(0, e.length - n[1].length), t[n[1].toLowerCase()] = !0;
	return [e[2] === ":" ? e.slice(3) : f(e.slice(2)), t];
}
var V = 0, H = /* @__PURE__ */ Promise.resolve(), fe = () => V ||= (H.then(() => V = 0), Date.now());
function pe(t, n) {
	let r = (t) => {
		if (!t._vts) t._vts = Date.now();
		else if (t._vts <= r.attached) return;
		let i = r.value;
		if (d(i)) {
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
	return r.value = t, r.attached = fe(), r;
}
var U = (e) => e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && e.charCodeAt(2) > 96 && e.charCodeAt(2) < 123, W = (e, t, n, r, i, s) => {
	let c = i === "svg";
	t === "class" ? ae(e, r, c) : t === "style" ? ce(e, n, r) : o(t) ? a(t) || L(e, t, n, r, s) : (t[0] === "." ? (t = t.slice(1), 1) : t[0] === "^" ? (t = t.slice(1), 0) : me(e, t, r, c)) ? (P(e, t, r), e.tagName.includes("-") || t !== "value" && t !== "checked" && t !== "selected" || N(e, t, r, c, s, t !== "value")) : e._isVueCE && (he(e, t) || e._def.__asyncLoader && (/[A-Z]/.test(t) || !l(r))) ? P(e, m(t), r, s, t) : (t === "true-value" ? e._trueValue = r : t === "false-value" && (e._falseValue = r), N(e, t, r, c));
};
function me(e, t, n, r) {
	if (r) return !!(t === "innerHTML" || t === "textContent" || t in e && U(t) && g(n));
	if (t === "spellcheck" || t === "draggable" || t === "translate" || t === "autocorrect" || t === "sandbox" && e.tagName === "IFRAME" || t === "form" || t === "list" && e.tagName === "INPUT" || t === "type" && e.tagName === "TEXTAREA") return !1;
	if (t === "width" || t === "height") {
		let t = e.tagName;
		if (t === "IMG" || t === "VIDEO" || t === "CANVAS" || t === "SOURCE") return !1;
	}
	return U(t) && l(n) ? !1 : t in e;
}
function he(e, t) {
	let n = e._def.props;
	if (!n) return !1;
	let r = m(t);
	return Array.isArray(n) ? n.some((e) => m(e) === r) : Object.keys(n).some((e) => m(e) === r);
}
var G = (e) => {
	let t = e.props["onUpdate:modelValue"] || !1;
	return d(t) ? (e) => i(t, e) : t;
};
function ge(e) {
	e.target.composing = !0;
}
function K(e) {
	let t = e.target;
	t.composing && (t.composing = !1, t.dispatchEvent(new Event("input")));
}
var q = /* @__PURE__ */ Symbol("_assign"), J = /* @__PURE__ */ Symbol("_initialValue");
function Y(e, t, n) {
	return t && (e = e.trim()), n && (e = v(e)), e;
}
var _e = {
	created(e, { modifiers: { lazy: t, trim: n, number: r } }, i) {
		e.parentNode && (e.type === "text" ? e[J] = e.defaultValue.replace(/[\r\n]/g, "") : e.type === "textarea" && (e[J] = e.defaultValue.replace(/\r\n?/g, "\n"))), e[q] = G(i);
		let a = r || i.props && i.props.type === "number";
		F(e, t ? "change" : "input", (t) => {
			t.target.composing || e[q](Y(e.value, n, a));
		}), (n || a) && F(e, "change", () => {
			e.value = Y(e.value, n, a);
		}), t || (F(e, "compositionstart", ge), F(e, "compositionend", K), F(e, "change", K));
	},
	mounted(e, { value: t, modifiers: { trim: n, number: r } }) {
		let i = t ?? "", a = e[J];
		delete e[J], a !== void 0 && (e.type === "text" || e.type === "textarea") && e.value !== a ? e[q](Y(e.value, n, r)) : e.value = i;
	},
	beforeUpdate(e, { value: t, oldValue: n, modifiers: { lazy: r, trim: i, number: a } }, o) {
		if (e[q] = G(o), e.composing) return;
		let s = (a || e.type === "number") && !/^0\d/.test(e.value) ? v(e.value) : e.value, c = t ?? "";
		if (s === c) return;
		let l = e.getRootNode();
		(l instanceof Document || l instanceof ShadowRoot) && l.activeElement === e && e.type !== "range" && (r && t === n || i && e.value.trim() === c) || (e.value = c);
	}
}, ve = {
	deep: !0,
	created(e, t, n) {
		e[q] = G(n), F(e, "change", () => {
			let t = e._modelValue, n = Q(e), r = e.checked, i = e[q];
			if (d(t)) {
				let e = _(t, n), a = e !== -1;
				if (r && !a) i(t.concat(n));
				else if (!r && a) {
					let n = [...t];
					n.splice(e, 1), i(n);
				}
			} else if (p(t)) {
				let e = new Set(t);
				r ? e.add(n) : e.delete(n), i(e);
			} else i($(e, r));
		});
	},
	mounted: X,
	beforeUpdate(e, t, n) {
		e[q] = G(n), X(e, t, n);
	}
};
function X(e, { value: t, oldValue: r }, i) {
	e._modelValue = t;
	let a;
	if (d(t)) a = _(t, i.props.value) > -1;
	else if (p(t)) a = t.has(i.props.value);
	else {
		if (t === r) return;
		a = n(t, $(e, !0));
	}
	e.checked !== a && (e.checked = a);
}
var ye = {
	deep: !0,
	created(e, { value: t, modifiers: { number: n } }, r) {
		e._modelValue = t, F(e, "change", () => {
			let t = Array.prototype.filter.call(e.options, (e) => e.selected).map((e) => n ? v(Q(e)) : Q(e)), r = e.multiple, i = r ? p(e._modelValue) ? new Set(t) : t : t[0], a = e._pendingValue = [r, r ? d(i) ? t.slice() : t : i];
			try {
				e[q](i);
			} finally {
				s(() => {
					e._pendingValue === a && (e._pendingValue = void 0);
				});
			}
		}), e[q] = G(r);
	},
	mounted(e, { value: t, modifiers: { number: n } }) {
		Z(e, t, n);
	},
	beforeUpdate(e, { value: t }, n) {
		e._modelValue = t, e[q] = G(n);
	},
	updated(e, { value: t, modifiers: { number: n } }) {
		let r = e._pendingValue;
		e._pendingValue = void 0, r && r[0] === e.multiple && be(t, r[1], r[0]) || Z(e, t, n);
	}
};
function be(e, t, r) {
	if (!r || d(e)) return n(e, t);
	if (p(e)) {
		if (e.size !== t.length) return !1;
		for (let n of t) if (!e.has(n)) return !1;
		return !0;
	}
	return !1;
}
function Z(e, t, r = !1) {
	let i = e.multiple, a = d(t);
	if (!i || a || p(t)) {
		for (let o = 0, s = e.options.length; o < s; o++) {
			let s = e.options[o], c = Q(s);
			if (i) {
				if (a) {
					let e = typeof c;
					s.selected = e === "string" || e === "number" ? t.some((e) => String(e) === String(c)) : _(t, c) > -1;
				} else s.selected = t.has(c) || r && typeof c == "string" && t.has(v(c));
			} else if (n(Q(s), t)) {
				e.selectedIndex !== o && (e.selectedIndex = o);
				return;
			}
		}
		!i && e.selectedIndex !== -1 && (e.selectedIndex = -1);
	}
}
function Q(e) {
	return "_value" in e ? e._value : e.value;
}
function $(e, t) {
	let n = t ? "_trueValue" : "_falseValue";
	return n in e ? e[n] : t;
}
var xe = [
	"ctrl",
	"shift",
	"alt",
	"meta"
], Se = {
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
	exact: (e, t) => xe.some((n) => e[`${n}Key`] && !t.includes(n))
}, Ce = (e, t) => {
	if (!e) return e;
	let n = e._withMods ||= {}, r = t.join(".");
	return n[r] || (n[r] = ((n, ...r) => {
		for (let e = 0; e < t.length; e++) {
			let r = Se[t[e]];
			if (r && r(n, t)) return;
		}
		return e(n, ...r);
	}));
}, we = {
	esc: "escape",
	space: " ",
	up: "arrow-up",
	left: "arrow-left",
	right: "arrow-right",
	down: "arrow-down",
	delete: "backspace"
}, Te = (e, t) => {
	let n = e._withKeys ||= {}, r = t.join(".");
	return n[r] || (n[r] = ((n) => {
		if (!("key" in n)) return;
		let r = f(n.key);
		if (t.some((e) => e === r || we[e] === r)) return e(n);
	}));
}, Ee = /* @__PURE__ */ r({ patchProp: W }, re), De;
function Oe() {
	return De ||= t(Ee);
}
var ke = ((...e) => {
	let t = Oe().createApp(...e), { mount: n } = t;
	return t.mount = (e) => {
		let r = je(e);
		if (!r) return;
		let i = t._component;
		g(i) || i.render || i.template || (i.template = r.innerHTML), r.nodeType === 1 && (r.textContent = "");
		let a = n(r, !1, Ae(r));
		return r instanceof Element && (r.removeAttribute("v-cloak"), r.setAttribute("data-v-app", "")), a;
	}, t;
});
function Ae(e) {
	if (e instanceof SVGElement) return "svg";
	if (typeof MathMLElement == "function" && e instanceof MathMLElement) return "mathml";
}
function je(e) {
	return l(e) ? document.querySelector(e) : e;
}
export { oe as a, _e as i, ve as n, Te as o, ye as r, Ce as s, ke as t };
