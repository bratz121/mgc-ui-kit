// packages/ui-vue2/dist/lib/vendor/_vue/shared/dist/shared.esm-bundler.js
// @__NO_SIDE_EFFECTS__
function e(e) {
	let t = /* @__PURE__ */ Object.create(null);
	for (let n of e.split(",")) t[n] = 1;
	return (e) => e in t;
}
var t = {}, n = [], r = () => {}, i = () => !1, a = (e) => e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && (e.charCodeAt(2) > 122 || e.charCodeAt(2) < 97), o = (e) => e.startsWith("onUpdate:"), s = Object.assign, c = (e, t) => {
	let n = e.indexOf(t);
	n > -1 && e.splice(n, 1);
}, l = Object.prototype.hasOwnProperty, u = (e, t) => l.call(e, t), d = Array.isArray, f = (e) => x(e) === "[object Map]", p = (e) => x(e) === "[object Set]", m = (e) => x(e) === "[object Date]", h = (e) => typeof e == "function", g = (e) => typeof e == "string", _ = (e) => typeof e == "symbol", v = (e) => typeof e == "object" && !!e, y = (e) => (v(e) || h(e)) && h(e.then) && h(e.catch), b = Object.prototype.toString, x = (e) => b.call(e), S = (e) => x(e).slice(8, -1), C = (e) => x(e) === "[object Object]", w = (e) => g(e) && e !== "NaN" && e[0] !== "-" && "" + parseInt(e, 10) === e, T = /* @__PURE__ */ e(",key,ref,ref_for,ref_key,onVnodeBeforeMount,onVnodeMounted,onVnodeBeforeUpdate,onVnodeUpdated,onVnodeBeforeUnmount,onVnodeUnmounted"), ee = 1e4, te = (e) => {
	let t = /* @__PURE__ */ Object.create(null), n = 0;
	return ((r) => {
		let i = t[r];
		return i === void 0 ? (++n > ee && (t = /* @__PURE__ */ Object.create(null), n = 1), t[r] = e(r)) : i;
	});
}, ne = /-\w/g, E = /* @__PURE__ */ te((e) => e.replace(ne, (e) => e.slice(1).toUpperCase())), re = /\B([A-Z])/g, D = /* @__PURE__ */ te((e) => e.replace(re, "-$1").toLowerCase()), ie = /* @__PURE__ */ te((e) => e.charAt(0).toUpperCase() + e.slice(1)), ae = /* @__PURE__ */ te((e) => e ? `on${ie(e)}` : ""), O = (e, t) => !Object.is(e, t), k = (e, ...t) => {
	for (let n = 0; n < e.length; n++) e[n](...t);
}, oe = (e, t, n, r = !1) => {
	Object.defineProperty(e, t, {
		configurable: !0,
		enumerable: !1,
		writable: r,
		value: n
	});
}, se = (e) => {
	let t = parseFloat(e);
	return isNaN(t) ? e : t;
}, ce, le = () => ce ||= typeof globalThis < "u" ? globalThis : typeof self < "u" ? self : typeof window < "u" ? window : typeof global < "u" ? global : {};
function ue(e) {
	if (d(e)) {
		let t = {};
		for (let n = 0; n < e.length; n++) {
			let r = e[n], i = g(r) ? me(r) : ue(r);
			if (i) for (let e in i) t[e] = i[e];
		}
		return t;
	}
	if (g(e) || v(e)) return e;
}
var de = /;(?![^(]*\))/g, fe = /:([^]+)/, pe = /"(?:[^"\\]|\\[^])*"|'(?:[^'\\]|\\[^])*'|\\[^]|\/\*[^]*?\*\//g;
function me(e) {
	let t = {};
	return e.replace(pe, (e) => e.startsWith("/*") ? "" : e).split(de).forEach((e) => {
		if (e) {
			let n = e.split(fe);
			n.length > 1 && (t[n[0].trim()] = n[1].trim());
		}
	}), t;
}
function he(e) {
	let t = "";
	if (g(e)) t = e;
	else if (d(e)) for (let n = 0; n < e.length; n++) {
		let r = he(e[n]);
		r && (t += r + " ");
	}
	else if (v(e)) for (let n in e) e[n] && (t += n + " ");
	return t.trim();
}
function ge(e) {
	if (!e) return null;
	let { class: t, style: n } = e;
	return t && !g(t) && (e.class = he(t)), n && (e.style = ue(n)), e;
}
var _e = "itemscope,allowfullscreen,disablepictureinpicture,disableremoteplayback,formnovalidate,ismap,nomodule,novalidate,playsinline,readonly", ve = /* @__PURE__ */ e(_e);
_e + "";
function ye(e) {
	return !!e || e === "";
}
function be(e, t, n) {
	if (e.length !== t.length) return !1;
	let r = !0;
	for (let i = 0; r && i < e.length; i++) r = we(e[i], t[i], n);
	return r;
}
function xe(e, t, n) {
	if (e.size !== t.size) return !1;
	let r = Array.from(t), i = new Uint8Array(r.length);
	for (let t of e) {
		let e = -1;
		for (let a = 0; a < r.length; a++) if (!i[a] && we(t, r[a], n)) {
			e = a;
			break;
		}
		if (e < 0) return !1;
		i[e] = 1;
	}
	return !0;
}
function Se(e, t, n) {
	let r = f(e), i = f(t);
	if (r || i || (r = p(e), i = p(t), r || i)) return r && i ? xe(e, t, n) : !1;
	if (Object.keys(e).length !== Object.keys(t).length) return !1;
	for (let r in e) {
		let i = u(e, r), a = u(t, r);
		if (i && !a || !i && a || !we(e[r], t[r], n)) return !1;
	}
	return Ee(e) === Ee(t);
}
function Ce(e, t, n, r) {
	n ||= [/* @__PURE__ */ new Map(), /* @__PURE__ */ new Map()];
	let [i, a] = n;
	if (i.has(e) || a.has(t)) return i.get(e) === t && a.get(t) === e;
	i.set(e, t), a.set(t, e);
	let o = r(e, t, n);
	return i.delete(e), a.delete(t), o;
}
function we(e, t, n) {
	if (e === t) return !0;
	let r = m(e), i = m(t);
	return r || i ? r && i ? e.getTime() === t.getTime() : !1 : (r = _(e), i = _(t), r || i ? e === t : (r = d(e), i = d(t), r || i ? r && i ? Ce(e, t, n, be) : !1 : (r = v(e), i = v(t), r || i ? !r || !i ? !1 : Ce(e, t, n, Se) : String(e) === String(t))));
}
function Te(e, t) {
	return e.findIndex((e) => we(e, t));
}
function Ee(e) {
	return Object.getPrototypeOf(e) === null && e[Symbol.toPrimitive] == null && typeof e.toString != "function" && typeof e.valueOf != "function" ? x(e) : String(e);
}
var De = (e) => !!(e && e.__v_isRef === !0), Oe = (e) => g(e) ? e : e == null ? "" : d(e) || v(e) && (e.toString === b || !h(e.toString)) ? De(e) ? Oe(e.value) : JSON.stringify(e, ke, 2) : String(e), ke = (e, t) => De(t) ? ke(e, t.value) : f(t) ? { [`Map(${t.size})`]: [...t.entries()].reduce((e, [t, n], r) => (e[Ae(t, r) + " =>"] = n, e), {}) } : p(t) ? { [`Set(${t.size})`]: [...t.values()].map((e) => Ae(e)) } : _(t) ? Ae(t) : v(t) && !d(t) && !C(t) ? String(t) : t, Ae = (e, t = "") => _(e) ? `Symbol(${e.description ?? t})` : e, A, je = class {
	constructor(e = !1) {
		this.detached = e, this._active = !0, this._on = 0, this.effects = [], this.cleanups = [], this._isPaused = !1, this._warnOnRun = !0, this.__v_skip = !0, !e && A && (A.active ? (this.parent = A, this.index = (A.scopes || (A.scopes = [])).push(this) - 1) : (this._active = !1, this._warnOnRun = !1));
	}
	get active() {
		return this._active;
	}
	pause() {
		if (this._active) {
			this._isPaused = !0;
			let e, t;
			if (this.scopes) {
				let n = this.scopes.slice();
				for (e = 0, t = n.length; e < t; e++) n[e].pause();
			}
			for (e = 0, t = this.effects.length; e < t; e++) this.effects[e].pause();
		}
	}
	resume() {
		if (this._active && this._isPaused) {
			this._isPaused = !1;
			let e, t;
			if (this.scopes) {
				let n = this.scopes.slice();
				for (e = 0, t = n.length; e < t; e++) n[e].resume();
			}
			let n = this.effects.slice();
			for (e = 0, t = n.length; e < t; e++) n[e].resume();
		}
	}
	run(e) {
		if (this._active) {
			let t = A;
			try {
				return A = this, e();
			} finally {
				A = t;
			}
		}
	}
	on() {
		++this._on === 1 && (this.prevScope = A, A = this);
	}
	off() {
		if (this._on > 0 && --this._on === 0) {
			if (A === this) A = this.prevScope;
			else {
				let e = A;
				for (; e;) {
					if (e.prevScope === this) {
						e.prevScope = this.prevScope;
						break;
					}
					e = e.prevScope;
				}
			}
			this.prevScope = void 0;
		}
	}
	stop(e) {
		if (this._active) {
			this._active = !1;
			let t, n;
			for (t = 0, n = this.effects.length; t < n; t++) this.effects[t].stop();
			for (this.effects.length = 0, t = 0, n = this.cleanups.length; t < n; t++) this.cleanups[t]();
			if (this.cleanups.length = 0, this.scopes) {
				let e = this.scopes.slice();
				for (t = 0, n = e.length; t < n; t++) e[t].stop(!0);
				this.scopes.length = 0;
			}
			if (!this.detached && this.parent && !e) {
				let e = this.parent.scopes.pop();
				e && e !== this && (this.parent.scopes[this.index] = e, e.index = this.index);
			}
			this.parent = void 0;
		}
	}
};
function Me(e) {
	return new je(e);
}
function Ne() {
	return A;
}
function Pe(e, t = !1) {
	A && (A.active ? A.cleanups.push(e) : e());
}
var j, Fe = /* @__PURE__ */ new WeakSet(), Ie = class {
	constructor(e) {
		this.fn = e, this.deps = void 0, this.depsTail = void 0, this.flags = 5, this.next = void 0, this.cleanup = void 0, this.scheduler = void 0, A && (A.active ? A.effects.push(this) : this.flags &= -2);
	}
	pause() {
		this.flags |= 64;
	}
	resume() {
		this.flags & 64 && (this.flags &= -65, Fe.has(this) && (Fe.delete(this), this.trigger()));
	}
	notify() {
		this.flags & 2 && !(this.flags & 32) || this.flags & 8 || Be(this);
	}
	run() {
		if (!(this.flags & 1)) return this.fn();
		this.flags |= 2, $e(this), Ue(this);
		let e = j, t = Ye;
		j = this, Ye = !0;
		try {
			return this.fn();
		} finally {
			We(this), j = e, Ye = t, this.flags &= -3;
		}
	}
	stop() {
		if (this.flags & 1) {
			for (let e = this.deps; e; e = e.nextDep) qe(e);
			this.deps = this.depsTail = void 0, $e(this), this.onStop && this.onStop(), this.flags &= -2;
		}
	}
	trigger() {
		this.flags & 64 ? Fe.add(this) : this.scheduler ? this.scheduler() : this.runIfDirty();
	}
	runIfDirty() {
		Ge(this) && this.run();
	}
	get dirty() {
		return Ge(this);
	}
}, Le = 0, Re, ze;
function Be(e, t = !1) {
	e.flags |= 8, t ? (e.next = ze, ze = e) : (e.next = Re, Re = e);
}
function Ve() {
	Le++;
}
function He() {
	if (--Le > 0) return;
	if (ze) {
		let e = ze;
		for (ze = void 0; e;) {
			let t = e.next;
			e.next = void 0, e.flags &= -9, e = t;
		}
	}
	let e;
	for (; Re;) {
		let t = Re;
		for (Re = void 0; t;) {
			let n = t.next;
			if (t.next = void 0, t.flags &= -9, t.flags & 1) try {
				t.trigger();
			} catch (t) {
				e ||= t;
			}
			t = n;
		}
	}
	if (e) throw e;
}
function Ue(e) {
	for (let t = e.deps; t; t = t.nextDep) t.version = -1, t.prevActiveLink = t.dep.activeLink, t.dep.activeLink = t;
}
function We(e) {
	let t, n = e.depsTail, r = n;
	for (; r;) {
		let e = r.prevDep;
		r.version === -1 ? (r === n && (n = e), qe(r), Je(r)) : t = r, r.dep.activeLink = r.prevActiveLink, r.prevActiveLink = void 0, r = e;
	}
	e.deps = t, e.depsTail = n;
}
function Ge(e) {
	for (let t = e.deps; t; t = t.nextDep) if (t.dep.version !== t.version || t.dep.computed && (Ke(t.dep.computed) || t.dep.version !== t.version)) return !0;
	return !!e._dirty;
}
function Ke(e) {
	if (e.flags & 4 && !(e.flags & 16) || (e.flags &= -17, e.globalVersion === et) || (e.globalVersion = et, !e.isSSR && e.flags & 128 && (!e.deps && !e._dirty || !Ge(e)))) return;
	e.flags |= 2;
	let t = e.dep, n = j, r = Ye;
	j = e, Ye = !0;
	try {
		Ue(e);
		let n = e.fn(e._value);
		(t.version === 0 || O(n, e._value)) && (e.flags |= 128, e._value = n, t.version++);
	} catch (e) {
		throw t.version++, e;
	} finally {
		j = n, Ye = r, We(e), e.flags &= -3;
	}
}
function qe(e, t = !1) {
	let { dep: n, prevSub: r, nextSub: i } = e;
	if (r && (r.nextSub = i, e.prevSub = void 0), i && (i.prevSub = r, e.nextSub = void 0), n.subs === e && (n.subs = r, !r && n.computed)) {
		n.computed.flags &= -5;
		for (let e = n.computed.deps; e; e = e.nextDep) qe(e, !0);
	}
	!t && !--n.sc && n.map && n.map.delete(n.key);
}
function Je(e) {
	let { prevDep: t, nextDep: n } = e;
	t && (t.nextDep = n, e.prevDep = void 0), n && (n.prevDep = t, e.nextDep = void 0);
}
var Ye = !0, Xe = [];
function Ze() {
	Xe.push(Ye), Ye = !1;
}
function Qe() {
	let e = Xe.pop();
	Ye = e === void 0 || e;
}
function $e(e) {
	let { cleanup: t } = e;
	if (e.cleanup = void 0, t) {
		let e = j;
		j = void 0;
		try {
			t();
		} finally {
			j = e;
		}
	}
}
var et = 0, tt = class {
	constructor(e, t) {
		this.sub = e, this.dep = t, this.version = t.version, this.nextDep = this.prevDep = this.nextSub = this.prevSub = this.prevActiveLink = void 0;
	}
}, nt = class {
	constructor(e) {
		this.computed = e, this.version = 0, this.activeLink = void 0, this.subs = void 0, this.map = void 0, this.key = void 0, this.sc = 0, this.__v_skip = !0;
	}
	track(e) {
		if (!j || !Ye || j === this.computed) return;
		let t = this.activeLink;
		if (t === void 0 || t.sub !== j) t = this.activeLink = new tt(j, this), j.deps ? (t.prevDep = j.depsTail, j.depsTail.nextDep = t, j.depsTail = t) : j.deps = j.depsTail = t, rt(t);
		else if (t.version === -1 && (t.version = this.version, t.nextDep)) {
			let e = t.nextDep;
			e.prevDep = t.prevDep, t.prevDep && (t.prevDep.nextDep = e), t.prevDep = j.depsTail, t.nextDep = void 0, j.depsTail.nextDep = t, j.depsTail = t, j.deps === t && (j.deps = e);
		}
		return t;
	}
	trigger(e) {
		this.version++, et++, this.notify(e);
	}
	notify(e) {
		Ve();
		try {
			for (let e = this.subs; e; e = e.prevSub) e.sub.notify() && e.sub.dep.notify();
		} finally {
			He();
		}
	}
};
function rt(e) {
	if (e.dep.sc++, e.sub.flags & 4) {
		let t = e.dep.computed;
		if (t && !e.dep.subs) {
			t.flags |= 20;
			for (let e = t.deps; e; e = e.nextDep) rt(e);
		}
		let n = e.dep.subs;
		n !== e && (e.prevSub = n, n && (n.nextSub = e)), e.dep.subs = e;
	}
}
var it = /* @__PURE__ */ new WeakMap(), at = /* @__PURE__ */ Symbol(""), ot = /* @__PURE__ */ Symbol(""), st = /* @__PURE__ */ Symbol("");
function M(e, t, n) {
	if (Ye && j) {
		let t = it.get(e);
		t || it.set(e, t = /* @__PURE__ */ new Map());
		let r = t.get(n);
		r || (t.set(n, r = new nt()), r.map = t, r.key = n), r.track();
	}
}
function ct(e, t, n, r, i, a) {
	let o = it.get(e);
	if (!o) {
		et++;
		return;
	}
	let s = (e) => {
		e && e.trigger();
	};
	if (Ve(), t === "clear") o.forEach(s);
	else {
		let i = d(e), a = i && w(n);
		if (i && n === "length") {
			let e = Number(r);
			o.forEach((t, n) => {
				(n === "length" || n === st || !_(n) && n >= e) && s(t);
			});
		} else switch ((n !== void 0 || o.has(void 0)) && s(o.get(n)), a && s(o.get(st)), t) {
			case "add":
				i ? a && s(o.get("length")) : (s(o.get(at)), f(e) && s(o.get(ot)));
				break;
			case "delete":
				i || (s(o.get(at)), f(e) && s(o.get(ot)));
				break;
			case "set": f(e) && s(o.get(at));
		}
	}
	He();
}
function lt(e, t) {
	let n = it.get(e);
	return n && n.get(t);
}
function ut(e) {
	let t = /* @__PURE__ */ P(e);
	return t === e || (M(t, "iterate", st), /* @__PURE__ */ N(e)) ? t : /* @__PURE__ */ Qt(e) ? /* @__PURE__ */ Zt(e) ? t.map((e) => tn(F(e))) : t.map(tn) : t.map(F);
}
function dt(e) {
	return M(e = /* @__PURE__ */ P(e), "iterate", st), e;
}
function ft(e, t) {
	return /* @__PURE__ */ Qt(e) ? tn(/* @__PURE__ */ Zt(e) ? F(t) : t) : F(t);
}
var pt = {
	__proto__: null,
	[Symbol.iterator]() {
		return mt(this, Symbol.iterator, (e) => ft(this, e));
	},
	concat(...e) {
		return ut(this).concat(...e.map((e) => d(e) ? ut(e) : e));
	},
	entries() {
		return mt(this, "entries", (e) => (e[1] = ft(this, e[1]), e));
	},
	every(e, t) {
		return _t(this, "every", e, t, void 0, arguments);
	},
	filter(e, t) {
		return _t(this, "filter", e, t, (e) => e.map((e) => ft(this, e)), arguments);
	},
	find(e, t) {
		return _t(this, "find", e, t, (e) => ft(this, e), arguments);
	},
	findIndex(e, t) {
		return _t(this, "findIndex", e, t, void 0, arguments);
	},
	findLast(e, t) {
		return _t(this, "findLast", e, t, (e) => ft(this, e), arguments);
	},
	findLastIndex(e, t) {
		return _t(this, "findLastIndex", e, t, void 0, arguments);
	},
	forEach(e, t) {
		return _t(this, "forEach", e, t, void 0, arguments);
	},
	includes(...e) {
		return yt(this, "includes", e);
	},
	indexOf(...e) {
		return yt(this, "indexOf", e);
	},
	join(e) {
		return ut(this).join(e);
	},
	lastIndexOf(...e) {
		return yt(this, "lastIndexOf", e);
	},
	map(e, t) {
		return _t(this, "map", e, t, void 0, arguments);
	},
	pop() {
		return bt(this, "pop");
	},
	push(...e) {
		return bt(this, "push", e);
	},
	reduce(e, ...t) {
		return vt(this, "reduce", e, t);
	},
	reduceRight(e, ...t) {
		return vt(this, "reduceRight", e, t);
	},
	shift() {
		return bt(this, "shift");
	},
	some(e, t) {
		return _t(this, "some", e, t, void 0, arguments);
	},
	splice(...e) {
		return bt(this, "splice", e);
	},
	toReversed() {
		return ut(this).toReversed();
	},
	toSorted(e) {
		return ut(this).toSorted(e);
	},
	toSpliced(...e) {
		return ut(this).toSpliced(...e);
	},
	unshift(...e) {
		return bt(this, "unshift", e);
	},
	values() {
		return mt(this, "values", (e) => ft(this, e));
	}
};
function mt(e, t, n) {
	let r = dt(e), i = r[t], a = i.call(r);
	if (r !== e && !/* @__PURE__ */ N(e)) {
		if (a[Symbol.toStringTag] === "Array Iterator") {
			let e = Object.create(Object.getPrototypeOf(a));
			return e.next = () => ht(a.next(), n), i !== gt[t] && Object.defineProperties(e, {
				return: { get() {
					let e = a.return;
					return typeof e == "function" ? e.bind(a) : e;
				} },
				throw: { get() {
					let e = a.throw;
					return typeof e == "function" ? e.bind(a) : e;
				} }
			}), e;
		}
		a._next = a.next, a.next = () => ht(a._next(), n);
	}
	return a;
}
function ht(e, t) {
	return e.done || (e.value = t(e.value)), e;
}
var gt = Array.prototype;
function _t(e, t, n, r, i, a) {
	let o = dt(e), s = o !== e && !/* @__PURE__ */ N(e), c = o[t];
	if (c !== gt[t]) {
		let t = c.apply(e, a);
		return s ? F(t) : t;
	}
	let l = n;
	o !== e && (s ? l = function(t, r) {
		return n.call(this, ft(e, t), r, e);
	} : n.length > 2 && (l = function(t, r) {
		return n.call(this, t, r, e);
	}));
	let u = c.call(o, l, r);
	return s && i ? i(u) : u;
}
function vt(e, t, n, r) {
	let i = dt(e), a = i !== e && !/* @__PURE__ */ N(e), o = n, s = !1;
	i !== e && (a ? (s = r.length === 0, o = function(t, r, i) {
		return s && (s = !1, t = ft(e, t)), n.call(this, t, ft(e, r), i, e);
	}) : n.length > 3 && (o = function(t, r, i) {
		return n.call(this, t, r, i, e);
	}));
	let c = i[t](o, ...r);
	return s ? ft(e, c) : c;
}
function yt(e, t, n) {
	let r = /* @__PURE__ */ P(e);
	M(r, "iterate", st);
	let i = r[t](...n);
	return (i === -1 || i === !1) && /* @__PURE__ */ $t(n[0]) ? (n[0] = /* @__PURE__ */ P(n[0]), r[t](...n)) : i;
}
function bt(e, t, n = []) {
	Ze(), Ve();
	let r = (/* @__PURE__ */ P(e))[t].apply(e, n);
	return He(), Qe(), r;
}
var xt = /* @__PURE__ */ e("__proto__,__v_isRef,__isVue"), St = /* @__PURE__ */ new Set(/* @__PURE__ */ Object.getOwnPropertyNames(Symbol).filter((e) => e !== "arguments" && e !== "caller").map((e) => Symbol[e]).filter(_));
function Ct(e) {
	_(e) || (e = String(e));
	let t = /* @__PURE__ */ P(this);
	return M(t, "has", e), t.hasOwnProperty(e);
}
var wt = class {
	constructor(e = !1, t = !1) {
		this._isReadonly = e, this._isShallow = t;
	}
	get(e, t, n) {
		if (t === "__v_skip") return e.__v_skip;
		let r = this._isReadonly, i = this._isShallow;
		if (t === "__v_isReactive") return !r;
		if (t === "__v_isReadonly") return r;
		if (t === "__v_isShallow") return i;
		if (t === "__v_raw") return n === (r ? i ? Wt : Ut : i ? Ht : Vt).get(e) || Object.getPrototypeOf(e) === Object.getPrototypeOf(n) ? e : void 0;
		let a = d(e);
		if (!r) {
			let e;
			if (a && (e = pt[t])) return e;
			if (t === "hasOwnProperty") return Ct;
		}
		let o = Reflect.get(e, t, /* @__PURE__ */ I(e) ? e : n);
		if ((_(t) ? St.has(t) : xt(t)) || (r || M(e, "get", t), i)) return o;
		if (/* @__PURE__ */ I(o)) {
			let e = a && w(t) ? o : o.value;
			return r && v(e) ? /* @__PURE__ */ Jt(e) : e;
		}
		return v(o) ? r ? /* @__PURE__ */ Jt(o) : /* @__PURE__ */ Kt(o) : o;
	}
}, Tt = class extends wt {
	constructor(e = !1) {
		super(!1, e);
	}
	set(e, t, n, r) {
		let i = e[t], a = d(e) && w(t);
		if (!this._isShallow) {
			let e = /* @__PURE__ */ Qt(i);
			if (!/* @__PURE__ */ N(n) && !/* @__PURE__ */ Qt(n) && (i = /* @__PURE__ */ P(i), n = /* @__PURE__ */ P(n)), !a && /* @__PURE__ */ I(i) && !/* @__PURE__ */ I(n)) return e || (i.value = n), !0;
		}
		let o = a ? Number(t) < e.length : u(e, t), s = Reflect.set(e, t, n, /* @__PURE__ */ I(e) ? e : r);
		return e === /* @__PURE__ */ P(r) && s && (o ? O(n, i) && ct(e, "set", t, n, i) : ct(e, "add", t, n)), s;
	}
	deleteProperty(e, t) {
		let n = u(e, t), r = e[t], i = Reflect.deleteProperty(e, t);
		return i && n && ct(e, "delete", t, void 0, r), i;
	}
	has(e, t) {
		let n = Reflect.has(e, t);
		return _(t) && St.has(t) || M(e, "has", t), n;
	}
	ownKeys(e) {
		return M(e, "iterate", d(e) ? "length" : at), Reflect.ownKeys(e);
	}
}, Et = class extends wt {
	constructor(e = !1) {
		super(!0, e);
	}
	set(e, t) {
		return !0;
	}
	deleteProperty(e, t) {
		return !0;
	}
}, Dt = /* @__PURE__ */ new Tt(), Ot = /* @__PURE__ */ new Et(), kt = /* @__PURE__ */ new Tt(!0), At = /* @__PURE__ */ new Et(!0), jt = (e) => e, Mt = (e) => Reflect.getPrototypeOf(e);
function Nt(e, t, n) {
	return function(...r) {
		let i = this.__v_raw, a = /* @__PURE__ */ P(i), o = f(a), c = e === "entries" || e === Symbol.iterator && o, l = e === "keys" && o, u = i[e](...r), d = n ? jt : t ? tn : F;
		return !t && M(a, "iterate", l ? ot : at), s(Object.create(u), { next() {
			let { value: e, done: t } = u.next();
			return t ? {
				value: e,
				done: t
			} : {
				value: c ? [d(e[0]), d(e[1])] : d(e),
				done: t
			};
		} });
	};
}
function Pt(e) {
	return function(...t) {
		return e === "delete" ? !1 : e === "clear" ? void 0 : this;
	};
}
function Ft(e, t) {
	let n = {
		get(n) {
			let r = this.__v_raw, i = /* @__PURE__ */ P(r), a = /* @__PURE__ */ P(n);
			e || (O(n, a) && M(i, "get", n), M(i, "get", a));
			let { has: o } = Mt(i), s = t ? jt : e ? tn : F;
			if (o.call(i, n)) return s(r.get(n));
			if (o.call(i, a)) return s(r.get(a));
			r !== i && r.get(n);
		},
		get size() {
			let t = this.__v_raw;
			return !e && M(/* @__PURE__ */ P(t), "iterate", at), t.size;
		},
		has(t) {
			let n = this.__v_raw, r = /* @__PURE__ */ P(n), i = /* @__PURE__ */ P(t);
			return e || (O(t, i) && M(r, "has", t), M(r, "has", i)), t === i ? n.has(t) : n.has(t) || n.has(i);
		},
		forEach(n, r) {
			let i = this, a = i.__v_raw, o = /* @__PURE__ */ P(a), s = t ? jt : e ? tn : F;
			return !e && M(o, "iterate", at), a.forEach((e, t) => n.call(r, s(e), s(t), i));
		}
	};
	return s(n, e ? {
		add: Pt("add"),
		set: Pt("set"),
		delete: Pt("delete"),
		clear: Pt("clear")
	} : {
		add(e) {
			let n = /* @__PURE__ */ P(this), r = Mt(n), i = /* @__PURE__ */ P(e), a = !t && !/* @__PURE__ */ N(e) && !/* @__PURE__ */ Qt(e) ? i : e;
			return r.has.call(n, a) || O(e, a) && r.has.call(n, e) || O(i, a) && r.has.call(n, i) || (n.add(a), ct(n, "add", a, a)), this;
		},
		set(e, n) {
			t || /* @__PURE__ */ N(n) || /* @__PURE__ */ Qt(n) || (n = /* @__PURE__ */ P(n));
			let r = /* @__PURE__ */ P(this), { has: i, get: a } = Mt(r), o = i.call(r, e);
			o ||= (e = /* @__PURE__ */ P(e), i.call(r, e));
			let s = a.call(r, e);
			return r.set(e, n), o ? O(n, s) && ct(r, "set", e, n, s) : ct(r, "add", e, n), this;
		},
		delete(e) {
			let t = /* @__PURE__ */ P(this), { has: n, get: r } = Mt(t), i = n.call(t, e);
			i ||= (e = /* @__PURE__ */ P(e), n.call(t, e));
			let a = r ? r.call(t, e) : void 0, o = t.delete(e);
			return i && ct(t, "delete", e, void 0, a), o;
		},
		clear() {
			let e = /* @__PURE__ */ P(this), t = e.size !== 0, n = e.clear();
			return t && ct(e, "clear", void 0, void 0, void 0), n;
		}
	}), [
		"keys",
		"values",
		"entries",
		Symbol.iterator
	].forEach((r) => {
		n[r] = Nt(r, e, t);
	}), n;
}
function It(e, t) {
	let n = Ft(e, t);
	return (r, i, a) => i === "__v_isReactive" ? !e : i === "__v_isReadonly" ? e : i === "__v_isShallow" ? t : i === "__v_raw" ? r : Reflect.get(u(n, i) && i in r ? n : r, i, a);
}
var Lt = { get: /* @__PURE__ */ It(!1, !1) }, Rt = { get: /* @__PURE__ */ It(!1, !0) }, zt = { get: /* @__PURE__ */ It(!0, !1) }, Bt = { get: /* @__PURE__ */ It(!0, !0) }, Vt = /* @__PURE__ */ new WeakMap(), Ht = /* @__PURE__ */ new WeakMap(), Ut = /* @__PURE__ */ new WeakMap(), Wt = /* @__PURE__ */ new WeakMap();
function Gt(e) {
	switch (e) {
		case "Object":
		case "Array": return 1;
		case "Map":
		case "Set":
		case "WeakMap":
		case "WeakSet": return 2;
		default: return 0;
	}
}
// @__NO_SIDE_EFFECTS__
function Kt(e) {
	return /* @__PURE__ */ Qt(e) ? e : Xt(e, !1, Dt, Lt, Vt);
}
// @__NO_SIDE_EFFECTS__
function qt(e) {
	return Xt(e, !1, kt, Rt, Ht);
}
// @__NO_SIDE_EFFECTS__
function Jt(e) {
	return Xt(e, !0, Ot, zt, Ut);
}
// @__NO_SIDE_EFFECTS__
function Yt(e) {
	return Xt(e, !0, At, Bt, Wt);
}
function Xt(e, t, n, r, i) {
	if (!v(e) || e.__v_raw && !(t && e.__v_isReactive) || e.__v_skip || !Object.isExtensible(e)) return e;
	let a = i.get(e);
	if (a) return a;
	let o = Gt(S(e));
	if (o === 0) return e;
	let s = new Proxy(e, o === 2 ? r : n);
	return i.set(e, s), s;
}
// @__NO_SIDE_EFFECTS__
function Zt(e) {
	return /* @__PURE__ */ Qt(e) ? /* @__PURE__ */ Zt(e.__v_raw) : !!(e && e.__v_isReactive);
}
// @__NO_SIDE_EFFECTS__
function Qt(e) {
	return !!(e && e.__v_isReadonly);
}
// @__NO_SIDE_EFFECTS__
function N(e) {
	return !!(e && e.__v_isShallow);
}
// @__NO_SIDE_EFFECTS__
function $t(e) {
	return e ? !!e.__v_raw : !1;
}
// @__NO_SIDE_EFFECTS__
function P(e) {
	let t = e && e.__v_raw;
	return t ? /* @__PURE__ */ P(t) : e;
}
function en(e) {
	return !u(e, "__v_skip") && Object.isExtensible(e) && oe(e, "__v_skip", !0), e;
}
var F = (e) => v(e) ? /* @__PURE__ */ Kt(e) : e, tn = (e) => v(e) ? /* @__PURE__ */ Jt(e) : e;
// @__NO_SIDE_EFFECTS__
function I(e) {
	return e ? e.__v_isRef === !0 : !1;
}
// @__NO_SIDE_EFFECTS__
function L(e) {
	return rn(e, !1);
}
// @__NO_SIDE_EFFECTS__
function nn(e) {
	return rn(e, !0);
}
function rn(e, t) {
	return /* @__PURE__ */ I(e) ? e : new an(e, t);
}
var an = class {
	constructor(e, t) {
		this.dep = new nt(), this.__v_isRef = !0, this.__v_isShallow = !1, this._rawValue = t ? e : /* @__PURE__ */ P(e), this._value = t ? e : F(e), this.__v_isShallow = t;
	}
	get value() {
		return this.dep.track(), this._value;
	}
	set value(e) {
		let t = this._rawValue, n = this.__v_isShallow || /* @__PURE__ */ N(e) || /* @__PURE__ */ Qt(e);
		e = n ? e : /* @__PURE__ */ P(e), O(e, t) && (this._rawValue = e, this._value = n ? e : F(e), this.dep.trigger());
	}
};
function on(e) {
	e.dep && e.dep.trigger();
}
function R(e) {
	return /* @__PURE__ */ I(e) ? e.value : e;
}
function z(e) {
	return h(e) ? e() : R(e);
}
var sn = {
	get: (e, t, n) => t === "__v_raw" ? e : R(Reflect.get(e, t, n)),
	set: (e, t, n, r) => {
		let i = e[t];
		return /* @__PURE__ */ I(i) && !/* @__PURE__ */ I(n) ? (i.value = n, !0) : Reflect.set(e, t, n, r);
	}
};
function cn(e) {
	return /* @__PURE__ */ Zt(e) ? e : new Proxy(e, sn);
}
var ln = class {
	constructor(e) {
		this.__v_isRef = !0, this._value = void 0;
		let t = this.dep = new nt(), { get: n, set: r } = e(t.track.bind(t), t.trigger.bind(t));
		this._get = n, this._set = r;
	}
	get value() {
		return this._value = this._get();
	}
	set value(e) {
		this._set(e);
	}
};
function un(e) {
	return new ln(e);
}
// @__NO_SIDE_EFFECTS__
function dn(e) {
	let t = d(e) ? Array(e.length) : {};
	for (let n in e) t[n] = hn(e, n);
	return t;
}
var fn = class {
	constructor(e, t, n) {
		this._object = e, this._defaultValue = n, this.__v_isRef = !0, this._value = void 0, this._key = _(t) ? t : String(t), this._raw = /* @__PURE__ */ P(e);
		let r = !0, i = e;
		if (!d(e) || _(this._key) || !w(this._key)) do
			r = !/* @__PURE__ */ $t(i) || /* @__PURE__ */ N(i);
		while (r && (i = i.__v_raw));
		this._shallow = r;
	}
	get value() {
		let e = this._object[this._key];
		return this._shallow && (e = R(e)), this._value = e === void 0 ? this._defaultValue : e;
	}
	set value(e) {
		if (this._shallow && /* @__PURE__ */ I(this._raw[this._key])) {
			let t = this._object[this._key];
			if (/* @__PURE__ */ I(t)) {
				t.value = e;
				return;
			}
		}
		this._object[this._key] = e;
	}
	get dep() {
		return lt(this._raw, this._key);
	}
}, pn = class {
	constructor(e) {
		this._getter = e, this.__v_isRef = !0, this.__v_isReadonly = !0, this._value = void 0;
	}
	get value() {
		return this._value = this._getter();
	}
};
// @__NO_SIDE_EFFECTS__
function mn(e, t, n) {
	return /* @__PURE__ */ I(e) ? e : h(e) ? new pn(e) : v(e) && arguments.length > 1 ? hn(e, t, n) : /* @__PURE__ */ L(e);
}
function hn(e, t, n) {
	return new fn(e, t, n);
}
var gn = class {
	constructor(e, t, n) {
		this.fn = e, this.setter = t, this._value = void 0, this.dep = new nt(this), this.__v_isRef = !0, this.deps = void 0, this.depsTail = void 0, this.flags = 16, this.globalVersion = et - 1, this.next = void 0, this.effect = this, this.__v_isReadonly = !t, this.isSSR = n;
	}
	notify() {
		if (this.flags |= 16, !(this.flags & 8) && j !== this) return Be(this, !0), !0;
	}
	get value() {
		let e = this.dep.track();
		return Ke(this), e && (e.version = this.dep.version), this._value;
	}
	set value(e) {
		this.setter && this.setter(e);
	}
};
// @__NO_SIDE_EFFECTS__
function _n(e, t, n = !1) {
	let r, i;
	return h(e) ? r = e : (r = e.get, i = e.set), new gn(r, i, n);
}
var vn = {}, yn = /* @__PURE__ */ new WeakMap(), bn = void 0;
function xn(e, t = !1, n = bn) {
	if (n) {
		let t = yn.get(n);
		t || yn.set(n, t = []), t.push(e);
	}
}
function Sn(e, n, i = t) {
	let { immediate: a, deep: o, once: s, scheduler: l, augmentJob: u, call: f } = i, p = (e) => o ? e : /* @__PURE__ */ N(e) || o === !1 || o === 0 ? Cn(e, 1) : Cn(e), m, g, _, v, y = !1, b = !1;
	if (/* @__PURE__ */ I(e) ? (g = () => e.value, y = /* @__PURE__ */ N(e)) : /* @__PURE__ */ Zt(e) ? (g = () => p(e), y = !0) : d(e) ? (b = !0, y = e.some((e) => /* @__PURE__ */ Zt(e) || /* @__PURE__ */ N(e)), g = () => e.map((e) => {
		if (/* @__PURE__ */ I(e)) return e.value;
		if (/* @__PURE__ */ Zt(e)) return p(e);
		if (h(e)) return f ? f(e, 2) : e();
	})) : g = h(e) ? n ? f ? () => f(e, 2) : e : () => {
		if (_) {
			Ze();
			try {
				_();
			} finally {
				Qe();
			}
		}
		let t = bn;
		bn = m;
		try {
			return f ? f(e, 3, [v]) : e(v);
		} finally {
			bn = t;
		}
	} : r, n && o) {
		let e = g, t = o === !0 ? 1e400 : o;
		g = () => Cn(e(), t);
	}
	let x = Ne(), S = () => {
		m.stop(), x && x.active && c(x.effects, m);
	};
	if (s && n) {
		let e = n;
		n = (...t) => {
			try {
				return e(...t);
			} finally {
				S();
			}
		};
	}
	let C = b ? Array(e.length).fill(vn) : vn, w = (e) => {
		if (m.flags & 1 && (m.dirty || e)) {
			if (n) {
				let t = m.run();
				if (e || o || y || (b ? t.some((e, t) => O(e, C[t])) : O(t, C))) {
					let e = bn;
					Ze();
					try {
						_ && _(), bn = m;
						let e = [
							t,
							C === vn ? void 0 : b && C[0] === vn ? [] : C,
							v
						];
						C = t, f ? f(n, 3, e) : n(...e);
					} finally {
						bn = e, Qe();
					}
				}
			} else m.run();
		}
	};
	return u && u(w), m = new Ie(g), m.scheduler = l ? () => l(w, !1) : w, v = (e) => xn(e, !1, m), _ = m.onStop = () => {
		let e = yn.get(m);
		if (e) {
			if (f) f(e, 4);
			else for (let t of e) t();
			yn.delete(m);
		}
	}, n ? a ? w(!0) : C = m.run() : l ? l(w.bind(null, !0), !0) : m.run(), S.pause = m.pause.bind(m), S.resume = m.resume.bind(m), S.stop = S, S;
}
function Cn(e, t = 1e400, n) {
	if (t <= 0 || !v(e) || e.__v_skip || (n ||= /* @__PURE__ */ new Map(), (n.get(e) || 0) >= t)) return e;
	if (n.set(e, t), t--, /* @__PURE__ */ I(e)) Cn(e.value, t, n);
	else if (d(e)) for (let r = 0; r < e.length; r++) Cn(e[r], t, n);
	else if (p(e) || f(e)) e.forEach((e) => {
		Cn(e, t, n);
	});
	else if (C(e)) {
		for (let r in e) Cn(e[r], t, n);
		for (let r of Object.getOwnPropertySymbols(e)) Object.prototype.propertyIsEnumerable.call(e, r) && Cn(e[r], t, n);
	}
	return e;
}
// packages/ui-vue2/dist/lib/vendor/_vue/runtime-core/dist/runtime-core.esm-bundler.js
function wn(e, t, n, r) {
	try {
		return r ? e(...r) : e();
	} catch (e) {
		En(e, t, n);
	}
}
function Tn(e, t, n, r) {
	if (h(e)) {
		let i = wn(e, t, n, r);
		return i && y(i) && i.catch((e) => {
			En(e, t, n, void 0, !0);
		}), i;
	}
	if (d(e)) {
		let i = [];
		for (let a = 0; a < e.length; a++) i.push(Tn(e[a], t, n, r));
		return i;
	}
}
function En(e, n, r, i = !0, a = !1) {
	let o = n ? n.vnode : null, { errorHandler: s, throwUnhandledErrorInProduction: c } = n && n.appContext.config || t;
	if (n) {
		let t = n.parent, i = n.proxy, o = `https://vuejs.org/error-reference/#runtime-${r}`;
		for (; t;) {
			let n = t.ec;
			if (n && !t.isUnmounted && (!a || t.scope.active)) {
				for (let t = 0; t < n.length; t++) if (n[t](e, i, o) === !1) return;
			}
			t = t.parent;
		}
		if (s) {
			Ze(), wn(s, null, 10, [
				e,
				i,
				o
			]), Qe();
			return;
		}
	}
	Dn(e, r, o, i, c);
}
function Dn(e, t, n, r = !0, i = !1) {
	if (i) throw e;
	console.error(e);
}
var B = [], On = -1, kn = [], An = null, jn = 0, Mn = /* @__PURE__ */ Promise.resolve(), Nn = null;
function Pn(e) {
	let t = Nn || Mn;
	return e ? t.then(this ? e.bind(this) : e) : t;
}
function Fn(e) {
	let t = On + 1, n = B.length;
	for (; t < n;) {
		let r = t + n >>> 1, i = B[r], a = Un(i);
		a < e || a === e && i.flags & 2 ? t = r + 1 : n = r;
	}
	return t;
}
function In(e) {
	if (!(e.flags & 1)) {
		let t = Un(e), n = B[B.length - 1];
		!n || !(e.flags & 2) && t >= Un(n) ? B.push(e) : B.splice(Fn(t), 0, e), e.flags |= 1, Ln();
	}
}
function Ln() {
	Nn ||= Mn.then(Wn);
}
function Rn(e) {
	if (!d(e)) An && e.id === -1 ? An.splice(jn + 1, 0, e) : e.flags & 1 || (kn.push(e), e.flags |= 1);
	else for (let t = 0; t < e.length; t++) kn.push(e[t]);
	Ln();
}
function zn(e, t, n, r = On + 1) {
	for (; r < B.length; r++) {
		let n = B[r];
		if (n && n.flags & 2) {
			if (e && n.id !== e.uid || t !== void 0 && !(n.id >= t)) continue;
			B.splice(r, 1), r = e ? r - 1 : On, n.flags & 4 && (n.flags &= -2), n(), n.flags & 4 || (n.flags &= -2);
		}
	}
}
function Bn(e, t, n = 0) {
	if (kn.length) {
		let e = kn, r = 0;
		if (t) {
			e = [];
			for (let i = 0; i < kn.length; i++) {
				let a = kn[i];
				(a.i === void 0 ? t.has(a) : !a.i || a.i.uid < n) ? kn[r++] = a : e.push(a);
			}
		}
		let i = [...new Set(e)].sort((e, t) => Un(e) - Un(t));
		if (kn.length = r, An) {
			for (let e = 0; e < i.length; e++) An.push(i[e]);
			return;
		}
		for (An = i, jn = 0; jn < An.length; jn++) {
			let e = An[jn];
			e.flags & 4 && (e.flags &= -2), e.flags & 8 || e(), e.flags &= -2;
		}
		An = null, jn = 0;
	}
}
var Vn = !1;
function Hn(e, t) {
	if (Vn) {
		e();
		return;
	}
	let n = t === void 0 ? void 0 : new Set(kn);
	e(), Vn = !0;
	try {
		zn(void 0, t), Bn(void 0, n, t);
	} finally {
		Vn = !1;
	}
}
var Un = (e) => e.id == null ? e.flags & 2 ? -1 : 1e400 : e.id;
function Wn(e) {
	try {
		for (On = 0; On < B.length; On++) {
			let e = B[On];
			e && !(e.flags & 8) && (e.flags & 4 && (e.flags &= -2), wn(e, e.i, e.i ? 15 : 14), e.flags & 4 || (e.flags &= -2));
		}
	} finally {
		for (; On < B.length; On++) {
			let e = B[On];
			e && (e.flags &= -2);
		}
		On = -1, B.length = 0, Bn(e), Nn = null, (B.length || kn.length) && Wn(e);
	}
}
var V = null, Gn = null;
function Kn(e) {
	let t = V;
	return V = e, Gn = e && e.type.__scopeId || null, t;
}
function qn(e, t = V, n) {
	if (!t || e._n) return e;
	let r = (...n) => {
		r._d && Ia(-1);
		let i = Kn(t), a = Ma.length, o;
		try {
			o = e(...n);
		} finally {
			for (let e = Ma.length; e > a; e--) Pa();
			Kn(i), r._d && Ia(1);
		}
		return o;
	};
	return r._n = !0, r._c = !0, r._d = !0, r;
}
function Jn(e, n) {
	if (V === null) return e;
	let r = yo(V), i = e.dirs ||= [];
	for (let e = 0; e < n.length; e++) {
		let [a, o, s, c = t] = n[e];
		a && (h(a) && (a = {
			mounted: a,
			updated: a
		}), a.deep && Cn(o), i.push({
			dir: a,
			instance: r,
			value: o,
			oldValue: void 0,
			arg: s,
			modifiers: c
		}));
	}
	return e;
}
function Yn(e, t, n, r) {
	let i = e;
	if (r === "beforeMount") e._mount = e;
	else if (r === "beforeUpdate") {
		let n = t && t._mount;
		n && (n._latest = e, e._mount = n);
	} else if (r === "mounted") {
		let t = e._latest;
		e._mount = e._latest = void 0, t && (i = t, t._mount = void 0);
	}
	let a = i.dirs, o = t && t.dirs;
	for (let c = 0; c < a.length; c++) {
		let l = a[c];
		o ? l.oldValue = o[c].value : r === "mounted" && l.oldValue !== void 0 && (l = s({}, l, { oldValue: void 0 }));
		let u = l.dir[r];
		u && (Ze(), Tn(u, n, 8, [
			e.el,
			l,
			i,
			t
		]), Qe());
	}
}
function Xn(e, t) {
	if (Y) {
		let n = Y.provides, r = Y.parent && Y.parent.provides;
		r === n && (n = Y.provides = Object.create(r)), n[e] = t;
	}
}
function Zn(e, t, n = !1) {
	let r = X();
	if (r || Ri) {
		let i = Ri ? Ri._context.provides : r ? r.parent == null || r.ce ? r.vnode.appContext && r.vnode.appContext.provides : r.parent.provides : void 0;
		if (i && e in i) return i[e];
		if (arguments.length > 1) return n && h(t) ? t.call(r && r.proxy) : t;
	}
}
function Qn() {
	return !!(X() || Ri);
}
var $n = /* @__PURE__ */ Symbol.for("v-scx"), er = () => Zn($n);
function tr(e, t) {
	return ir(e, null, t);
}
function nr(e, t) {
	return ir(e, null, { flush: "post" });
}
function rr(e, t) {
	return ir(e, null, { flush: "sync" });
}
function H(e, t, n) {
	return ir(e, t, n);
}
function ir(e, n, i = t) {
	let { immediate: a, deep: o, flush: c, once: l } = i, u = s({}, i), d = n && a || !n && c !== "post", f;
	if (uo) {
		if (c === "sync") {
			let e = er();
			f = e.__watcherHandles ||= [];
		} else if (!d) {
			let e = () => {};
			return e.stop = r, e.resume = r, e.pause = r, e;
		}
	}
	let p = Y;
	u.call = (e, t, n) => Tn(e, p, t, n);
	let m = !1;
	c === "post" ? u.scheduler = (e) => {
		e.i = p, W(e, p && p.suspense);
	} : c !== "sync" && (m = !0, u.scheduler = (e, t) => {
		t ? e() : In(e);
	}), u.augmentJob = (e) => {
		n && (e.flags |= 4), m && (e.flags |= 2, p && (e.id = p.uid, e.i = p));
	};
	let h = Sn(e, n, u);
	return uo && (f ? f.push(h) : d && h()), h;
}
function ar(e, t, n) {
	let r = this.proxy, i = g(e) ? e.includes(".") ? or(r, e) : () => r[e] : e.bind(r, r), a;
	h(t) ? a = t : (a = t.handler, n = t);
	let o = so(this), s = ir(i, a.bind(r), n);
	return o(), s;
}
function or(e, t) {
	let n = t.split(".");
	return () => {
		let t = e;
		for (let e = 0; e < n.length && t; e++) t = t[n[e]];
		return t;
	};
}
var sr = /* @__PURE__ */ new WeakMap(), cr = /* @__PURE__ */ Symbol("_vte"), lr = (e) => e.__isTeleport, ur = (e) => e && (e.disabled || e.disabled === ""), dr = (e) => e && (e.defer || e.defer === ""), fr = (e) => typeof SVGElement < "u" && e instanceof SVGElement, pr = (e) => typeof MathMLElement == "function" && e instanceof MathMLElement, mr = (e, t) => {
	let n = e && e.to;
	return g(n) ? t ? t(n) : null : n;
}, hr = {
	name: "Teleport",
	__isTeleport: !0,
	process(e, t, n, r, i, a, o, s, c, l) {
		let { mc: u, pc: d, pbc: f, o: { insert: p, querySelector: m, createText: h, createComment: g, parentNode: _ } } = l, v = ur(t.props), { dynamicChildren: y } = t, b = (e, t, n) => {
			e.shapeFlag & 16 && u(e.children, t, n, i, a, o, s, c);
		}, x = (e = t) => {
			let n = ur(e.props), r = e.target = mr(e.props, m), a = br(r, e, h, p);
			r && (o !== "svg" && fr(r) ? o = "svg" : o !== "mathml" && pr(r) && (o = "mathml"), i && i.isCE && (i.ce._teleportTargets || (i.ce._teleportTargets = /* @__PURE__ */ new Set())).add(r), n || (b(e, r, a), yr(e, !1)));
		}, S = (e) => {
			let t = () => {
				if (sr.get(e) === t) {
					if (sr.delete(e), ur(e.props)) {
						let t = _(e.el) || n;
						b(e, t, e.anchor), yr(e, !0);
					}
					x(e);
				}
			};
			sr.set(e, t), W(t, a);
		};
		if (e == null) {
			let e = t.el = h(""), i = t.anchor = h("");
			if (p(e, n, r), p(i, n, r), dr(t.props) || a && a.pendingBranch) {
				S(t);
				return;
			}
			v && (b(t, n, i), yr(t, !0)), x();
		} else {
			t.el = e.el;
			let r = t.anchor = e.anchor, u = sr.get(e);
			if (u) {
				u.flags |= 8, sr.delete(e), S(t);
				return;
			}
			t.targetStart = e.targetStart;
			let p = t.target = e.target, h = t.targetAnchor = e.targetAnchor, g = ur(e.props), _ = g ? n : p, b = g ? r : h;
			if (o === "svg" || fr(p) ? o = "svg" : (o === "mathml" || pr(p)) && (o = "mathml"), y ? (f(e.dynamicChildren, y, _, i, a, o, s), Sa(e, t, !0)) : c || d(e, t, _, b, i, a, o, s, !1), v) g ? t.props && e.props && t.props.to !== e.props.to && (t.props.to = e.props.to) : gr(t, n, r, l, 1);
			else if ((t.props && t.props.to) !== (e.props && e.props.to)) {
				let e = mr(t.props, m);
				e && (t.target = e, gr(t, e, null, l, 0));
			} else g && gr(t, p, h, l, 1);
			yr(t, v);
		}
	},
	remove(e, t, n, { um: r, o: { remove: i } }, a) {
		let { shapeFlag: o, children: s, anchor: c, targetStart: l, targetAnchor: u, target: d, props: f } = e, p = ur(f), m = a || !p, h = sr.get(e);
		if (h && (h.flags |= 8, sr.delete(e)), d && (i(l), i(u)), a && i(c), !h && (p || d) && o & 16) for (let e = 0; e < s.length; e++) {
			let i = s[e];
			r(i, t, n, m, !!i.dynamicChildren);
		}
	},
	move: gr,
	hydrate: _r
};
function gr(e, t, n, { o: { insert: r }, m: i }, a = 2) {
	a === 0 && (e.targetStart && r(e.targetStart, t, n), r(e.targetAnchor, t, n), n = e.targetAnchor);
	let { el: o, anchor: s, shapeFlag: c, children: l, props: u } = e, d = a === 2;
	if (d && r(o, t, n), !sr.has(e) && (!d || ur(u)) && c & 16) for (let e = 0; e < l.length; e++) i(l[e], t, n, 2);
	d && r(s, t, n);
}
function _r(e, t, n, r, i, a, { o: { nextSibling: o, parentNode: s, querySelector: c, insert: l, createText: u } }, d) {
	function f(e, n) {
		let r = n;
		for (; r;) {
			if (r && r.nodeType === 8) {
				if (r.data === "teleport start anchor") t.targetStart = r;
				else if (r.data === "teleport anchor") {
					t.targetAnchor = r, e._lpa = t.targetAnchor && o(t.targetAnchor);
					break;
				}
			}
			r = o(r);
		}
	}
	function p(e, t) {
		t.anchor = d(o(e), t, s(e), n, r, i, a);
	}
	let m = t.target = mr(t.props, c), h = ur(t.props);
	if (m) {
		let c = m._lpa || m.firstChild;
		t.shapeFlag & 16 && (h ? (f(m, c), p(e, t), t.targetAnchor || br(m, t, u, l, s(e) === m ? e : null)) : (t.anchor = o(e), f(m, c), t.targetAnchor || br(m, t, u, l), d(c && o(c), t, m, n, r, i, a))), yr(t, h);
	} else h && t.shapeFlag & 16 && (p(e, t), t.targetStart = e, t.targetAnchor = o(e));
	return t.anchor && o(t.anchor);
}
var vr = hr;
function yr(e, t) {
	let n = e.ctx;
	n && n.ut && (t ? n.ut(e.el, e.anchor) : n.ut(e.targetStart, e.targetAnchor));
}
function br(e, t, n, r, i = null) {
	let a = t.targetStart = n(""), o = t.targetAnchor = n("");
	return a[cr] = o, e && (r(a, e, i), r(o, e, i)), o;
}
var xr = /* @__PURE__ */ Symbol("_leaveCb");
function Sr(e) {
	let t = e[0];
	if (e.length > 1) {
		for (let n of e) if (n.type !== K) {
			t = n;
			break;
		}
	}
	return t;
}
function Cr(e) {
	if (!zr(e)) return lr(e.type) && e.children ? Sr(e.children) : e;
	if (e.component) return e.component.subTree;
	let { shapeFlag: t, children: n } = e;
	if (n) {
		if (t & 16) return n[0];
		if (t & 32 && h(n.default)) return n.default();
	}
}
function wr(e, t) {
	if (e.shapeFlag & 6 && e.component) {
		e.transition = t;
		let n = e.component.subTree;
		wr(lr(n.type) && Cr(n) || n, t);
	} else if (e.shapeFlag & 128) {
		let n = e.suspense;
		if (n) {
			let e = n.isHydrating ? n.pendingBranch : n.activeBranch;
			e && wr(e, t.clone(e));
		} else e.ssContent.transition = t.clone(e.ssContent), e.ssFallback.transition = t.clone(e.ssFallback);
	} else if (e.transition = t, e.type === G && d(e.children)) {
		let n = Ki(e.children, !1);
		n && wr(n, t);
	}
}
function Tr(e) {
	if (e.component) return Tr(e.component.subTree);
	if (e.type === G) {
		let t = d(e.children) && Ki(e.children, !1);
		return t ? Tr(t) : void 0;
	}
	if (e.type !== K) return e;
}
// @__NO_SIDE_EFFECTS__
function Er(e, t) {
	return h(e) ? /* @__PURE__ */ s({ name: e.name }, t, { setup: e }) : e;
}
function Dr() {
	let e = X();
	return e ? (e.appContext.config.idPrefix || "v") + "-" + e.ids[0] + e.ids[1]++ : "";
}
function Or(e) {
	e.ids = [
		e.ids[0] + e.ids[2]++ + "-",
		0,
		0
	];
}
function kr(e) {
	let n = X(), r = /* @__PURE__ */ nn(null);
	if (n) {
		let i = n.refs === t ? n.refs = {} : n.refs;
		Object.defineProperty(i, e, {
			enumerable: !0,
			get: () => r.value,
			set: (e) => r.value = e
		});
	}
	return r;
}
function Ar(e, t) {
	let n;
	return !!((n = Object.getOwnPropertyDescriptor(e, t)) && !n.configurable);
}
var jr = /* @__PURE__ */ new WeakMap();
function Mr(e, n, r, a, o = !1) {
	if (d(e)) {
		e.forEach((e, t) => Mr(e, n && (d(n) ? n[t] : n), r, a, o));
		return;
	}
	if (Ir(a) && !o) {
		a.shapeFlag & 512 && a.type.__asyncResolved && a.component.subTree.component && Mr(e, n, r, a.component.subTree);
		return;
	}
	let s = a.shapeFlag & 4 ? yo(a.component) : a.el, l = o ? null : s, { i: f, r: p } = e, m = n && n.r, _ = f.refs === t ? f.refs = {} : f.refs, v = f.setupState, y = /* @__PURE__ */ P(v), b = v === t ? i : (e) => !Ar(_, e) && u(y, e), x = (e, t) => !(t && Ar(_, t));
	if (m != null && m !== p) {
		if (Nr(n), g(m)) _[m] = null, b(m) && (v[m] = null);
		else if (/* @__PURE__ */ I(m)) {
			let e = n;
			x(m, e.k) && (m.value = null), e.k && (_[e.k] = null);
		}
	}
	if (h(p)) wn(p, f, 12, [l, _]);
	else {
		let t = g(p), n = /* @__PURE__ */ I(p);
		if (t || n) {
			let i = () => {
				if (e.f) {
					let n = t ? b(p) ? v[p] : _[p] : x(p) || !e.k ? p.value : _[e.k];
					if (o) d(n) && c(n, s);
					else if (d(n)) n.includes(s) || n.push(s);
					else if (t) _[p] = [s], b(p) && (v[p] = _[p]);
					else {
						let t = [s];
						x(p, e.k) && (p.value = t), e.k && (_[e.k] = t);
					}
				} else t ? (_[p] = l, b(p) && (v[p] = l)) : n && (x(p, e.k) && (p.value = l), e.k && (_[e.k] = l));
			};
			if (l) {
				let t = () => {
					i(), jr.delete(e);
				};
				t.id = -1, jr.set(e, t), W(t, r);
			} else Nr(e), i();
		}
	}
}
function Nr(e) {
	let t = jr.get(e);
	t && (t.flags |= 8, jr.delete(e));
}
var Pr = (e) => e.nodeType === 8;
le().requestIdleCallback, le().cancelIdleCallback;
function Fr(e, t) {
	if (Pr(e) && e.data === "[") {
		let n = 1, r = e.nextSibling;
		for (; r;) {
			if (r.nodeType === 1) {
				if (t(r) === !1) break;
			} else if (Pr(r)) {
				if (r.data === "]") {
					if (--n === 0) break;
				} else r.data === "[" && n++;
			}
			r = r.nextSibling;
		}
	} else t(e);
}
var Ir = (e) => !!e.type.__asyncLoader;
// @__NO_SIDE_EFFECTS__
function Lr(e) {
	h(e) && (e = { loader: e });
	let { loader: t, loadingComponent: n, errorComponent: r, delay: i = 200, hydrate: a, timeout: o, suspensible: s = !0, onError: c } = e, l = null, u, d = 0, f = () => (d++, l = null, p()), p = () => {
		let e;
		return l || (e = l = t().catch((e) => {
			if (e = e instanceof Error ? e : Error(String(e)), c) return new Promise((t, n) => {
				c(e, () => t(f()), () => n(e), d + 1);
			});
			throw e;
		}).then((t) => e !== l && l ? l : (t && (t.__esModule || t[Symbol.toStringTag] === "Module") && (t = t.default), u = t, t)));
	};
	return /* @__PURE__ */ Er({
		name: "AsyncComponentWrapper",
		__asyncLoader: p,
		__asyncHydrate(e, t, n) {
			let r = e.isConnected, i = !1;
			(t.bu ||= []).push(() => i = !0);
			let o = () => {
				i || !e.parentNode || r && !e.isConnected || n();
			}, s = a ? () => {
				let n = a(o, (t) => Fr(e, t));
				n && (t.bum ||= []).push(n);
			} : o;
			u ? s() : p().then(() => !t.isUnmounted && s());
		},
		get __asyncResolved() {
			return u;
		},
		setup() {
			let e = Y;
			if (Or(e), u) return () => Rr(u, e);
			let t = (t) => {
				l = null, En(t, e, 13, !r, !0);
			};
			if (s && e.suspense || uo) return p().then((t) => () => Rr(t, e)).catch((e) => (t(e), () => r ? J(r, { error: e }) : null));
			let a = /* @__PURE__ */ L(!1), c = /* @__PURE__ */ L(), d = /* @__PURE__ */ L(!!i), f, m;
			return Pe(() => {
				f != null && clearTimeout(f), m != null && clearTimeout(m);
			}), i && (m = setTimeout(() => {
				e.isUnmounted || (d.value = !1);
			}, i)), o != null && (f = setTimeout(() => {
				if (!e.isUnmounted && !a.value && !c.value) {
					let e = /* @__PURE__ */ Error(`Async component timed out after ${o}ms.`);
					t(e), c.value = e;
				}
			}, o)), p().then(() => {
				e.isUnmounted || (a.value = !0, e.parent && zr(e.parent.vnode) && e.parent.update());
			}).catch((n) => {
				e.isUnmounted ? l = null : (t(n), c.value = n);
			}), () => {
				if (a.value && u) return Rr(u, e);
				if (c.value && r) return J(r, { error: c.value });
				if (n && !d.value) return Rr(n, e);
			};
		}
	});
}
function Rr(e, t) {
	let { ref: n, props: r, children: i, ce: a } = t.vnode, o = J(e, r, i);
	return o.ref = n, o.ce = a, delete t.vnode.ce, o;
}
var zr = (e) => e.type.__isKeepAlive;
function Br(e, t) {
	Hr(e, "a", t);
}
function Vr(e, t) {
	Hr(e, "da", t);
}
function Hr(e, t, n = Y) {
	let r = e.__wdc ||= () => {
		let t = n;
		for (; t;) {
			if (t.isDeactivated) return;
			t = t.parent;
		}
		return e();
	};
	if (Wr(t, r, n), n) {
		let e = n.parent;
		for (; e && e.parent;) zr(e.parent.vnode) && Ur(r, t, n, e), e = e.parent;
	}
}
function Ur(e, t, n, r) {
	let i = Wr(t, e, r, !0), a = Wr("um", () => c(r[t], i), n);
	a.flags = 16;
}
function Wr(e, t, n = Y, r = !1) {
	if (n) {
		let i = n[e] || (n[e] = []), a = t.__weh ||= (...r) => {
			Ze();
			let i = so(n), a = Tn(t, n, e, r);
			return i(), Qe(), a;
		};
		return r ? i.unshift(a) : i.push(a), a;
	}
}
var Gr = (e) => (t, n = Y) => {
	uo && e !== "sp" || Wr(e, (...e) => t(...e), n);
}, Kr = Gr("bm"), qr = Gr("m"), Jr = Gr("bu"), Yr = Gr("u"), Xr = Gr("bum"), Zr = Gr("um"), Qr = Gr("sp"), $r = Gr("rtg"), ei = Gr("rtc");
function ti(e, t = Y) {
	Wr("ec", e, t);
}
var ni = "components", ri = /* @__PURE__ */ Symbol.for("v-ndc");
function ii(e) {
	return g(e) ? ai(ni, e, !1) || e : e || ri;
}
function ai(e, t, n = !0, r = !1) {
	let i = V || Y;
	if (i) {
		let n = i.type;
		if (e === ni) {
			let e = bo(n, !1);
			if (e && (e === t || e === E(t) || e === ie(E(t)))) return n;
		}
		let a = oi(i[e] || n[e], t) || oi(i.appContext[e], t);
		return !a && r ? n : a;
	}
}
function oi(e, t) {
	return e && (e[t] || e[E(t)] || e[ie(E(t))]);
}
function si(e, t, n, r) {
	let i, a = n && n[r], o = d(e);
	if (o || g(e)) {
		let n = o && /* @__PURE__ */ Zt(e), r = !1, s = !1;
		n && (r = !/* @__PURE__ */ N(e), s = /* @__PURE__ */ Qt(e), e = dt(e)), i = Array(e.length);
		for (let n = 0, o = e.length; n < o; n++) i[n] = t(r ? s ? tn(F(e[n])) : F(e[n]) : e[n], n, void 0, a && a[n]);
	} else if (typeof e == "number") {
		if (!Number.isInteger(e) || e < 0) i = [];
		else {
			i = Array(e);
			for (let n = 0; n < e; n++) i[n] = t(n + 1, n, void 0, a && a[n]);
		}
	} else if (v(e)) {
		if (e[Symbol.iterator]) i = Array.from(e, (e, n) => t(e, n, void 0, a && a[n]));
		else {
			let n = Object.keys(e);
			i = Array(n.length);
			for (let r = 0, o = n.length; r < o; r++) {
				let o = n[r];
				i[r] = t(e[o], o, r, a && a[r]);
			}
		}
	} else i = [];
	return n && (n[r] = i), i;
}
function ci(e, t, n, r, i, a) {
	if (n ??= {}, V.ce || V.parent && Ir(V.parent) && V.parent.ce) {
		let e = a != null && n.key == null ? s({}, n, { key: a }) : n, i = Object.keys(e).length > 0;
		return t !== "default" && (e.name = t), Na(), za(G, null, [J("slot", e, r && r())], i ? -2 : 64);
	}
	let o = e[t];
	o && o._c && (o._d = !1);
	let c = Ma.length;
	Na();
	let l;
	try {
		let i = o && li(o(n)), s = n.key || a || i && i.key;
		l = za(G, { key: (s && !_(s) ? s : `_${t}`) + (!i && r ? "_fb" : "") }, i || (r ? r() : []), i && e._ === 1 ? 64 : -2);
	} catch (e) {
		for (let e = Ma.length; e > c; e--) Pa();
		throw e;
	} finally {
		o && o._c && (o._d = !0);
	}
	return !i && l.scopeId && (l.slotScopeIds = [l.scopeId + "-s"]), l;
}
function li(e) {
	return e.some((e) => !Ba(e) || !(e.type === K || e.type === G && !li(e.children))) ? e : null;
}
function ui(e, t) {
	let n = {};
	for (let r in e) n[t && /[A-Z]/.test(r) ? `on:${r}` : ae(r)] = e[r];
	return n;
}
var di = (e) => e ? lo(e) ? yo(e) : di(e.parent) : null, fi = /* @__PURE__ */ s(/* @__PURE__ */ Object.create(null), {
	$: (e) => e,
	$el: (e) => e.vnode.el,
	$data: (e) => e.data,
	$props: (e) => e.props,
	$attrs: (e) => e.attrs,
	$slots: (e) => e.slots,
	$refs: (e) => e.refs,
	$parent: (e) => di(e.parent),
	$root: (e) => di(e.root),
	$host: (e) => e.ce,
	$emit: (e) => e.emit,
	$options: (e) => Ei(e),
	$forceUpdate: (e) => e.f ||= () => {
		In(e.update);
	},
	$nextTick: (e) => e.n ||= Pn.bind(e.proxy),
	$watch: (e) => ar.bind(e)
}), pi = (e, n) => e !== t && !e.__isScriptSetup && u(e, n), mi = {
	get({ _: e }, n) {
		if (n === "__v_skip") return !0;
		let { ctx: r, setupState: i, data: a, props: o, accessCache: s, type: c, appContext: l } = e;
		if (n[0] !== "$") {
			let e = s[n];
			if (e !== void 0) switch (e) {
				case 1: return i[n];
				case 2: return a[n];
				case 4: return r[n];
				case 3: return o[n];
			}
			else if (pi(i, n)) return s[n] = 1, i[n];
			else if (a !== t && u(a, n)) return s[n] = 2, a[n];
			else if (u(o, n)) return s[n] = 3, o[n];
			else if (r !== t && u(r, n)) return s[n] = 4, r[n];
			else xi && (s[n] = 0);
		}
		let d = fi[n], f, p;
		if (d) return n === "$attrs" && M(e.attrs, "get", ""), d(e);
		if ((f = c.__cssModules) && (f = f[n])) return f;
		if (r !== t && u(r, n)) return s[n] = 4, r[n];
		if (p = l.config.globalProperties, u(p, n)) return p[n];
	},
	set({ _: e }, n, r) {
		let { data: i, setupState: a, ctx: o } = e;
		return pi(a, n) ? (a[n] = r, !0) : i !== t && u(i, n) ? (i[n] = r, !0) : u(e.props, n) || n[0] === "$" && n.slice(1) in e ? !1 : (o[n] = r, !0);
	},
	has({ _: { data: e, setupState: n, accessCache: r, ctx: i, appContext: a, props: o, type: s } }, c) {
		let l;
		return !!(r[c] || e !== t && c[0] !== "$" && u(e, c) || pi(n, c) || u(o, c) || u(i, c) || u(fi, c) || u(a.config.globalProperties, c) || (l = s.__cssModules) && l[c]);
	},
	defineProperty(e, t, n) {
		return n.get == null ? u(n, "value") && this.set(e, t, n.value, null) : e._.accessCache[t] = 0, Reflect.defineProperty(e, t, n);
	}
};
function hi() {
	return _i("useSlots").slots;
}
function gi() {
	return _i("useAttrs").attrs;
}
function _i(e) {
	let t = X();
	return t.setupContext ||= vo(t);
}
function vi(e) {
	return d(e) ? e.reduce((e, t) => (e[t] = null, e), {}) : e;
}
function yi(e, t) {
	let n = vi(e);
	for (let e in t) {
		if (e.startsWith("__skip")) continue;
		let r = n[e];
		r ? d(r) || h(r) ? r = n[e] = {
			type: r,
			default: t[e]
		} : r.default = t[e] : r === null && (r = n[e] = { default: t[e] }), r && t[`__skip_${e}`] && (r.skipFactory = !0);
	}
	return n;
}
function bi(e, t) {
	return !e || !t ? e || t : d(e) && d(t) ? e.concat(t) : s({}, vi(e), vi(t));
}
var xi = !0;
function Si(e) {
	let t = Ei(e), n = e.proxy, i = e.ctx;
	xi = !1, t.beforeCreate && wi(t.beforeCreate, e, "bc");
	let { data: a, computed: o, methods: s, watch: c, provide: l, inject: u, created: f, beforeMount: p, mounted: m, beforeUpdate: g, updated: _, activated: y, deactivated: b, beforeDestroy: x, beforeUnmount: S, destroyed: C, unmounted: w, render: T, renderTracked: ee, renderTriggered: te, errorCaptured: ne, serverPrefetch: E, expose: re, inheritAttrs: D, components: ie, directives: ae, filters: O } = t;
	if (u && Ci(u, i, null), s) for (let e in s) {
		let t = s[e];
		h(t) && (i[e] = t.bind(n));
	}
	if (a) {
		let t = a.call(n, n);
		v(t) && (e.data = /* @__PURE__ */ Kt(t));
	}
	if (xi = !0, o) for (let e in o) {
		let t = o[e], a = Z({
			get: h(t) ? t.bind(n, n) : h(t.get) ? t.get.bind(n, n) : r,
			set: !h(t) && h(t.set) ? t.set.bind(n) : r
		});
		Object.defineProperty(i, e, {
			enumerable: !0,
			configurable: !0,
			get: () => a.value,
			set: (e) => a.value = e
		});
	}
	if (c) for (let e in c) Ti(c[e], i, n, e);
	if (l) {
		let e = h(l) ? l.call(n) : l;
		Reflect.ownKeys(e).forEach((t) => {
			Xn(t, e[t]);
		});
	}
	f && wi(f, e, "c");
	function k(e, t) {
		d(t) ? t.forEach((t) => e(t.bind(n))) : t && e(t.bind(n));
	}
	if (k(Kr, p), k(qr, m), k(Jr, g), k(Yr, _), k(Br, y), k(Vr, b), k(ti, ne), k(ei, ee), k($r, te), k(Xr, S), k(Zr, w), k(Qr, E), d(re)) {
		if (re.length) {
			let t = e.exposed ||= {};
			re.forEach((e) => {
				Object.defineProperty(t, e, {
					get: () => n[e],
					set: (t) => n[e] = t,
					enumerable: !0
				});
			});
		} else e.exposed ||= {};
	}
	T && e.render === r && (e.render = T), D != null && (e.inheritAttrs = D), ie && (e.components = ie), ae && (e.directives = ae), E && Or(e);
}
function Ci(e, t, n = r) {
	d(e) && (e = ji(e));
	for (let n in e) {
		let r = e[n], i;
		i = v(r) ? "default" in r ? Zn(r.from || n, r.default, !0) : Zn(r.from || n) : Zn(r), /* @__PURE__ */ I(i) ? Object.defineProperty(t, n, {
			enumerable: !0,
			configurable: !0,
			get: () => i.value,
			set: (e) => i.value = e
		}) : t[n] = i;
	}
}
function wi(e, t, n) {
	Tn(d(e) ? e.map((e) => e.bind(t.proxy)) : e.bind(t.proxy), t, n);
}
function Ti(e, t, n, r) {
	let i = r.includes(".") ? or(n, r) : () => n[r];
	if (g(e)) {
		let n = t[e];
		h(n) && H(i, n);
	} else if (h(e)) H(i, e.bind(n));
	else if (v(e)) {
		if (d(e)) e.forEach((e) => Ti(e, t, n, r));
		else {
			let r = h(e.handler) ? e.handler.bind(n) : t[e.handler];
			h(r) && H(i, r, e);
		}
	}
}
function Ei(e) {
	let t = e.type, { mixins: n, extends: r } = t, { mixins: i, optionsCache: a, config: { optionMergeStrategies: o } } = e.appContext, s = a.get(t), c;
	return s ? c = s : !i.length && !n && !r ? c = t : (c = {}, i.length && i.forEach((e) => Di(c, e, o, !0)), Di(c, t, o)), v(t) && a.set(t, c), c;
}
function Di(e, t, n, r = !1) {
	let { mixins: i, extends: a } = t;
	a && Di(e, a, n, !0), i && i.forEach((t) => Di(e, t, n, !0));
	for (let i in t) if (!(r && i === "expose")) {
		let r = Oi[i] || n && n[i];
		e[i] = r ? r(e[i], t[i]) : t[i];
	}
	return e;
}
var Oi = {
	data: ki,
	props: Ni,
	emits: Ni,
	methods: Mi,
	computed: Mi,
	beforeCreate: U,
	created: U,
	beforeMount: U,
	mounted: U,
	beforeUpdate: U,
	updated: U,
	beforeDestroy: U,
	beforeUnmount: U,
	destroyed: U,
	unmounted: U,
	activated: U,
	deactivated: U,
	errorCaptured: U,
	serverPrefetch: U,
	components: Mi,
	directives: Mi,
	watch: Pi,
	provide: ki,
	inject: Ai
};
function ki(e, t) {
	return t ? e ? function() {
		return s(h(e) ? e.call(this, this) : e, h(t) ? t.call(this, this) : t);
	} : t : e;
}
function Ai(e, t) {
	return Mi(ji(e), ji(t));
}
function ji(e) {
	if (d(e)) {
		let t = {};
		for (let n = 0; n < e.length; n++) t[e[n]] = e[n];
		return t;
	}
	return e;
}
function U(e, t) {
	return e ? [...new Set([].concat(e, t))] : t;
}
function Mi(e, t) {
	return e ? s(/* @__PURE__ */ Object.create(null), e, t) : t;
}
function Ni(e, t) {
	return e ? d(e) && d(t) ? [.../* @__PURE__ */ new Set([...e, ...t])] : s(/* @__PURE__ */ Object.create(null), vi(e), vi(t ?? {})) : t;
}
function Pi(e, t) {
	if (!e) return t;
	if (!t) return e;
	let n = s(/* @__PURE__ */ Object.create(null), e);
	for (let r in t) n[r] = U(e[r], t[r]);
	return n;
}
function Fi() {
	return {
		app: null,
		config: {
			isNativeTag: i,
			performance: !1,
			globalProperties: {},
			optionMergeStrategies: {},
			errorHandler: void 0,
			warnHandler: void 0,
			compilerOptions: {}
		},
		mixins: [],
		components: {},
		directives: {},
		provides: /* @__PURE__ */ Object.create(null),
		optionsCache: /* @__PURE__ */ new WeakMap(),
		propsCache: /* @__PURE__ */ new WeakMap(),
		emitsCache: /* @__PURE__ */ new WeakMap()
	};
}
var Ii = 0;
function Li(e, t) {
	return function(n, r = null) {
		h(n) || (n = s({}, n)), r != null && !v(r) && (r = null);
		let i = Fi(), a = /* @__PURE__ */ new WeakSet(), o = [], c = !1, l = i.app = {
			_uid: Ii++,
			_component: n,
			_props: r,
			_container: null,
			_context: i,
			_instance: null,
			version: To,
			get config() {
				return i.config;
			},
			set config(e) {},
			use(e, ...t) {
				return a.has(e) || (e && h(e.install) ? (a.add(e), e.install(l, ...t)) : h(e) && (a.add(e), e(l, ...t))), l;
			},
			mixin(e) {
				return i.mixins.includes(e) || i.mixins.push(e), l;
			},
			component(e, t) {
				return t ? (i.components[e] = t, l) : i.components[e];
			},
			directive(e, t) {
				return t ? (i.directives[e] = t, l) : i.directives[e];
			},
			mount(a, o, s) {
				if (!c) {
					let u = l._ceVNode || J(n, r);
					return u.appContext = i, s === !0 ? s = "svg" : s === !1 && (s = void 0), o && t ? t(u, a) : e(u, a, s), c = !0, l._container = a, a.__vue_app__ = l, yo(u.component);
				}
			},
			onUnmount(e) {
				o.push(e);
			},
			unmount() {
				c && (Tn(o, l._instance, 16), e(null, l._container), delete l._container.__vue_app__);
			},
			provide(e, t) {
				return i.provides[e] = t, l;
			},
			runWithContext(e) {
				let t = Ri;
				Ri = l;
				try {
					return e();
				} finally {
					Ri = t;
				}
			}
		};
		return l;
	};
}
var Ri = null;
function zi(e, n, r = t) {
	let i = X(), a = E(n), o = D(n), s = Bi(e, a), c = un((s, c) => {
		let l, u = t, d;
		return rr(() => {
			let t = e[a];
			O(l, t) && (l = t, c());
		}), {
			get() {
				return s(), r.get ? r.get(l) : l;
			},
			set(e) {
				let s = r.set ? r.set(e) : e;
				if (!O(s, l) && !(u !== t && O(e, u))) return;
				let f = i.vnode.props, p = !!(f && (n in f || a in f || o in f) && (`onUpdate:${n}` in f || `onUpdate:${a}` in f || `onUpdate:${o}` in f));
				p || (l = e, c()), i.emit(`update:${n}`, s), O(e, u) && (O(e, s) && !O(s, d) || p && u !== t && !O(s, l)) && c(), u = e, d = s;
			}
		};
	});
	return c[Symbol.iterator] = () => {
		let e = 0;
		return { next() {
			return e < 2 ? {
				value: e++ ? s || t : c,
				done: !1
			} : { done: !0 };
		} };
	}, c;
}
var Bi = (e, t) => t === "modelValue" || t === "model-value" ? e.modelModifiers : e[`${t}Modifiers`] || e[`${E(t)}Modifiers`] || e[`${D(t)}Modifiers`];
function Vi(e, n, ...r) {
	if (e.isUnmounted) return;
	let i = e.vnode.props || t, a = r, o = n.startsWith("update:"), s = o && Bi(i, n.slice(7));
	s && (s.trim && (a = r.map((e) => g(e) ? e.trim() : e)), s.number && (a = a.map(se)));
	let c, l = i[c = ae(n)] || i[c = ae(E(n))];
	!l && o && (l = i[c = ae(D(n))]), l && Tn(l, e, 6, a);
	let u = i[c + "Once"];
	if (u) {
		if (!e.emitted) e.emitted = {};
		else if (e.emitted[c]) return;
		e.emitted[c] = !0, Tn(u, e, 6, a);
	}
}
var Hi = /* @__PURE__ */ new WeakMap();
function Ui(e, t, n = !1) {
	let r = n ? Hi : t.emitsCache, i = r.get(e);
	if (i !== void 0) return i;
	let a = e.emits, o = {}, c = !1;
	if (!h(e)) {
		let r = (e) => {
			let n = Ui(e, t, !0);
			n && (c = !0, s(o, n));
		};
		!n && t.mixins.length && t.mixins.forEach(r), e.extends && r(e.extends), e.mixins && e.mixins.forEach(r);
	}
	return !a && !c ? (v(e) && r.set(e, null), null) : (d(a) ? a.forEach((e) => o[e] = null) : s(o, a), v(e) && r.set(e, o), o);
}
function Wi(e, t) {
	return !e || !a(t) ? !1 : (t = t.slice(2), t = t === "Once" ? t : t.replace(/Once$/, ""), u(e, t[0].toLowerCase() + t.slice(1)) || u(e, D(t)) || u(e, t));
}
function Gi(e) {
	let { type: t, vnode: n, proxy: r, withProxy: i, propsOptions: [a], slots: s, attrs: c, emit: l, render: u, renderCache: d, props: f, data: p, setupState: m, ctx: h, inheritAttrs: g } = e, _ = Kn(e), v, y;
	try {
		if (n.shapeFlag & 4) {
			let e = i || r, t = e;
			v = Xa(u.call(t, e, d, f, m, p, h)), y = c;
		} else {
			let e = t;
			v = Xa(e.length > 1 ? e(f, {
				attrs: c,
				slots: s,
				emit: l
			}) : e(f, null)), y = t.props ? c : qi(c);
		}
	} catch (t) {
		Ma.length = 0, En(t, e, 1), v = J(K);
	}
	let b = v;
	if (y && g !== !1) {
		let e = Object.keys(y), { shapeFlag: t } = b;
		e.length && t & 7 && (a && e.some(o) && (y = Ji(y, a)), b = qa(b, y, !1, !0));
	}
	return n.dirs && (b = qa(b, null, !1, !0), b.dirs = b.dirs ? b.dirs.concat(n.dirs) : n.dirs), n.transition && wr(lr(b.type) && Cr(b) || b, n.transition), v = b, Kn(_), v;
}
function Ki(e, t = !0) {
	let n;
	for (let t = 0; t < e.length; t++) {
		let r = e[t];
		if (Ba(r)) {
			if (r.type !== K || r.children === "v-if") {
				if (n) return;
				n = r;
			}
		} else return;
	}
	return n;
}
var qi = (e) => {
	let t;
	for (let n in e) (n === "class" || n === "style" || a(n)) && ((t ||= {})[n] = e[n]);
	return t;
}, Ji = (e, t) => {
	let n = {};
	for (let r in e) o(r) && r.slice(9) in t || (n[r] = e[r]);
	return n;
};
function Yi(e, t, n) {
	let { props: r, children: i, component: a } = e, { props: o, children: s, patchFlag: c } = t, l = a.emitsOptions;
	if (t.dirs || t.transition) return !0;
	if (n && c >= 0) {
		if (c & 1024) return !0;
		if (c & 16) return r ? Xi(r, o, l) : !!o;
		if (c & 8) {
			let e = t.dynamicProps;
			for (let t = 0; t < e.length; t++) {
				let n = e[t];
				if (Zi(o, r, n) && !Wi(l, n)) return !0;
			}
		}
	} else return (i || s) && (!s || !s.$stable) ? !0 : r === o ? !1 : r ? !o || Xi(r, o, l) : !!o;
	return !1;
}
function Xi(e, t, n) {
	let r = Object.keys(t);
	if (r.length !== Object.keys(e).length) return !0;
	for (let i = 0; i < r.length; i++) {
		let a = r[i];
		if (!u(e, a) || Zi(t, e, a) && !Wi(n, a)) return !0;
	}
	return !1;
}
function Zi(e, t, n) {
	let r = e[n], i = t[n];
	return n === "style" && v(r) && v(i) ? !we(r, i) : r !== i;
}
function Qi({ vnode: e, parent: t, suspense: n }, r) {
	for (; t;) {
		let n = t.subTree;
		if (n.suspense && n.suspense.activeBranch === e && (n.suspense.vnode.el = n.el = r, e = n), n === e) (e = t.vnode).el = r, t = t.parent;
		else break;
	}
	n && n.activeBranch === e && (n.vnode.el = r);
}
var $i = {}, ea = () => Object.create($i), ta = (e) => Object.getPrototypeOf(e) === $i;
function na(e, t, n, r = !1) {
	let i = {}, a = ea();
	e.propsDefaults = /* @__PURE__ */ Object.create(null), ia(e, t, i, a);
	for (let t in e.propsOptions[0]) t in i || (i[t] = void 0);
	e.props = n ? r ? i : /* @__PURE__ */ qt(i) : e.type.props ? i : a, e.attrs = a;
}
function ra(e, t, n, r) {
	let { props: i, attrs: a, vnode: { patchFlag: o } } = e, s = /* @__PURE__ */ P(i), [c] = e.propsOptions, l = !1;
	if ((r || o > 0) && !(o & 16)) {
		if (o & 8) {
			let n = e.vnode.dynamicProps;
			for (let r = 0; r < n.length; r++) {
				let o = n[r];
				if (Wi(e.emitsOptions, o)) continue;
				let d = t[o];
				if (c) {
					if (u(a, o)) d !== a[o] && (a[o] = d, l = !0);
					else {
						let t = E(o);
						i[t] = aa(c, s, t, d, e, !1);
					}
				} else d !== a[o] && (a[o] = d, l = !0);
			}
		}
	} else {
		ia(e, t, i, a) && (l = !0);
		let r;
		for (let a in s) t && (u(t, a) || (r = D(a)) !== a && u(t, r)) || (c ? n && (n[a] !== void 0 || n[r] !== void 0) && (i[a] = aa(c, s, a, void 0, e, !0)) : delete i[a]);
		if (a !== s) for (let e in a) t && u(t, e) || (delete a[e], l = !0);
	}
	l && ct(e.attrs, "set", "");
}
function ia(e, n, r, i) {
	let [a, o] = e.propsOptions, s = !1, c;
	if (n) for (let t in n) {
		if (T(t)) continue;
		let l = n[t], d;
		a && u(a, d = E(t)) ? !o || !o.includes(d) ? r[d] = l : (c ||= {})[d] = l : Wi(e.emitsOptions, t) || t in i && l === i[t] || (i[t] = l, s = !0);
	}
	if (o) {
		let n = /* @__PURE__ */ P(r), i = c || t;
		for (let t = 0; t < o.length; t++) {
			let s = o[t];
			r[s] = aa(a, n, s, i[s], e, !u(i, s));
		}
	}
	return s;
}
function aa(e, t, n, r, i, a) {
	let o = e[n];
	if (o != null) {
		let e = u(o, "default");
		if (e && r === void 0) {
			let e = o.default;
			if (o.type !== Function && !o.skipFactory && h(e)) {
				let { propsDefaults: a } = i;
				if (n in a) r = a[n];
				else {
					let o = so(i);
					r = a[n] = e.call(null, t), o();
				}
			} else r = e;
			i.ce && i.ce._setProp(n, r);
		}
		o[0] && (a && !e ? r = !1 : o[1] && (r === "" || r === D(n)) && (r = !0));
	}
	return r;
}
var oa = /* @__PURE__ */ new WeakMap();
function sa(e, r, i = !1) {
	let a = i ? oa : r.propsCache, o = a.get(e);
	if (o) return o;
	let c = e.props, l = {}, f = [], p = !1;
	if (!h(e)) {
		let t = (e) => {
			p = !0;
			let [t, n] = sa(e, r, !0);
			s(l, t), n && f.push(...n);
		};
		!i && r.mixins.length && r.mixins.forEach(t), e.extends && t(e.extends), e.mixins && e.mixins.forEach(t);
	}
	if (!c && !p) return v(e) && a.set(e, n), n;
	if (d(c)) for (let e = 0; e < c.length; e++) {
		let n = E(c[e]);
		ca(n) && (l[n] = t);
	}
	else if (c) for (let e in c) {
		let t = E(e);
		if (ca(t)) {
			let n = c[e], r = l[t] = d(n) || h(n) ? { type: n } : s({}, n), i = r.type, a = !1, o = !0;
			if (d(i)) for (let e = 0; e < i.length; ++e) {
				let t = i[e], n = h(t) && t.name;
				if (n === "Boolean") {
					a = !0;
					break;
				}
				n === "String" && (o = !1);
			}
			else a = h(i) && i.name === "Boolean";
			r[0] = a, r[1] = o, (a || u(r, "default")) && f.push(t);
		}
	}
	let m = [l, f];
	return v(e) && a.set(e, m), m;
}
function ca(e) {
	return e[0] !== "$" && !T(e);
}
var la = (e) => e === "_" || e === "_ctx" || e === "$stable", ua = (e) => d(e) ? e.map(Xa) : [Xa(e)], da = (e, t, n) => {
	if (t._n) return t;
	let r = qn((...e) => ua(t(...e)), n);
	return r._c = !1, r;
}, fa = (e, t, n) => {
	let r = e._ctx;
	for (let n in e) {
		if (la(n)) continue;
		let i = e[n];
		if (h(i)) t[n] = da(n, i, r);
		else if (i != null) {
			let e = ua(i);
			t[n] = () => e;
		}
	}
}, pa = (e, t) => {
	let n = ua(t);
	e.slots.default = () => n;
}, ma = (e, t, n) => {
	for (let r in t) (n || !la(r)) && (e[r] = t[r]);
}, ha = (e, t, n) => {
	let r = e.slots = ea();
	if (e.vnode.shapeFlag & 32) {
		let e = t._;
		e ? (ma(r, t, n), n && oe(r, "_", e, !0)) : fa(t, r);
	} else t && pa(e, t);
}, ga = (e, n, r) => {
	let { vnode: i, slots: a } = e, o = !0, s = t;
	if (i.shapeFlag & 32) {
		let e = n._;
		e ? r && e === 1 ? o = !1 : ma(a, n, r) : (o = !n.$stable, fa(n, a)), s = n;
	} else n && (pa(e, n), s = { default: 1 });
	if (o) for (let e in a) !la(e) && s[e] == null && delete a[e];
}, W = ka;
function _a(e) {
	return va(e);
}
function va(e, i) {
	let a = le();
	a.__VUE__ = !0;
	let { insert: o, remove: s, patchProp: c, createElement: l, createText: u, createComment: d, setText: f, setElementText: p, parentNode: m, nextSibling: h, setScopeId: g = r, insertStaticContent: _ } = e, v = (e, t, r, i = null, a = null, o = null, s = void 0, c = null, l = !!t.dynamicChildren) => {
		if (e === t) return;
		e && !Va(e, t) && (i = ye(e), me(e, a, o, !0), e = null), t.patchFlag === -2 && (l = !1, t.dynamicChildren = null), t.dynamicChildren && e && e.dynamicChildren && e.dynamicChildren.hasOnce && (t.dynamicChildren === n && (t.dynamicChildren = []), t.dynamicChildren.hasOnce = !0);
		let { type: u, ref: d, shapeFlag: f } = t;
		switch (u) {
			case Aa:
				y(e, t, r, i);
				break;
			case K:
				b(e, t, r, i);
				break;
			case ja:
				e ?? x(t, r, i, s);
				break;
			case G:
				ie(e, t, r, i, a, o, s, c, l);
				break;
			default: f & 1 ? w(e, t, r, i, a, o, s, c, l) : f & 6 ? ae(e, t, r, i, a, o, s, c, l) : (f & 64 || f & 128) && u.process(e, t, r, i, a, o, s, c, l, xe);
		}
		d != null && a ? Mr(d, e && e.ref, o, t || e, !t) : d == null && e && e.ref != null && Mr(e.ref, null, o, e, !0);
	}, y = (e, t, n, r) => {
		if (e == null) o(t.el = u(t.children), n, r);
		else {
			let n = t.el = e.el;
			t.children !== e.children && f(n, t.children);
		}
	}, b = (e, t, n, r) => {
		e == null ? o(t.el = d(t.children || ""), n, r) : t.el = e.el;
	}, x = (e, t, n, r) => {
		[e.el, e.anchor] = _(e.children, t, n, r, e.el, e.anchor);
	}, S = ({ el: e, anchor: t }, n, r) => {
		let i;
		for (; e && e !== t;) i = h(e), o(e, n, r), e = i;
		o(t, n, r);
	}, C = ({ el: e, anchor: t }) => {
		let n;
		for (; e && e !== t;) n = h(e), s(e), e = n;
		s(t);
	}, w = (e, t, n, r, i, a, o, s, c) => {
		if (t.type === "svg" ? o = "svg" : t.type === "math" && (o = "mathml"), e == null) ee(t, n, r, i, a, o, s, c);
		else {
			let n = e.el && e.el._isVueCE ? e.el : null;
			try {
				n && n._beginPatch(), E(e, t, i, a, o, s, c);
			} finally {
				n && n._endPatch();
			}
		}
	}, ee = (e, t, n, r, i, a, s, u) => {
		let d, f, { props: m, shapeFlag: h, transition: g, dirs: _ } = e;
		if (d = e.el = l(e.type, a, m && m.is, m), h & 8 ? p(d, e.children) : h & 16 && ne(e.children, d, null, r, i, ya(e, a), s, u), _ && Yn(e, null, r, "created"), te(d, e, e.scopeId, s, r), m) {
			for (let e in m) e !== "value" && !T(e) && c(d, e, null, m[e], a, r);
			"value" in m && c(d, "value", null, m.value, a), (f = m.onVnodeBeforeMount) && eo(f, r, e);
		}
		_ && Yn(e, null, r, "beforeMount");
		let v = xa(i, g);
		v ? g.beforeEnter(d) : g && !g.persisted && (d[Oa] = !0), o(d, t, n), ((f = m && m.onVnodeMounted) || v || _) && W(() => {
			try {
				f && eo(f, r, e), v && g.enter(d), _ && Yn(e, null, r, "mounted");
			} finally {}
		}, i);
	}, te = (e, t, n, r, i) => {
		if (n && g(e, n), r) for (let t = 0; t < r.length; t++) g(e, r[t]);
		if (i) {
			let n = i.subTree;
			if (t === n || Da(n.type) && (n.ssContent === t || n.ssFallback === t)) {
				let t = i.vnode;
				te(e, t, t.scopeId, t.slotScopeIds, i.parent);
			}
		}
	}, ne = (e, t, n, r, i, a, o, s, c = 0) => {
		for (let l = c; l < e.length; l++) {
			let c = e[l] = s ? Za(e[l]) : Xa(e[l]);
			v(null, c, t, n, r, i, a, o, s);
		}
	}, E = (e, n, r, i, a, o, s) => {
		let l = n.el = e.el, { patchFlag: u, dynamicChildren: d, dirs: f } = n;
		u |= e.patchFlag & 16;
		let m = e.props || t, h = n.props || t, g;
		if (r && ba(r, !1), (g = h.onVnodeBeforeUpdate) && eo(g, r, n, e), f && Yn(n, e, r, "beforeUpdate"), r && ba(r, !0), d && (!e.dynamicChildren || e.dynamicChildren.length !== d.length) && (u = 0, s = !1, d = null), (m.innerHTML && h.innerHTML == null || m.textContent && h.textContent == null) && p(l, ""), d ? re(e.dynamicChildren, d, l, r, i, ya(n, a), o) : s || ue(e, n, l, null, r, i, ya(n, a), o, !1), u > 0) {
			if (u & 16) D(l, m, h, r, a);
			else if (u & 2 && m.class !== h.class && c(l, "class", null, h.class, a), u & 4 && c(l, "style", m.style, h.style, a), u & 8) {
				let e = n.dynamicProps;
				for (let t = 0; t < e.length; t++) {
					let n = e[t], i = m[n], o = h[n];
					(o !== i || n === "value") && c(l, n, i, o, a, r);
				}
			}
			u & 1 && e.children !== n.children && p(l, n.children);
		} else !s && d == null && D(l, m, h, r, a);
		((g = h.onVnodeUpdated) || f) && W(() => {
			g && eo(g, r, n, e), f && Yn(n, e, r, "updated");
		}, i);
	}, re = (e, t, n, r, i, a, o) => {
		for (let s = 0; s < t.length; s++) {
			let c = e[s], l = t[s], u = c.el || Ea(c), d = u && (c.type === G || !Va(c, l) || c.shapeFlag & 198) ? m(u) : n;
			v(c, l, d, null, r, i, a, o, !0);
		}
	}, D = (e, n, r, i, a) => {
		if (n !== r) {
			if (n !== t) for (let t in n) !T(t) && !(t in r) && c(e, t, n[t], null, a, i);
			for (let t in r) {
				if (T(t)) continue;
				let o = r[t], s = n[t];
				o !== s && t !== "value" && c(e, t, s, o, a, i);
			}
			"value" in r && c(e, "value", n.value, r.value, a);
		}
	}, ie = (e, t, n, r, i, a, s, c, l) => {
		let d = t.el = e ? e.el : u(""), f = t.anchor = e ? e.anchor : u(""), { patchFlag: p, dynamicChildren: m, slotScopeIds: h } = t;
		h && (c = c ? c.concat(h) : h), e == null ? (o(d, n, r), o(f, n, r), ne(t.children || [], n, f, i, a, s, c, l)) : p > 0 && p & 64 && m && e.dynamicChildren && e.dynamicChildren.length === m.length ? (re(e.dynamicChildren, m, n, i, a, s, c), (t.key != null || i && t === i.subTree) && Sa(e, t, !0)) : ue(e, t, n, f, i, a, s, c, l);
	}, ae = (e, t, n, r, i, a, o, s, c) => {
		t.slotScopeIds = s, e == null ? t.shapeFlag & 512 ? i.ctx.activate(t, n, r, o, c) : O(t, n, r, i, a, o, c) : oe(e, t, c);
	}, O = (e, t, n, r, i, a, o) => {
		let s = e.component = io(e, r, i);
		if (zr(e) && (s.ctx.renderer = xe), fo(s, !1, o), s.asyncDep) {
			if (i && i.registerDep(s, se, o, a), !e.el) {
				let r = s.subTree = J(K);
				b(null, r, t, n), e.placeholder = r.el;
			}
		} else se(s, e, t, n, i, a, o);
	}, oe = (e, t, n) => {
		let r = t.component = e.component;
		if (Yi(e, t, n)) {
			if (r.asyncDep && !r.asyncResolved) {
				t.el = e.el, t.placeholder = e.placeholder, ce(r, t, n);
				return;
			}
			r.next = t, r.update();
		} else t.el = e.el, t.placeholder = e.placeholder, r.vnode = t;
	}, se = (e, t, n, r, i, a, o) => {
		let s = () => {
			if (e.isMounted) {
				let { next: t, bu: n, u: r, parent: s, vnode: c } = e;
				{
					let n = wa(e);
					if (n) {
						t && (t.el = c.el, ce(e, t, o)), n.asyncDep.then(() => {
							let t = () => {
								e.job.flags & 8 || (i && i.pendingBranch ? W(t, i) : l());
							};
							t.flags = 48, W(t, i);
						});
						return;
					}
				}
				let u = t, d;
				ba(e, !1), t ? (t.el = c.el, ce(e, t, o)) : t = c, n && k(n), (d = t.props && t.props.onVnodeBeforeUpdate) && eo(d, s, t, c), ba(e, !0);
				let f = Gi(e), p = e.subTree;
				e.subTree = f, v(p, f, m(p.el || Ea(p)), ye(p), e, i, a), t.el = f.el, u === null && Qi(e, f.el), r && W(r, i), (d = t.props && t.props.onVnodeUpdated) && W(() => eo(d, s, t, c), i);
			} else {
				let o, { el: s, props: c } = t, { bm: l, m: u, parent: d, root: f, type: p } = e, m = Ir(t);
				if (ba(e, !1), l && k(l), !m && (o = c && c.onVnodeBeforeMount) && eo(o, d, t), ba(e, !0), s && Ce) {
					let t = () => {
						e.subTree = Gi(e), Ce(s, e.subTree, e, i, null);
					};
					m && p.__asyncHydrate ? p.__asyncHydrate(s, e, t) : t();
				} else {
					f.ce && f.ce._hasShadowRoot() && f.ce._injectChildStyle(p, e.parent ? e.parent.type : void 0);
					let o = e.subTree = Gi(e);
					v(null, o, n, r, e, i, a), t.el = o.el;
				}
				if (u && W(u, i), !m && (o = c && c.onVnodeMounted)) {
					let e = t;
					W(() => eo(o, d, e), i);
				}
				(t.shapeFlag & 256 || d && Ir(d.vnode) && d.vnode.shapeFlag & 256) && e.a && W(e.a, i), e.isMounted = !0, t = n = r = null;
			}
		};
		e.scope.on();
		let c = e.effect = new Ie(s);
		e.scope.off();
		let l = e.update = c.run.bind(c), u = e.job = c.runIfDirty.bind(c);
		u.i = e, u.id = e.uid, c.scheduler = () => In(u), ba(e, !0), l();
	}, ce = (e, t, n) => {
		t.component = e;
		let r = e.vnode.props;
		e.vnode = t, e.next = null, ra(e, t.props, r, n), ga(e, t.children, n), Ze(), zn(e), Qe();
	}, ue = (e, t, n, r, i, a, o, s, c = !1) => {
		let l = e && e.children, u = e ? e.shapeFlag : 0, d = t.children, { patchFlag: f, shapeFlag: m } = t;
		if (f > 0) {
			if (f & 128) {
				fe(l, d, n, r, i, a, o, s, c);
				return;
			}
			if (f & 256) {
				de(l, d, n, r, i, a, o, s, c);
				return;
			}
		}
		m & 8 ? (u & 16 && ve(l, i, a), d !== l && p(n, d)) : u & 16 ? m & 16 ? fe(l, d, n, r, i, a, o, s, c) : ve(l, i, a, !0) : (u & 8 && p(n, ""), m & 16 && ne(d, n, r, i, a, o, s, c));
	}, de = (e, t, r, i, a, o, s, c, l) => {
		e ||= n, t ||= n;
		let u = e.length, d = t.length, f = Math.min(u, d), p = 0;
		for (; p < f; p++) {
			let n = t[p] = l ? Za(t[p]) : Xa(t[p]);
			v(e[p], n, r, null, a, o, s, c, l);
		}
		u > d ? ve(e, a, o, !0, !1, f) : ne(t, r, i, a, o, s, c, l, f);
	}, fe = (e, t, r, i, a, o, s, c, l) => {
		let u = 0, d = t.length, f = e.length - 1, p = d - 1;
		for (; u <= f && u <= p;) {
			let n = e[u], i = t[u] = l ? Za(t[u]) : Xa(t[u]);
			if (Va(n, i)) v(n, i, r, null, a, o, s, c, l);
			else break;
			u++;
		}
		for (; u <= f && u <= p;) {
			let n = e[f], i = t[p] = l ? Za(t[p]) : Xa(t[p]);
			if (Va(n, i)) v(n, i, r, null, a, o, s, c, l);
			else break;
			f--, p--;
		}
		if (u > f) {
			if (u <= p) {
				let e = p + 1, n = e < d ? t[e].el : i;
				for (; u <= p;) v(null, t[u] = l ? Za(t[u]) : Xa(t[u]), r, n, a, o, s, c, l), u++;
			}
		} else if (u > p) for (; u <= f;) me(e[u], a, o, !0), u++;
		else {
			let m = u, h = u, g = /* @__PURE__ */ new Map();
			for (u = h; u <= p; u++) {
				let e = t[u] = l ? Za(t[u]) : Xa(t[u]);
				e.key != null && g.set(e.key, u);
			}
			let _, y = 0, b = p - h + 1, x = !1, S = 0, C = Array(b);
			for (u = 0; u < b; u++) C[u] = 0;
			for (u = m; u <= f; u++) {
				let n = e[u];
				if (y >= b) {
					me(n, a, o, !0);
					continue;
				}
				let i;
				if (n.key != null) i = g.get(n.key);
				else for (_ = h; _ <= p; _++) if (C[_ - h] === 0 && Va(n, t[_])) {
					i = _;
					break;
				}
				i === void 0 ? me(n, a, o, !0) : (C[i - h] = u + 1, i >= S ? S = i : x = !0, v(n, t[i], r, null, a, o, s, c, l), y++);
			}
			let w = x ? Ca(C) : n;
			for (_ = w.length - 1, u = b - 1; u >= 0; u--) {
				let e = h + u, n = t[e], f = t[e + 1], p = e + 1 < d ? f.el || Ea(f) : i;
				C[u] === 0 ? v(null, n, r, p, a, o, s, c, l) : x && (_ < 0 || u !== w[_] ? pe(n, r, p, 2) : _--);
			}
		}
	}, pe = (e, t, n, r, i = null) => {
		let { el: a, type: c, transition: l, children: u, shapeFlag: d } = e;
		if (d & 6) pe(e.component.subTree, t, n, r);
		else if (d & 128) e.suspense.move(t, n, r);
		else if (d & 64) c.move(e, t, n, xe);
		else if (c === G) {
			o(a, t, n);
			for (let e = 0; e < u.length; e++) pe(u[e], t, n, r);
			o(e.anchor, t, n);
		} else if (c === ja) S(e, t, n);
		else if (r !== 2 && d & 1 && l) {
			if (r === 0) l.persisted && !a[xr] ? o(a, t, n) : (l.beforeEnter(a), o(a, t, n), W(() => l.enter(a), i));
			else {
				let { leave: r, delayLeave: i, afterLeave: c } = l, u = () => {
					e.ctx.isUnmounted ? s(a) : o(a, t, n);
				}, d = () => {
					let e = a._isLeaving || !!a[xr];
					a._isLeaving && a[xr](!0), l.persisted && !e ? u() : r(a, () => {
						u(), c && c();
					});
				};
				i ? i(a, u, d) : d();
			}
		} else o(a, t, n);
	}, me = (e, t, n, r = !1, i = !1) => {
		let { type: a, props: o, ref: s, children: c, dynamicChildren: l, shapeFlag: u, patchFlag: d, dirs: f, cacheIndex: p, memo: m } = e;
		if ((d === -2 || l && l.hasOnce) && (i = !1), s != null && (Ze(), Mr(s, null, n, e, !0), Qe()), p == null || e.ctx && e.ctx !== t || (t.renderCache[p] = void 0), u & 256 && t.ctx.deactivate(e)) return;
		let h = u & 1 && f, g = !Ir(e), _;
		if (g && (_ = o && o.onVnodeBeforeUnmount) && eo(_, t, e), u & 6) _e(e.component, n, r);
		else {
			if (u & 128) {
				e.suspense.unmount(n, r);
				return;
			}
			h && Yn(e, null, t, "beforeUnmount"), u & 64 ? e.type.remove(e, t, n, xe, r) : l && !l.hasOnce && (a !== G || d > 0 && d & 64) ? ve(l, t, n, !1, !0) : (a === G && d & 384 || !i && u & 16) && ve(c, t, n), r && he(e);
		}
		let v = m != null && p == null;
		(g && (_ = o && o.onVnodeUnmounted) || h || v) && W(() => {
			_ && eo(_, t, e), h && Yn(e, null, t, "unmounted"), v && (e.el = null);
		}, n);
	}, he = (e) => {
		let { type: t, el: n, anchor: r, transition: i } = e, a = t === G;
		if (a && !i) {
			ge(n, r);
			return;
		}
		if (t === ja) {
			C(e), i && !i.persisted && i.afterLeave && i.afterLeave();
			return;
		}
		let o = a ? Tr(e) : e, c = () => {
			a ? m(n) && ge(n, r) : s(n), i && !i.persisted && i.afterLeave && i.afterLeave();
		};
		if (o && o.shapeFlag & 1 && i && !i.persisted) {
			let { leave: e, delayLeave: t } = i, n = o.el, r = () => e(n, c);
			t ? t(n, c, r) : r();
		} else c();
	}, ge = (e, t) => {
		let n;
		for (; e !== t;) n = h(e), s(e), e = n;
		s(t);
	}, _e = (e, t, n) => {
		let { bum: r, scope: i, job: a, subTree: o, um: s, m: c, a: l } = e;
		Ta(c), Ta(l), r && k(r), i.stop(), a ? (a.flags |= 8, me(o, e, t, n)) : o && (o.transition = e.vnode.transition, me(o, e, t, n)), s && W(s, t);
		let u = () => {
			e.isUnmounted = !0;
		};
		u.flags = 16, W(u, t);
	}, ve = (e, t, n, r = !1, i = !1, a = 0) => {
		for (let o = a; o < e.length; o++) me(e[o], t, n, r, i);
	}, ye = (e) => {
		if (e.shapeFlag & 6) return ye(e.component.subTree);
		if (e.shapeFlag & 128) return e.suspense.next();
		let t = h(e.anchor || e.el), n = t && t[cr];
		return n ? h(n) : t;
	}, be = (e, t, n) => {
		Hn(() => {
			e == null ? t._vnode && me(t._vnode, null, null, !0) : v(t._vnode || null, e, t, null, null, null, n), t._vnode = e;
		}, e && t._vnode ? void 0 : e && e.component ? e.component.uid : ro());
	}, xe = {
		p: v,
		um: me,
		m: pe,
		r: he,
		mt: O,
		mc: ne,
		pc: ue,
		pbc: re,
		n: ye,
		o: e
	}, Se, Ce;
	return i && ([Se, Ce] = i(xe)), {
		render: be,
		hydrate: Se,
		createApp: Li(be, Se)
	};
}
function ya({ type: e, props: t }, n) {
	return n === "svg" && e === "foreignObject" || n === "mathml" && e === "annotation-xml" && t && t.encoding && t.encoding.includes("html") ? void 0 : n;
}
function ba({ effect: e, job: t }, n) {
	n ? (e.flags |= 32, t.flags |= 4) : (e.flags &= -33, t.flags &= -5);
}
function xa(e, t) {
	return (!e || e && !e.pendingBranch) && t && !t.persisted;
}
function Sa(e, t, n = !1) {
	let r = e.children, i = t.children;
	if (d(r) && d(i)) for (let e = 0; e < r.length; e++) {
		let t = r[e], a = i[e];
		a.shapeFlag & 1 && !a.dynamicChildren && ((a.patchFlag <= 0 || a.patchFlag === 32) && (a = i[e] = Za(i[e]), a.el = t.el), !n && a.patchFlag !== -2 && Sa(t, a)), a.type === Aa && (a.patchFlag === -1 && (a = i[e] = Za(a)), a.el = t.el), a.type === K && !a.el && (a.el = t.el);
	}
}
function Ca(e) {
	let t = e.slice(), n = [0], r, i, a, o, s, c = e.length;
	for (r = 0; r < c; r++) {
		let c = e[r];
		if (c !== 0) {
			if (i = n[n.length - 1], e[i] < c) {
				t[r] = i, n.push(r);
				continue;
			}
			for (a = 0, o = n.length - 1; a < o;) s = a + o >> 1, e[n[s]] < c ? a = s + 1 : o = s;
			c < e[n[a]] && (a > 0 && (t[r] = n[a - 1]), n[a] = r);
		}
	}
	for (a = n.length, o = n[a - 1]; a-- > 0;) n[a] = o, o = t[o];
	return n;
}
function wa(e) {
	let t = e.subTree.component;
	if (t) return t.asyncDep && !t.asyncResolved ? t : wa(t);
}
function Ta(e) {
	if (e) for (let t = 0; t < e.length; t++) e[t].flags |= 8;
}
function Ea(e) {
	if (e.placeholder) return e.placeholder;
	let t = e.component;
	if (t) return Ea(t.subTree);
	let n = e.suspense;
	return n && n.activeBranch ? Ea(n.activeBranch) : null;
}
var Da = (e) => e.__isSuspense, Oa = /* @__PURE__ */ Symbol("_deferredEnter");
function ka(e, t) {
	t && t.pendingBranch ? d(e) ? t.effects.push(...e) : t.effects.push(e) : Rn(e);
}
var G = /* @__PURE__ */ Symbol.for("v-fgt"), Aa = /* @__PURE__ */ Symbol.for("v-txt"), K = /* @__PURE__ */ Symbol.for("v-cmt"), ja = /* @__PURE__ */ Symbol.for("v-stc"), Ma = [], q = null;
function Na(e = !1) {
	Ma.push(q = e ? null : []);
}
function Pa() {
	Ma.pop(), q = Ma[Ma.length - 1] || null;
}
var Fa = 1;
function Ia(e, t = !1) {
	Fa += e, e < 0 && q && t && (q.hasOnce = !0);
}
function La(e) {
	return e.dynamicChildren = Fa > 0 ? q || n : null, Pa(), Fa > 0 && q && q.push(e), e;
}
function Ra(e, t, n, r, i, a) {
	return La(Wa(e, t, n, r, i, a, !0));
}
function za(e, t, n, r, i) {
	return La(J(e, t, n, r, i, !0));
}
function Ba(e) {
	return e ? e.__v_isVNode === !0 : !1;
}
function Va(e, t) {
	return e.type === t.type && e.key === t.key;
}
var Ha = ({ key: e }) => e ?? null, Ua = ({ ref: e, ref_key: t, ref_for: n }) => (typeof e == "number" && (e = "" + e), e == null ? null : g(e) || /* @__PURE__ */ I(e) || h(e) ? {
	i: V,
	r: e,
	k: t,
	f: !!n
} : e);
function Wa(e, t = null, n = null, r = 0, i = null, a = e === G ? 0 : 1, o = !1, s = !1) {
	let c = {
		__v_isVNode: !0,
		__v_skip: !0,
		type: e,
		props: t,
		key: t && Ha(t),
		ref: t && Ua(t),
		scopeId: Gn,
		slotScopeIds: null,
		children: n,
		component: null,
		suspense: null,
		ssContent: null,
		ssFallback: null,
		dirs: null,
		transition: null,
		el: null,
		anchor: null,
		target: null,
		targetStart: null,
		targetAnchor: null,
		staticCount: 0,
		shapeFlag: a,
		patchFlag: r,
		dynamicProps: i,
		dynamicChildren: null,
		appContext: null,
		ctx: V
	};
	return s ? (Qa(c, n), a & 128 && e.normalize(c)) : n && (c.shapeFlag |= g(n) ? 8 : 16), Fa > 0 && !o && q && (c.patchFlag > 0 || a & 6) && c.patchFlag !== 32 && q.push(c), c;
}
var J = Ga;
function Ga(e, t = null, n = null, r = 0, i = null, a = !1) {
	if (e && e !== ri || (e = K), Ba(e)) {
		let r = qa(e, t, !0);
		return n && Qa(r, n), Fa > 0 && !a && q && (r.shapeFlag & 6 ? q[q.indexOf(e)] = r : q.push(r)), r.patchFlag = -2, r;
	}
	if (xo(e) && (e = e.__vccOpts), t) {
		t = Ka(t);
		let { class: e, style: n } = t;
		e && !g(e) && (t.class = he(e)), v(n) && (/* @__PURE__ */ $t(n) && !d(n) && (n = s({}, n)), t.style = ue(n));
	}
	let o = g(e) ? 1 : Da(e) ? 128 : lr(e) ? 64 : v(e) ? 4 : h(e) ? 2 : 0;
	return Wa(e, t, n, r, i, o, a, !0);
}
function Ka(e) {
	return e ? /* @__PURE__ */ $t(e) ? s({}, e) : ta(e) ? s({}, e[go] || e) : e : null;
}
function qa(e, t, n = !1, r = !1) {
	let { props: i, ref: a, patchFlag: o, children: s, transition: c } = e, l = t ? $a(i || {}, t) : i, u = {
		__v_isVNode: !0,
		__v_skip: !0,
		type: e.type,
		props: l,
		key: l && Ha(l),
		ref: t && t.ref ? n && a ? d(a) ? a.concat(Ua(t)) : [a, Ua(t)] : Ua(t) : a,
		scopeId: e.scopeId,
		slotScopeIds: e.slotScopeIds,
		children: s,
		target: e.target,
		targetStart: e.targetStart,
		targetAnchor: e.targetAnchor,
		staticCount: e.staticCount,
		shapeFlag: e.shapeFlag,
		patchFlag: t && e.type !== G ? o === -1 ? 16 : o | 16 : o,
		dynamicProps: e.dynamicProps,
		dynamicChildren: e.dynamicChildren,
		appContext: e.appContext,
		dirs: e.dirs,
		transition: c,
		component: e.component,
		suspense: e.suspense,
		ssContent: e.ssContent && qa(e.ssContent),
		ssFallback: e.ssFallback && qa(e.ssFallback),
		placeholder: e.placeholder,
		el: e.el,
		anchor: e.anchor,
		ctx: e.ctx,
		ce: e.ce,
		cacheIndex: e.cacheIndex
	};
	return c && r && wr(u, c.clone(u)), u;
}
function Ja(e = " ", t = 0) {
	return J(Aa, null, e, t);
}
function Ya(e = "", t = !1) {
	return t ? (Na(), za(K, null, e)) : J(K, null, e);
}
function Xa(e) {
	return e == null || typeof e == "boolean" ? J(K) : d(e) ? J(G, null, e.slice()) : Ba(e) ? Za(e) : J(Aa, null, String(e));
}
function Za(e) {
	return e.el === null && e.patchFlag !== -1 || e.memo ? e : qa(e);
}
function Qa(e, t) {
	let n = 0, { shapeFlag: r } = e;
	if (t == null) t = null;
	else if (d(t)) n = 16;
	else if (typeof t == "object") {
		if (r & 65) {
			let n = t.default;
			n && (n._c && (n._d = !1), Qa(e, n()), n._c && (n._d = !0));
			return;
		}
		{
			n = 32;
			let r = t._;
			!r && !ta(t) ? t._ctx = V : r === 3 && V && (V.slots._ === 1 ? t._ = 1 : (t._ = 2, e.patchFlag |= 1024));
		}
	} else if (h(t)) {
		if (r & 65) {
			Qa(e, { default: t });
			return;
		}
		t = {
			default: t,
			_ctx: V
		}, n = 32;
	} else t = String(t), r & 64 ? (n = 16, t = [Ja(t)]) : n = 8;
	e.children = t, e.shapeFlag |= n;
}
function $a(...e) {
	let t = {};
	for (let n = 0; n < e.length; n++) {
		let r = e[n];
		for (let e in r) if (e === "class") t.class !== r.class && (t.class = he([t.class, r.class]));
		else if (e === "style") t.style = ue([t.style, r.style]);
		else if (a(e)) {
			let n = t[e], i = r[e];
			i && n !== i && !(d(n) && n.includes(i)) ? t[e] = n ? [].concat(n, i) : i : i == null && n == null && !o(e) && (t[e] = i);
		} else e !== "" && (t[e] = r[e]);
	}
	return t;
}
function eo(e, t, n, r = null) {
	Tn(e, t, 7, [n, r]);
}
var to = /* @__PURE__ */ Fi(), no = 0;
function ro() {
	return no;
}
function io(e, n, r) {
	let i = e.type, a = (n ? n.appContext : e.appContext) || to, o = {
		uid: no++,
		vnode: e,
		type: i,
		parent: n,
		appContext: a,
		root: null,
		next: null,
		subTree: null,
		effect: null,
		update: null,
		job: null,
		scope: new je(!0),
		render: null,
		proxy: null,
		exposed: null,
		exposeProxy: null,
		withProxy: null,
		provides: n ? n.provides : Object.create(a.provides),
		ids: n ? n.ids : [
			"",
			0,
			0
		],
		accessCache: null,
		renderCache: [],
		components: null,
		directives: null,
		propsOptions: sa(i, a),
		emitsOptions: Ui(i, a),
		emit: null,
		emitted: null,
		propsDefaults: t,
		inheritAttrs: i.inheritAttrs,
		ctx: t,
		data: t,
		props: t,
		attrs: t,
		slots: t,
		refs: t,
		setupState: t,
		setupContext: null,
		suspense: r,
		suspenseId: r ? r.pendingId : 0,
		asyncDep: null,
		asyncResolved: !1,
		isMounted: !1,
		isUnmounted: !1,
		isDeactivated: !1,
		bc: null,
		c: null,
		bm: null,
		m: null,
		bu: null,
		u: null,
		um: null,
		bum: null,
		da: null,
		a: null,
		rtg: null,
		rtc: null,
		ec: null,
		sp: null
	};
	return o.ctx = { _: o }, o.root = n ? n.root : o, o.emit = Vi.bind(null, o), e.ce && e.ce(o), o;
}
var Y = null, X = () => Y || V, ao, oo;
{
	let e = le(), t = (t, n) => {
		let r;
		return (r = e[t]) || (r = e[t] = []), r.push(n), (e) => {
			r.length > 1 ? r.forEach((t) => t(e)) : r[0](e);
		};
	};
	ao = t("__VUE_INSTANCE_SETTERS__", (e) => Y = e), oo = t("__VUE_SSR_SETTERS__", (e) => uo = e);
}
var so = (e) => {
	let t = Y;
	return ao(e), e.scope.on(), () => {
		e.scope.off(), ao(t);
	};
}, co = () => {
	Y && Y.scope.off(), ao(null);
};
function lo(e) {
	return e.vnode.shapeFlag & 4;
}
var uo = !1;
function fo(e, t = !1, n = !1) {
	t && oo(t);
	let { props: r, children: i } = e.vnode, a = lo(e);
	na(e, r, a, t), ha(e, i, n || t);
	let o = a ? po(e, t) : void 0;
	return t && oo(!1), o;
}
function po(e, t) {
	let n = e.type;
	e.accessCache = /* @__PURE__ */ Object.create(null), e.proxy = new Proxy(e.ctx, mi);
	let { setup: r } = n;
	if (r) {
		Ze();
		let n = e.setupContext = r.length > 1 ? vo(e) : null, i = so(e), a = wn(r, e, 0, [e.props, n]), o = y(a);
		if (Qe(), i(), (o || e.sp) && !Ir(e) && Or(e), o) {
			if (a.then(co, co), t) return a.then((n) => {
				oo(!0);
				try {
					mo(e, n, t);
				} finally {
					oo(!1);
				}
			}).catch((t) => {
				En(t, e, 0, void 0, !0), e.ssrRender = (e, t) => t("<!---->");
			});
			e.asyncDep = a;
		} else mo(e, a, t);
	} else ho(e, t);
}
function mo(e, t, n) {
	h(t) ? e.type.__ssrInlineRender ? e.ssrRender = t : e.render = t : v(t) && (e.setupState = cn(t)), ho(e, n);
}
function ho(e, t, n) {
	let i = e.type;
	e.render ||= i.render || r;
	{
		let t = so(e);
		Ze();
		try {
			Si(e);
		} finally {
			Qe(), t();
		}
	}
}
var go = /* @__PURE__ */ Symbol(), _o = { get(e, t) {
	return M(e, "get", ""), t === go ? e : e[t];
} };
function vo(e) {
	return {
		attrs: new Proxy(e.attrs, _o),
		slots: e.slots,
		emit: e.emit,
		expose: (t) => {
			e.exposed = t || {};
		}
	};
}
function yo(e) {
	return e.exposed ? e.exposeProxy ||= new Proxy(cn(en(e.exposed)), {
		get(t, n) {
			if (n in t) return t[n];
			if (n in fi) return fi[n](e);
		},
		has(e, t) {
			return t in e || t in fi;
		}
	}) : e.proxy;
}
function bo(e, t = !0) {
	return h(e) ? e.displayName || e.name : e.name || t && e.__name;
}
function xo(e) {
	return h(e) && "__vccOpts" in e;
}
var Z = (e, t) => /* @__PURE__ */ _n(e, t, uo);
function So(e, t, n) {
	try {
		Ia(-1);
		let r = arguments.length;
		return r === 2 ? v(t) && !d(t) ? Ba(t) ? J(e, null, [t]) : J(e, t) : J(e, null, t) : (r > 3 ? n = Array.prototype.slice.call(arguments, 2) : r === 3 && Ba(n) && (n = [n]), J(e, t, n));
	} finally {
		Ia(1);
	}
}
function Co(e, t, n, r) {
	let i = n[r];
	if (i && wo(i, e)) return i;
	let a = t();
	return a.memo = e.slice(), a.cacheIndex = r, n[r] = a;
}
function wo(e, t) {
	let n = e.memo;
	if (n.length != t.length) return !1;
	for (let e = 0; e < n.length; e++) if (O(n[e], t[e])) return !1;
	return Fa > 0 && q && q.push(e), !0;
}
var To = "3.5.46";
// packages/ui-vue2/dist/lib/vendor/_vueuse/shared/dist/index.js
function Eo(e, t) {
	return Ne() ? (Pe(e, t), !0) : !1;
}
function Do() {
	let e = /* @__PURE__ */ new Set(), t = (t) => {
		e.delete(t);
	};
	return {
		on: (n) => {
			e.add(n);
			let r = () => t(n);
			return Eo(r), { off: r };
		},
		off: t,
		trigger: (...t) => Promise.all(Array.from(e).map((e) => e(...t))),
		clear: () => {
			e.clear();
		}
	};
}
function Oo(e) {
	let t = !1, n, r = Me(!0);
	return ((...i) => (t ||= (n = r.run(() => e(...i)), !0), n));
}
var Q = typeof window < "u" && typeof document < "u";
typeof WorkerGlobalScope < "u" && globalThis instanceof WorkerGlobalScope;
var ko = (e) => e !== void 0, Ao = Object.prototype.toString, jo = (e) => Ao.call(e) === "[object Object]", Mo = () => {}, No = /* #__PURE__ */ Po();
function Po() {
	var e, t;
	return Q && !!((e = window) != null && (e = e.navigator) != null && e.userAgent) && (/iP(?:ad|hone|od)/.test(window.navigator.userAgent) || ((t = window) == null || (t = t.navigator) == null ? void 0 : t.maxTouchPoints) > 2 && /iPad|Macintosh/.test(window?.navigator.userAgent));
}
function Fo(...e) {
	if (e.length !== 1) return /* @__PURE__ */ mn(...e);
	let t = e[0];
	return typeof t == "function" ? /* @__PURE__ */ Jt(un(() => ({
		get: t,
		set: Mo
	}))) : /* @__PURE__ */ L(t);
}
function Io(e, t) {
	function n(...n) {
		return new Promise((r, i) => {
			Promise.resolve(e(() => t.apply(this, n), {
				fn: t,
				thisArg: this,
				args: n
			})).then(r).catch(i);
		});
	}
	return "cancel" in e && Object.assign(n, {
		cancel: e.cancel,
		flush: e.flush,
		isPending: e.isPending
	}), n;
}
var Lo = (e) => e();
function Ro(e, t = {}) {
	let n, r, i = Mo, a = Mo, o = /* @__PURE__ */ nn(!1), s = (e) => {
		clearTimeout(e), i(), i = Mo;
	}, c;
	return Object.assign((l) => {
		let u = z(e), d = z(t.maxWait);
		return n && s(n), u <= 0 || d !== void 0 && d <= 0 ? (r &&= (s(r), void 0), o.value = !1, Promise.resolve(l())) : (o.value = !0, new Promise((e, f) => {
			i = t.rejectOnCancel ? f : e, a = e, c = l, d && !r && (r = setTimeout(() => {
				n && s(n), r = void 0, o.value = !1, e(c());
			}, d)), n = setTimeout(() => {
				r && s(r), r = void 0, o.value = !1, e(l());
			}, u);
		}));
	}, {
		cancel: () => {
			n &&= (s(n), void 0), r &&= (s(r), void 0), o.value = !1, a = Mo;
		},
		flush: () => {
			if (o.value) {
				n &&= (clearTimeout(n), void 0), r &&= (clearTimeout(r), void 0), o.value = !1;
				let e = a;
				i = Mo, a = Mo, e(c());
			}
		},
		isPending: /* @__PURE__ */ Yt(o)
	});
}
function zo(e = Lo, t = {}) {
	let { initialState: n = "active" } = t, r = Fo(n === "active");
	function i() {
		r.value = !1;
	}
	function a() {
		r.value = !0;
	}
	return {
		isActive: /* @__PURE__ */ Yt(r),
		pause: i,
		resume: a,
		eventFilter: (...t) => {
			r.value && e(...t);
		}
	};
}
function Bo(e) {
	return Array.isArray(e) ? e : [e];
}
function Vo(e) {
	return e || X();
}
function Ho(e) {
	if (!Q) return e;
	let t = 0, n, r, i = () => {
		--t, r && t <= 0 && (r.stop(), n = void 0, r = void 0);
	};
	return ((...a) => (t += 1, r || (r = Me(!0), n = r.run(() => e(...a))), Eo(i), n));
}
function Uo(e) {
	return /* @__PURE__ */ Kt(/* @__PURE__ */ I(e) ? new Proxy({}, {
		get(t, n, r) {
			return R(Reflect.get(e.value, n, r));
		},
		set(t, n, r) {
			return /* @__PURE__ */ I(e.value[n]) && !/* @__PURE__ */ I(r) ? e.value[n].value = r : e.value[n] = r, !0;
		},
		deleteProperty(t, n) {
			return Reflect.deleteProperty(e.value, n);
		},
		has(t, n) {
			return Reflect.has(e.value, n);
		},
		ownKeys() {
			return Object.keys(e.value);
		},
		getOwnPropertyDescriptor() {
			return {
				enumerable: !0,
				configurable: !0
			};
		}
	}) : e);
}
function Wo(e) {
	return Uo(Z(e));
}
function Go(e, ...t) {
	let n = t.flat(), r = n[0];
	return Wo(() => Object.fromEntries(typeof r == "function" ? Object.entries(/* @__PURE__ */ dn(e)).filter(([e, t]) => !r(z(t), e)) : Object.entries(/* @__PURE__ */ dn(e)).filter((e) => !n.includes(e[0]))));
}
function Ko(e, t = 1e4) {
	return un((n, r) => {
		let i = z(e), a, o = () => setTimeout(() => {
			i = z(e), r();
		}, z(t));
		return Eo(() => {
			clearTimeout(a);
		}), {
			get() {
				return n(), i;
			},
			set(e) {
				i = e, r(), clearTimeout(a), a = o();
			}
		};
	});
}
function qo(e, t = 200, n = {}) {
	return Io(Ro(t, n), e);
}
function Jo(e, t, n = {}) {
	let { eventFilter: r = Lo, ...i } = n;
	return H(e, Io(r, t), i);
}
function Yo(e, t, n = {}) {
	let { eventFilter: r, initialState: i = "active", ...a } = n, { eventFilter: o, pause: s, resume: c, isActive: l } = zo(r, { initialState: i });
	return {
		stop: Jo(e, t, {
			...a,
			eventFilter: o
		}),
		pause: s,
		resume: c,
		isActive: l
	};
}
function Xo(e, t, ...[n]) {
	let { flush: r = "sync", deep: i = !1, immediate: a = !0, direction: o = "both", transform: s = {} } = n || {}, c = [], l = "ltr" in s && s.ltr || ((e) => e), u = "rtl" in s && s.rtl || ((e) => e);
	return (o === "both" || o === "ltr") && c.push(Yo(e, (e) => {
		c.forEach((e) => e.pause()), t.value = l(e), c.forEach((e) => e.resume());
	}, {
		flush: r,
		deep: i,
		immediate: a
	})), (o === "both" || o === "rtl") && c.push(Yo(t, (t) => {
		c.forEach((e) => e.pause()), e.value = u(t), c.forEach((e) => e.resume());
	}, {
		flush: r,
		deep: i,
		immediate: a
	})), () => {
		c.forEach((e) => e.stop());
	};
}
function Zo(e, t) {
	Vo(t) && Xr(e, t);
}
function Qo(e, t, n = {}) {
	let { immediate: r = !0, immediateCallback: i = !1 } = n, a = /* @__PURE__ */ nn(!1), o;
	function s() {
		o &&= (clearTimeout(o), void 0);
	}
	function c() {
		a.value = !1, s();
	}
	function l(...n) {
		i && e(), s(), a.value = !0, o = setTimeout(() => {
			a.value = !1, o = void 0, e(...n);
		}, z(t));
	}
	return r && (a.value = !0, Q && l()), Eo(c), {
		isPending: /* @__PURE__ */ Yt(a),
		start: l,
		stop: c
	};
}
function $o(e, t, n) {
	return H(e, t, {
		...n,
		immediate: !0
	});
}
function es(e, t, n) {
	return H(e, t, {
		...n,
		once: !0
	});
}
// packages/ui-vue2/dist/lib/vendor/_vueuse/core/dist/index.js
var ts = Q ? window : void 0;
Q && window.document, Q && window.navigator, Q && window.location;
function ns(e) {
	let t = z(e);
	return t?.$el ?? t;
}
function rs(...e) {
	let t = (e, t, n, r) => (e.addEventListener(t, n, r), () => e.removeEventListener(t, n, r)), n = Z(() => {
		let t = Bo(z(e[0])).filter((e) => e != null);
		return t.every((e) => typeof e != "string") ? t : void 0;
	});
	return $o(() => [
		n.value?.map((e) => ns(e)) ?? [ts].filter((e) => e != null),
		Bo(z(n.value ? e[1] : e[0])),
		Bo(R(n.value ? e[2] : e[1])),
		z(n.value ? e[3] : e[2])
	], ([e, n, r, i], a, o) => {
		if (!e?.length || !n?.length || !r?.length) return;
		let s = jo(i) ? { ...i } : i, c = e.flatMap((e) => n.flatMap((n) => r.map((r) => t(e, n, r, s))));
		o(() => {
			c.forEach((e) => e());
		});
	}, { flush: "post" });
}
function is() {
	let e = /* @__PURE__ */ nn(!1), t = X();
	return t && qr(() => {
		e.value = !0;
	}, t), e;
}
/* @__NO_SIDE_EFFECTS__ */
function as(e) {
	let t = is();
	return Z(() => (t.value, !!e()));
}
function os(e) {
	return typeof e == "function" ? e : typeof e == "string" ? (t) => t.key === e : Array.isArray(e) ? (t) => e.includes(t.key) : () => !0;
}
function ss(...e) {
	let t, n, r = {};
	e.length === 3 ? (t = e[0], n = e[1], r = e[2]) : e.length === 2 ? typeof e[1] == "object" ? (t = !0, n = e[0], r = e[1]) : (t = e[0], n = e[1]) : (t = !0, n = e[0]);
	let { target: i = ts, eventName: a = "keydown", passive: o = !1, dedupe: s = !1 } = r, c = os(t);
	return rs(i, a, (e) => {
		e.repeat && z(s) || c(e) && n(e);
	}, o);
}
function cs(e) {
	return JSON.parse(JSON.stringify(e));
}
function ls(e, t, n = {}) {
	let { window: r = ts, ...i } = n, a, o = /* @__PURE__ */ as(() => r && "ResizeObserver" in r), s = () => {
		a &&= (a.disconnect(), void 0);
	}, c = H(Z(() => {
		let t = z(e);
		return Array.isArray(t) ? t.map((e) => ns(e)) : [ns(t)];
	}), (e) => {
		if (s(), o.value && r) {
			a = new ResizeObserver(t);
			for (let t of e) t && a.observe(t, i);
		}
	}, {
		immediate: !0,
		flush: "post"
	}), l = () => {
		s(), c();
	};
	return Eo(l), {
		isSupported: o,
		stop: l
	};
}
function us(e, t, n, r = {}) {
	var i, a;
	let { clone: o = !1, passive: s = !1, eventName: c, deep: l = !1, defaultValue: u, shouldEmit: d } = r, f = X(), p = n || f?.emit || (f == null || (i = f.$emit) == null ? void 0 : i.bind(f)) || (f == null || (a = f.proxy) == null || (a = a.$emit) == null ? void 0 : a.bind(f?.proxy)), m = c;
	t ||= "modelValue", m ||= `update:${t.toString()}`;
	let h = (e) => o ? typeof o == "function" ? o(e) : cs(e) : e, g = () => ko(e[t]) ? h(e[t]) : u, _ = (e) => {
		d ? d(e) && p(m, e) : p(m, e);
	};
	if (s) {
		let n = /* @__PURE__ */ L(g()), r = !1;
		return H(() => e[t], (e) => {
			r || (r = !0, n.value = h(e), Pn(() => r = !1));
		}), H(n, (n) => {
			!r && (n !== e[t] || l) && _(n);
		}, { deep: l }), n;
	}
	return Z({
		get() {
			return g();
		},
		set(e) {
			_(e);
		}
	});
}
// packages/ui-vue2/dist/lib/vendor/reka-ui/dist/shared/resolveElement.js
function ds(e) {
	if (e && "$el" in e && ["#text", "#comment"].includes(e.$el?.nodeName)) {
		let t = e.$.subTree;
		for (; t.component;) t = t.component.subTree;
		let n = e.$el.nextElementSibling;
		return t.anchor && n && n.compareDocumentPosition(t.anchor) & 4 ? n : void 0;
	}
	return ns(e);
}
// packages/ui-vue2/dist/lib/vendor/reka-ui/dist/shared/useForwardExpose.js
function fs() {
	let e = X(), t = /* @__PURE__ */ L(), n = Z(() => r());
	Yr(() => {
		n.value !== r() && on(t);
	});
	function r() {
		return ds(t.value);
	}
	if (!Q) return {
		forwardRef: (e) => {
			t.value = e;
		},
		currentRef: t,
		currentElement: n
	};
	let i = Object.assign({}, e.exposed), a = {};
	for (let t in e.props) Object.defineProperty(a, t, {
		enumerable: !0,
		configurable: !0,
		get: () => e.props[t]
	});
	if (Object.keys(i).length > 0) for (let e in i) Object.defineProperty(a, e, {
		enumerable: !0,
		configurable: !0,
		get: () => i[e]
	});
	Object.defineProperty(a, "$el", {
		enumerable: !0,
		configurable: !0,
		get: () => {
			let n = t.value;
			return n ? n instanceof Element ? n : n.$el : e.vnode.el;
		}
	}), e.exposed = a;
	let o, s, c = [];
	function l(e) {
		let t = 0;
		for (let n in e) if (c[t++] !== n) return !1;
		return t === c.length;
	}
	function u(r) {
		if (!(r && r === o && r === t.value && r.$.exposed === s && r.$el && l(s))) {
			if (t.value = r && "$el" in r && !r.$el ? null : r, o = void 0, s = void 0, c = [], !r || !t.value) e.exposed = a, n.value;
			else if (!(r instanceof Element) && !Object.hasOwn(r, "$el")) {
				let n = r.$.exposed, i = a;
				for (let e in n) {
					c.push(e), i === a && (i = Object.defineProperties({}, Object.getOwnPropertyDescriptors(a)));
					let n = Object.getOwnPropertyDescriptor(a, e);
					Object.defineProperty(i, e, {
						enumerable: !0,
						configurable: !0,
						get: () => {
							let r = t.value, i = r instanceof Element ? void 0 : r?.$?.exposed;
							return i && e in i ? i[e] : n?.get?.();
						}
					});
				}
				e.exposed = i, o = r, s = n;
			}
		}
	}
	return {
		forwardRef: u,
		currentRef: t,
		currentElement: n
	};
}
// packages/ui-vue2/dist/lib/vendor/reka-ui/dist/shared/createContext.js
var ps = "2.12.0";
function ms(e, t) {
	return t ?? (typeof e == "string" ? `${e}Context` : e.join("/"));
}
function hs(e, t) {
	return [(n) => {
		let r = Zn(t, n);
		if (r || r === null) return r;
		throw Error(`Injection \`${t.toString()}\` not found. Component must be used within ${Array.isArray(e) ? `one of the following components: ${e.join(", ")}` : `\`${e}\``}`);
	}, (e) => (Xn(t, e), e)];
}
function gs(e, t, n) {
	return hs(t, Symbol.for(`reka-ui@${e}:${ms(t, n)}`));
}
function _s(e, t) {
	return gs(ps, e, t);
}
// packages/ui-vue2/dist/lib/vendor/reka-ui/dist/ConfigProvider/ConfigProvider.js
var [vs, ys] = /*#__PURE__*/ _s("ConfigProvider");
// packages/ui-vue2/dist/lib/vendor/reka-ui/dist/shared/renderSlotFragments.js
function bs(e) {
	return e ? e.flatMap((e) => e.type === G ? bs(e.children) : [e]) : [];
}
// packages/ui-vue2/dist/lib/vendor/reka-ui/dist/shared/disabledAttr.js
function xs(e) {
	return typeof e == "string" && !e.includes("-");
}
function Ss(e, t, n) {
	return !n && t !== "template" && xs(t) ? e || void 0 : e;
}
var Cs = [
	"button",
	"input",
	"select",
	"textarea",
	"fieldset",
	"option",
	"optgroup"
];
function ws(e, t) {
	let n = t.disabled;
	return n != null && n !== !1 && t["aria-disabled"] === void 0 && t.ariaDisabled === void 0 && xs(e) && e !== "template" && !Cs.includes(e) ? "true" : void 0;
}
// packages/ui-vue2/dist/lib/vendor/reka-ui/dist/Primitive/Slot.js
function Ts(e, t) {
	if (!t.default) return null;
	let n = bs(t.default()), r = n.findIndex((e) => e.type !== K);
	if (r === -1) return n;
	let i = n[r], a = i.props ? $a(e, i.props) : e;
	a !== e && delete a.ref;
	let o = qa({
		...i,
		props: {}
	}, a);
	o.props.disabled === !1 && xs(o.type) && (o.props.disabled = void 0);
	let s = ws(o.type, o.props);
	return s && (o.props["aria-disabled"] = s), n.length === 1 ? o : (n[r] = o, n);
}
var Es = /*#__PURE__*/ Er({
	name: "PrimitiveSlot",
	inheritAttrs: !1,
	setup() {
		let { attrs: e, slots: t } = X();
		return () => Ts(e, t);
	}
}), Ds = [
	"area",
	"img",
	"input"
];
function Os(e) {
	return !!e && typeof e == "object" && (!!e.template || Os(e.extends) || Array.isArray(e.mixins) && e.mixins.some(Os));
}
function ks(e) {
	if (!e || typeof e != "object") return !1;
	let t = e;
	return typeof t.render == "function" || typeof t.ssrRender == "function" || typeof t.setup == "function" ? !1 : (t.__v_isVNode || t.__isTeleport || t.__isSuspense || t.__isKeepAlive || Object.hasOwn(t, "__v_raw")) && !Object.values(t).some((e) => typeof e == "function") ? !0 : Os(t);
}
var As = /^[a-z][\w.-]*$/i, js = /^(?:script|iframe|frame|frameset|object|embed|applet|base|link|meta|noscript)$/i, Ms = /[_.]/;
function Ns(e) {
	return !As.test(e) || js.test(e) ? !1 : e.includes("-") || !Ms.test(e);
}
function Ps(e) {
	return typeof e == "string" ? !Ns(e) : ks(e);
}
var Fs = /*#__PURE__*/ Er({
	name: "Primitive",
	inheritAttrs: !1,
	props: {
		asChild: {
			type: Boolean,
			default: !1
		},
		as: {
			type: [String, Object],
			default: "div"
		}
	},
	setup(e) {
		let { attrs: t, slots: n } = X(), r = /* @__PURE__ */ P(e), i = r.asChild ? "template" : r.as;
		return typeof i == "string" && Ds.includes(i) ? () => So(i, t) : i === "template" ? () => Ts(t, n) : () => {
			let e = Ps(r.as) ? "div" : r.as, i = ws(e, t);
			return So(e, i ? {
				...t,
				"aria-disabled": i
			} : t, { default: n.default });
		};
	}
});
// packages/ui-vue2/dist/lib/vendor/reka-ui/dist/shared/useDirection.js
function Is(e) {
	let t = vs({ dir: /* @__PURE__ */ L("ltr") });
	return Z(() => e?.value || t.dir?.value || "ltr");
}
// packages/ui-vue2/dist/lib/vendor/reka-ui/dist/shared/bodyPointerEvents.js
var Ls = /* @__PURE__ */ new WeakMap();
function Rs(e, t) {
	let n = Ls.get(e);
	n || (n = {
		owners: /* @__PURE__ */ new Set(),
		original: e.body.style.pointerEvents
	}, Ls.set(e, n)), n.owners.add(t), e.body.style.pointerEvents = "none";
}
function zs(e, t) {
	let n = Ls.get(e);
	n?.owners.delete(t) && n.owners.size === 0 && (Ls.delete(e), e.body.style.pointerEvents = n.original);
}
// packages/ui-vue2/dist/lib/vendor/reka-ui/dist/DismissableLayer/context.js
var Bs = /*#__PURE__*/ Kt({
	layersRoot: /* @__PURE__ */ new Set(),
	layersWithOutsidePointerEventsDisabled: /* @__PURE__ */ new Set(),
	branches: /* @__PURE__ */ new Set()
});
// packages/ui-vue2/dist/lib/vendor/reka-ui/dist/shared/handleAndDispatchCustomEvent.js
function Vs(e, t, n) {
	let r = n.originalEvent.target, i = new CustomEvent(e, {
		bubbles: !1,
		cancelable: !0,
		detail: n
	});
	t && r.addEventListener(e, t, { once: !0 }), r.dispatchEvent(i);
}
// packages/ui-vue2/dist/lib/vendor/reka-ui/dist/DismissableLayer/utils.js
var Hs = "dismissableLayer.pointerDownOutside", Us = "dismissableLayer.focusOutside";
function Ws(e) {
	if (typeof e != "object" || !e) return !1;
	let t = e.ownerDocument?.defaultView;
	return typeof Element < "u" && e instanceof Element || !!t && e instanceof t.Element;
}
function Gs(e, t) {
	if (!Ws(t)) return !1;
	if (e.contains(t)) return !0;
	let n = t.closest("[data-dismissable-layer]"), r = e.dataset.dismissableLayer === "" ? e : e.querySelector("[data-dismissable-layer]");
	if (r?.hasAttribute("data-editable-root") && n?.hasAttribute("data-editable-root") && ![...Bs.layersRoot].some((n) => n.contains(t) && !n.contains(e))) return !1;
	let i = Array.from(e.ownerDocument.querySelectorAll("[data-dismissable-layer]"));
	return !!(n && (r === n || i.indexOf(r) < i.indexOf(n)));
}
function Ks(e, t, n = !0, r = () => !0) {
	let i = /* @__PURE__ */ L(!1), a = /* @__PURE__ */ L(() => {}), o = /* @__PURE__ */ new WeakMap(), s = !1, c = [], l = () => {};
	function u() {
		s = !1, l();
		let e = c;
		c = [], e.forEach((e) => e());
	}
	function d(e) {
		s ? c.push(e) : e();
	}
	return tr((d) => {
		if (!Q || !z(n)) return;
		let f = t?.value?.ownerDocument ?? globalThis.document, p = () => u(), m = (e) => {
			s && u(), o.set(e, r());
		}, h = async (n) => {
			let c = n.target;
			if (t?.value && c) {
				if (!(o.get(n) ?? r())) f.removeEventListener("click", a.value), i.value = !1;
				else if (Gs(t.value, c)) f.removeEventListener("click", a.value), i.value = !1;
				else {
					if (n.target && !i.value) {
						let t = { originalEvent: n };
						function r() {
							Vs(Hs, e, t);
						}
						if (n.pointerType === "touch") {
							f.removeEventListener("click", a.value), a.value = () => {
								r(), u();
							}, f.addEventListener("click", a.value, { once: !0 }), s = !0, l();
							let e, t = () => {
								window.clearTimeout(e), e = window.setTimeout(u);
							};
							f.addEventListener("click", t, !0), l = () => {
								window.clearTimeout(e), f.removeEventListener("click", t, !0), l = () => {};
							};
						} else r();
					} else f.removeEventListener("click", a.value);
					i.value = !1;
				}
			}
		}, g = window.setTimeout(() => {
			f.addEventListener("pointerdown", m, !0), f.addEventListener("pointerdown", h), f.addEventListener("pointercancel", p, !0);
		}, 0);
		d(() => {
			window.clearTimeout(g), f.removeEventListener("pointerdown", m, !0), f.removeEventListener("pointerdown", h), f.removeEventListener("pointercancel", p, !0), f.removeEventListener("click", a.value), s = !1, c = [], l();
		});
	}), {
		onPointerDownCapture: () => {
			z(n) && (i.value = !0);
		},
		runAfterTouchPress: d
	};
}
function qs(e, t, n = !0) {
	let r = /* @__PURE__ */ L(!1);
	return tr((i) => {
		if (!Q || !z(n)) return;
		let a = t?.value?.ownerDocument ?? globalThis.document, o = async (n) => {
			if (!t?.value) return;
			await Pn(), await Pn();
			let i = n.target;
			t.value && i && !Gs(t.value, i) && n.target && !r.value && Vs(Us, e, { originalEvent: n });
		};
		a.addEventListener("focusin", o), i(() => a.removeEventListener("focusin", o));
	}), {
		onFocusCapture: () => {
			z(n) && (r.value = !0);
		},
		onBlurCapture: () => {
			z(n) && (r.value = !1);
		}
	};
}
var Js, Ys = () => {};
function Xs(e) {
	Ys();
	let t = e.currentTarget;
	if (!Q || !t || e.button !== 0) return;
	let n = t.ownerDocument, r;
	function i() {
		a(), r = window.setTimeout(o);
	}
	function a() {
		n.removeEventListener("click", i, !0), n.removeEventListener("pointercancel", i, !0), n.removeEventListener("pointerdown", o, !0);
	}
	function o() {
		window.clearTimeout(r), a(), Js === t && (Js = void 0), Ys = () => {};
	}
	n.addEventListener("click", i, !0), n.addEventListener("pointercancel", i, !0), n.addEventListener("pointerdown", o, !0), Js = t, Ys = o;
}
function Zs(e) {
	return !!e && Js === e;
}
// packages/ui-vue2/dist/lib/vendor/reka-ui/dist/DismissableLayer/DismissableLayer.js
var Qs = /* @__PURE__ */ Er({
	__name: "DismissableLayer",
	props: {
		disableOutsidePointerEvents: {
			type: Boolean,
			required: !1,
			default: !1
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
		},
		present: {
			type: Boolean,
			required: !1,
			default: !0
		},
		exiting: {
			type: Boolean,
			required: !1,
			default: !1
		}
	},
	emits: [
		"escapeKeyDown",
		"pointerDownOutside",
		"focusOutside",
		"interactOutside",
		"dismiss"
	],
	setup(e, { emit: t }) {
		let n = e, r = t, i = Z(() => n.present && !n.exiting), { forwardRef: a, currentElement: o } = fs(), s = Z(() => o.value?.ownerDocument ?? globalThis.document), c = Z(() => Bs.layersRoot), l = Z(() => o.value ? Array.from(c.value).indexOf(o.value) : -1), u = Z(() => Bs.layersWithOutsidePointerEventsDisabled.size > 0), d = Z(() => {
			let e = Array.from(c.value), [t] = e.filter((e) => Bs.layersWithOutsidePointerEventsDisabled.has(e)).slice(-1), n = e.indexOf(t);
			return l.value >= n;
		}), f = Ks(async (e) => {
			let t = [...Bs.branches].some((t) => t?.contains(e.target));
			i.value && !t && (r("pointerDownOutside", e), r("interactOutside", e), await Pn(), e.defaultPrevented || r("dismiss"));
		}, o, () => i.value, () => d.value), p = qs((e) => f.runAfterTouchPress(() => {
			let t = [...Bs.branches].some((t) => t?.contains(e.target));
			i.value && !t && (r("focusOutside", e), r("interactOutside", e), e.defaultPrevented || r("dismiss"));
		}), o);
		return ss("Escape", (e) => {
			i.value && l.value === c.value.size - 1 && (r("escapeKeyDown", e), e.defaultPrevented || r("dismiss"));
		}, { target: () => s.value?.defaultView ?? globalThis.window }), H([
			o,
			() => n.disableOutsidePointerEvents,
			() => n.present
		], ([e, t, n], r, i) => {
			if (e && n && t) {
				let t = e.ownerDocument;
				Rs(t, e), Bs.layersWithOutsidePointerEventsDisabled.add(e), i(() => {
					Bs.layersWithOutsidePointerEventsDisabled.delete(e), zs(t, e);
				});
			}
		}, { immediate: !0 }), H([o, i], ([e, t], n, r) => {
			e && t && (c.value.add(e), r(() => {
				c.value.delete(e);
			}));
		}, { immediate: !0 }), tr((e) => {
			e(() => {
				o.value && (c.value.delete(o.value), Bs.layersWithOutsidePointerEventsDisabled.delete(o.value));
			});
		}), (t, n) => (Na(), za(R(Fs), {
			ref: R(a),
			"as-child": e.asChild,
			as: e.as,
			"data-dismissable-layer": "",
			style: ue({ pointerEvents: u.value ? d.value ? "auto" : "none" : void 0 }),
			onFocusCapture: R(p).onFocusCapture,
			onBlurCapture: R(p).onBlurCapture,
			onPointerdownCapture: R(f).onPointerDownCapture
		}, {
			default: qn(() => [ci(t.$slots, "default")]),
			_: 3
		}, 8, [
			"as-child",
			"as",
			"style",
			"onFocusCapture",
			"onBlurCapture",
			"onPointerdownCapture"
		]));
	}
}), $s = /*#__PURE__*/ _s("PopperRoot"), ec = /* @__PURE__ */ new Map();
function tc(e) {
	let t = ec.get(e);
	return t || (t = /*#__PURE__*/ _s(`PopperRoot (${e})`), ec.set(e, t)), t;
}
function nc(e) {
	return (e ? tc(e) : $s)[0]();
}
function rc(e, t) {
	$s[1](e), t && tc(t)[1](e);
}
// packages/ui-vue2/dist/lib/vendor/reka-ui/dist/Popper/PopperRoot.js
var ic = /* @__PURE__ */ Er({
	inheritAttrs: !1,
	__name: "PopperRoot",
	props: { scope: {
		type: String,
		required: !1
	} },
	setup(e) {
		let t = e, n = /* @__PURE__ */ L();
		return rc({
			anchor: n,
			onAnchorChange: (e) => n.value = e
		}, t.scope), (e, t) => ci(e.$slots, "default");
	}
});
// packages/ui-vue2/dist/lib/vendor/reka-ui/dist/shared/useSize.js
function ac(e) {
	let t = /* @__PURE__ */ L(), n = Z(() => t.value?.width ?? 0), r = Z(() => t.value?.height ?? 0), i;
	return qr(() => {
		let n = ns(e);
		n ? (t.value = {
			width: n.offsetWidth,
			height: n.offsetHeight
		}, i = new ResizeObserver((e) => {
			if (!Array.isArray(e) || !e.length) return;
			let r = e[0], i, a;
			if ("borderBoxSize" in r) {
				let e = r.borderBoxSize, t = Array.isArray(e) ? e[0] : e;
				i = t.inlineSize, a = t.blockSize;
			} else i = n.offsetWidth, a = n.offsetHeight;
			t.value = {
				width: i,
				height: a
			};
		}), i.observe(n, { box: "border-box" })) : t.value = void 0;
	}), Zr(() => {
		i?.disconnect(), i = void 0;
	}), {
		width: n,
		height: r
	};
}
// packages/ui-vue2/dist/lib/vendor/reka-ui/dist/Popper/PopperContentContext.js
var [oc, sc] = /*#__PURE__*/ _s("PopperContent");
// packages/ui-vue2/dist/lib/vendor/reka-ui/dist/Popper/utils.js
function cc(e) {
	return e !== null;
}
function lc(e) {
	return {
		name: "transformOrigin",
		options: e,
		fn(t) {
			let { placement: n, rects: r, middlewareData: i } = t, a = i.arrow?.centerOffset !== 0, o = a ? 0 : e.arrowWidth, s = a ? 0 : e.arrowHeight, [c, l] = uc(n), u = {
				start: e.dir === "rtl" ? "100%" : "0%",
				center: "50%",
				end: e.dir === "rtl" ? "0%" : "100%"
			}[l], d = {
				start: "0%",
				center: "50%",
				end: "100%"
			}[l], f = (i.arrow?.x ?? 0) + o / 2, p = (i.arrow?.y ?? 0) + s / 2, m = "", h = "";
			return c === "bottom" ? (m = a ? u : `${f}px`, h = `${-s}px`) : c === "top" ? (m = a ? u : `${f}px`, h = `${r.floating.height + s}px`) : c === "right" ? (m = `${-s}px`, h = a ? d : `${p}px`) : c === "left" && (m = `${r.floating.width + s}px`, h = a ? d : `${p}px`), { data: {
				x: m,
				y: h
			} };
		}
	};
}
function uc(e) {
	let [t, n = "center"] = e.split("-");
	return [t, n];
}
// packages/ui-vue2/dist/lib/vendor/_floating-ui/utils/dist/floating-ui.utils.js
var dc = [
	"top",
	"right",
	"bottom",
	"left"
], fc = Math.min, pc = Math.max, mc = Math.round, hc = Math.floor, gc = (e) => ({
	x: e,
	y: e
}), _c = {
	left: "right",
	right: "left",
	bottom: "top",
	top: "bottom"
};
function vc(e, t, n) {
	return pc(e, fc(t, n));
}
function yc(e, t) {
	return typeof e == "function" ? e(t) : e;
}
function bc(e) {
	return e.split("-")[0];
}
function xc(e) {
	return e.split("-")[1];
}
function Sc(e) {
	return e === "x" ? "y" : "x";
}
function Cc(e) {
	return e === "y" ? "height" : "width";
}
function wc(e) {
	let t = e[0];
	return t === "t" || t === "b" ? "y" : "x";
}
function Tc(e) {
	return Sc(wc(e));
}
function Ec(e, t, n) {
	n === void 0 && (n = !1);
	let r = xc(e), i = Tc(e), a = Cc(i), o = i === "x" ? r === (n ? "end" : "start") ? "right" : "left" : r === "start" ? "bottom" : "top";
	return t.reference[a] > t.floating[a] && (o = Fc(o)), [o, Fc(o)];
}
function Dc(e) {
	let t = Fc(e);
	return [
		Oc(e),
		t,
		Oc(t)
	];
}
function Oc(e) {
	return e.includes("start") ? e.replace("start", "end") : e.replace("end", "start");
}
var kc = ["left", "right"], Ac = ["right", "left"], jc = ["top", "bottom"], Mc = ["bottom", "top"];
function Nc(e, t, n) {
	switch (e) {
		case "top":
		case "bottom": return n ? t ? Ac : kc : t ? kc : Ac;
		case "left":
		case "right": return t ? jc : Mc;
		default: return [];
	}
}
function Pc(e, t, n, r) {
	let i = xc(e), a = Nc(bc(e), n === "start", r);
	return i && (a = a.map((e) => e + "-" + i), t && (a = a.concat(a.map(Oc)))), a;
}
function Fc(e) {
	let t = bc(e);
	return _c[t] + e.slice(t.length);
}
function Ic(e) {
	return {
		top: e.top ?? 0,
		right: e.right ?? 0,
		bottom: e.bottom ?? 0,
		left: e.left ?? 0
	};
}
function Lc(e) {
	return typeof e == "number" ? {
		top: e,
		right: e,
		bottom: e,
		left: e
	} : Ic(e);
}
function Rc(e) {
	let { x: t, y: n, width: r, height: i } = e;
	return {
		width: r,
		height: i,
		top: n,
		left: t,
		right: t + r,
		bottom: n + i,
		x: t,
		y: n
	};
}
// packages/ui-vue2/dist/lib/vendor/_floating-ui/core/dist/floating-ui.core.js
function zc(e, t, n) {
	let { reference: r, floating: i } = e, a = wc(t), o = Tc(t), s = Cc(o), c = bc(t), l = a === "y", u = r.x + r.width / 2 - i.width / 2, d = r.y + r.height / 2 - i.height / 2, f = r[s] / 2 - i[s] / 2, p;
	switch (c) {
		case "top":
			p = {
				x: u,
				y: r.y - i.height
			};
			break;
		case "bottom":
			p = {
				x: u,
				y: r.y + r.height
			};
			break;
		case "right":
			p = {
				x: r.x + r.width,
				y: d
			};
			break;
		case "left":
			p = {
				x: r.x - i.width,
				y: d
			};
			break;
		default: p = {
			x: r.x,
			y: r.y
		};
	}
	let m = xc(t);
	return m && (p[o] += f * (m === "end" ? 1 : -1) * (n && l ? -1 : 1)), p;
}
async function Bc(e, t) {
	t === void 0 && (t = {});
	let { x: n, y: r, platform: i, rects: a, elements: o, strategy: s } = e, { boundary: c = "clippingAncestors", rootBoundary: l = "viewport", elementContext: u = "floating", altBoundary: d = !1, padding: f = 0 } = yc(t, e), p = Lc(f), m = o[d ? u === "floating" ? "reference" : "floating" : u], h = Rc(await i.getClippingRect({
		element: await (i.isElement == null ? void 0 : i.isElement(m)) ?? !0 ? m : m.contextElement || await (i.getDocumentElement == null ? void 0 : i.getDocumentElement(o.floating)),
		boundary: c,
		rootBoundary: l,
		strategy: s
	})), g = u === "floating" ? {
		x: n,
		y: r,
		width: a.floating.width,
		height: a.floating.height
	} : a.reference, _ = await (i.getOffsetParent == null ? void 0 : i.getOffsetParent(o.floating)), v = await (i.isElement == null ? void 0 : i.isElement(_)) && await (i.getScale == null ? void 0 : i.getScale(_)) || {
		x: 1,
		y: 1
	}, y = Rc(i.convertOffsetParentRelativeRectToViewportRelativeRect ? await i.convertOffsetParentRelativeRectToViewportRelativeRect({
		elements: o,
		rect: g,
		offsetParent: _,
		strategy: s
	}) : g);
	return {
		top: (h.top - y.top + p.top) / v.y,
		bottom: (y.bottom - h.bottom + p.bottom) / v.y,
		left: (h.left - y.left + p.left) / v.x,
		right: (y.right - h.right + p.right) / v.x
	};
}
var Vc = 50, Hc = async (e, t, n) => {
	let { placement: r = "bottom", strategy: i = "absolute", middleware: a = [], platform: o } = n, s = o.detectOverflow ? o : {
		...o,
		detectOverflow: Bc
	}, c = await (o.isRTL == null ? void 0 : o.isRTL(t)), l = await o.getElementRects({
		reference: e,
		floating: t,
		strategy: i
	}), { x: u, y: d } = zc(l, r, c), f = r, p = 0, m = {};
	for (let n = 0; n < a.length; n++) {
		let h = a[n];
		if (!h) continue;
		let { name: g, fn: _ } = h, { x: v, y, data: b, reset: x } = await _({
			x: u,
			y: d,
			initialPlacement: r,
			placement: f,
			strategy: i,
			middlewareData: m,
			rects: l,
			platform: s,
			elements: {
				reference: e,
				floating: t
			}
		});
		u = v ?? u, d = y ?? d, m[g] = {
			...m[g],
			...b
		}, x && p < Vc && (p++, typeof x == "object" && (x.placement && (f = x.placement), x.rects && (l = x.rects === !0 ? await o.getElementRects({
			reference: e,
			floating: t,
			strategy: i
		}) : x.rects), {x: u, y: d} = zc(l, f, c)), n = -1);
	}
	return {
		x: u,
		y: d,
		placement: f,
		strategy: i,
		middlewareData: m
	};
}, Uc = (e) => ({
	name: "arrow",
	options: e,
	async fn(t) {
		let { x: n, y: r, placement: i, rects: a, platform: o, elements: s, middlewareData: c } = t, { element: l, padding: u = 0 } = yc(e, t) || {};
		if (l == null) return {};
		let d = Lc(u), f = {
			x: n,
			y: r
		}, p = Tc(i), m = Cc(p), h = await o.getDimensions(l), g = p === "y", _ = g ? "top" : "left", v = g ? "bottom" : "right", y = g ? "clientHeight" : "clientWidth", b = a.reference[m] + a.reference[p] - f[p] - a.floating[m], x = f[p] - a.reference[p], S = await (o.getOffsetParent == null ? void 0 : o.getOffsetParent(l)), C = S ? S[y] : 0;
		C && await (o.isElement == null ? void 0 : o.isElement(S)) || (C = s.floating[y] || a.floating[m]);
		let w = b / 2 - x / 2, T = C / 2 - h[m] / 2 - 1, ee = fc(d[_], T), te = fc(d[v], T), ne = C - h[m] - te, E = C / 2 - h[m] / 2 + w, re = vc(ee, E, ne), D = !c.arrow && xc(i) != null && E !== re && a.reference[m] / 2 - (E < ee ? ee : te) - h[m] / 2 < 0, ie = D ? E < ee ? E - ee : E - ne : 0;
		return {
			[p]: f[p] + ie,
			data: {
				[p]: re,
				centerOffset: E - re - ie,
				...D && { alignmentOffset: ie }
			},
			reset: D
		};
	}
}), Wc = function(e) {
	return e === void 0 && (e = {}), {
		name: "flip",
		options: e,
		async fn(t) {
			var n;
			let { placement: r, middlewareData: i, rects: a, initialPlacement: o, platform: s, elements: c } = t, { mainAxis: l = !0, crossAxis: u = !0, fallbackPlacements: d, fallbackStrategy: f = "bestFit", fallbackAxisSideDirection: p = "none", flipAlignment: m = !0, ...h } = yc(e, t);
			if ((n = i.arrow) != null && n.alignmentOffset) return {};
			let g = bc(r), _ = wc(o), v = bc(o) === o, y = await (s.isRTL == null ? void 0 : s.isRTL(c.floating)), b = d || (v || !m ? [Fc(o)] : Dc(o)), x = p !== "none";
			!d && x && b.push(...Pc(o, m, p, y));
			let S = [o, ...b], C = await s.detectOverflow(t, h), w = [], T = i.flip?.overflows || [];
			if (l && w.push(C[g]), u) {
				let e = Ec(r, a, y);
				w.push(C[e[0]], C[e[1]]);
			}
			if (T = [...T, {
				placement: r,
				overflows: w
			}], !w.every((e) => e <= 0)) {
				let e = (i.flip?.index || 0) + 1, t = S[e];
				if (t && (u !== "alignment" || _ === wc(t) || T.every((e) => wc(e.placement) !== _ || e.overflows[0] > 0))) return {
					data: {
						index: e,
						overflows: T
					},
					reset: { placement: t }
				};
				let n = T.filter((e) => e.overflows[0] <= 0).sort((e, t) => e.overflows[1] - t.overflows[1])[0]?.placement;
				if (!n) switch (f) {
					case "bestFit": {
						let e = T.filter((e) => {
							if (x) {
								let t = wc(e.placement);
								return t === _ || t === "y";
							}
							return !0;
						}).map((e) => [e.placement, e.overflows.filter((e) => e > 0).reduce((e, t) => e + t, 0)]).sort((e, t) => e[1] - t[1])[0]?.[0];
						e && (n = e);
						break;
					}
					case "initialPlacement": n = o;
				}
				if (r !== n) return { reset: { placement: n } };
			}
			return {};
		}
	};
};
function Gc(e, t) {
	return {
		top: e.top - t.height,
		right: e.right - t.width,
		bottom: e.bottom - t.height,
		left: e.left - t.width
	};
}
function Kc(e) {
	return dc.some((t) => e[t] >= 0);
}
var qc = function(e) {
	return e === void 0 && (e = {}), {
		name: "hide",
		options: e,
		async fn(t) {
			let { rects: n, platform: r } = t, { strategy: i = "referenceHidden", ...a } = yc(e, t);
			switch (i) {
				case "referenceHidden": {
					let e = Gc(await r.detectOverflow(t, {
						...a,
						elementContext: "reference"
					}), n.reference);
					return { data: {
						referenceHiddenOffsets: e,
						referenceHidden: Kc(e)
					} };
				}
				case "escaped": {
					let e = Gc(await r.detectOverflow(t, {
						...a,
						altBoundary: !0
					}), n.floating);
					return { data: {
						escapedOffsets: e,
						escaped: Kc(e)
					} };
				}
				default: return {};
			}
		}
	};
}, Jc = /*#__PURE__*/ new Set(["left", "top"]);
async function Yc(e, t) {
	let { placement: n, platform: r, elements: i } = e, a = await (r.isRTL == null ? void 0 : r.isRTL(i.floating)), o = bc(n), s = xc(n), c = wc(n) === "y", l = Jc.has(o) ? -1 : 1, u = a && c ? -1 : 1, d = yc(t, e), { mainAxis: f, crossAxis: p, alignmentAxis: m } = typeof d == "number" ? {
		mainAxis: d,
		crossAxis: 0,
		alignmentAxis: null
	} : {
		mainAxis: d.mainAxis || 0,
		crossAxis: d.crossAxis || 0,
		alignmentAxis: d.alignmentAxis
	};
	return s && typeof m == "number" && (p = s === "end" ? m * -1 : m), c ? {
		x: p * u,
		y: f * l
	} : {
		x: f * l,
		y: p * u
	};
}
var Xc = function(e) {
	return e === void 0 && (e = 0), {
		name: "offset",
		options: e,
		async fn(t) {
			var n;
			let { x: r, y: i, placement: a, middlewareData: o } = t, s = await Yc(t, e);
			return a === o.offset?.placement && (n = o.arrow) != null && n.alignmentOffset ? {} : {
				x: r + s.x,
				y: i + s.y,
				data: {
					...s,
					placement: a
				}
			};
		}
	};
}, Zc = function(e) {
	return e === void 0 && (e = {}), {
		name: "shift",
		options: e,
		async fn(t) {
			let { x: n, y: r, placement: i, platform: a } = t, { mainAxis: o = !0, crossAxis: s = !1, limiter: c = { fn: (e) => {
				let { x: t, y: n } = e;
				return {
					x: t,
					y: n
				};
			} }, ...l } = yc(e, t), u = {
				x: n,
				y: r
			}, d = await a.detectOverflow(t, l), f = wc(i), p = Sc(f), m = u[p], h = u[f], g = (e, t) => vc(t + d[e === "y" ? "top" : "left"], t, t - d[e === "y" ? "bottom" : "right"]);
			o && (m = g(p, m)), s && (h = g(f, h));
			let _ = c.fn({
				...t,
				[p]: m,
				[f]: h
			});
			return {
				..._,
				data: {
					x: _.x - n,
					y: _.y - r,
					enabled: {
						[p]: o,
						[f]: s
					}
				}
			};
		}
	};
}, Qc = function(e) {
	return e === void 0 && (e = {}), {
		options: e,
		fn(t) {
			let { x: n, y: r, placement: i, rects: a, middlewareData: o } = t, { offset: s = 0, mainAxis: c = !0, crossAxis: l = !0 } = yc(e, t), u = {
				x: n,
				y: r
			}, d = wc(i), f = Sc(d), p = u[f], m = u[d], h = yc(s, t), g = typeof h == "number" ? {
				mainAxis: h,
				crossAxis: 0
			} : {
				mainAxis: h.mainAxis ?? 0,
				crossAxis: h.crossAxis ?? 0
			};
			if (c) {
				let e = f === "y" ? "height" : "width", t = a.reference[f] - a.floating[e] + g.mainAxis, n = a.reference[f] + a.reference[e] - g.mainAxis;
				p < t ? p = t : p > n && (p = n);
			}
			if (l) {
				let e = f === "y" ? "width" : "height", t = Jc.has(bc(i)), n = a.reference[d] - a.floating[e] + (t && o.offset?.[d] || 0) + (t ? 0 : g.crossAxis), r = a.reference[d] + a.reference[e] + (t ? 0 : o.offset?.[d] || 0) - (t ? g.crossAxis : 0);
				m < n ? m = n : m > r && (m = r);
			}
			return {
				[f]: p,
				[d]: m
			};
		}
	};
}, $c = function(e) {
	return e === void 0 && (e = {}), {
		name: "size",
		options: e,
		async fn(t) {
			let { placement: n, rects: r, platform: i, elements: a } = t, { apply: o = () => {}, ...s } = yc(e, t), c = await i.detectOverflow(t, s), l = bc(n), u = xc(n), d = wc(n) === "y", { width: f, height: p } = r.floating, m, h;
			l === "top" || l === "bottom" ? (m = l, h = u === (await (i.isRTL == null ? void 0 : i.isRTL(a.floating)) ? "start" : "end") ? "left" : "right") : (h = l, m = u === "end" ? "top" : "bottom");
			let g = p - c.top - c.bottom, _ = f - c.left - c.right, v = fc(p - c[m], g), y = fc(f - c[h], _), b = t.middlewareData.shift, x = !b, S = v, C = y;
			b != null && b.enabled.x && (C = _), b != null && b.enabled.y && (S = g), x && !u && (d ? C = f - 2 * pc(c.left, c.right) : S = p - 2 * pc(c.top, c.bottom)), await o({
				...t,
				availableWidth: C,
				availableHeight: S
			});
			let w = await i.getDimensions(a.floating);
			return f !== w.width || p !== w.height ? { reset: { rects: !0 } } : {};
		}
	};
};
// packages/ui-vue2/dist/lib/vendor/_floating-ui/utils/dist/floating-ui.utils.dom.js
function el() {
	return typeof window < "u";
}
function tl(e) {
	return rl(e) ? (e.nodeName || "").toLowerCase() : "#document";
}
function $(e) {
	var t;
	return (e == null || (t = e.ownerDocument) == null ? void 0 : t.defaultView) || window;
}
function nl(e) {
	return ((rl(e) ? e.ownerDocument : e.document) || window.document)?.documentElement;
}
function rl(e) {
	return el() ? e instanceof Node || e instanceof $(e).Node : !1;
}
function il(e) {
	return el() ? e instanceof Element || e instanceof $(e).Element : !1;
}
function al(e) {
	return el() ? e instanceof HTMLElement || e instanceof $(e).HTMLElement : !1;
}
function ol(e) {
	return !el() || typeof ShadowRoot > "u" ? !1 : e instanceof ShadowRoot || e instanceof $(e).ShadowRoot;
}
function sl(e) {
	let { overflow: t, overflowX: n, overflowY: r, display: i } = vl(e);
	return /auto|scroll|overlay|hidden|clip/.test(t + r + n) && i !== "inline" && i !== "contents";
}
function cl(e) {
	return /^(table|td|th)$/.test(tl(e));
}
function ll(e) {
	try {
		if (e.matches(":popover-open")) return !0;
	} catch {}
	try {
		return e.matches(":modal");
	} catch {
		return !1;
	}
}
var ul = /transform|translate|scale|rotate|perspective|filter/, dl = /paint|layout|strict|content/, fl = (e) => !!e && e !== "none", pl;
function ml(e) {
	let t = il(e) ? vl(e) : e;
	return fl(t.transform) || fl(t.translate) || fl(t.scale) || fl(t.rotate) || fl(t.perspective) || !gl() && (fl(t.backdropFilter) || fl(t.filter)) || ul.test(t.willChange || "") || dl.test(t.contain || "");
}
function hl(e) {
	let t = bl(e);
	for (; al(t) && !_l(t);) {
		if (ml(t)) return t;
		if (ll(t)) return null;
		t = bl(t);
	}
	return null;
}
function gl() {
	return pl ??= typeof CSS < "u" && CSS.supports && CSS.supports("-webkit-backdrop-filter", "none"), pl;
}
function _l(e) {
	return /^(html|body|#document)$/.test(tl(e));
}
function vl(e) {
	return $(e).getComputedStyle(e);
}
function yl(e) {
	return il(e) ? {
		scrollLeft: e.scrollLeft,
		scrollTop: e.scrollTop
	} : {
		scrollLeft: e.scrollX,
		scrollTop: e.scrollY
	};
}
function bl(e) {
	if (tl(e) === "html") return e;
	let t = e.assignedSlot || e.parentNode || ol(e) && e.host || nl(e);
	return ol(t) ? t.host : t;
}
function xl(e) {
	let t = bl(e);
	return _l(t) ? (e.ownerDocument || e).body : al(t) && sl(t) ? t : xl(t);
}
function Sl(e, t, n) {
	t === void 0 && (t = []), n === void 0 && (n = !0);
	let r = xl(e), i = r === e.ownerDocument?.body, a = $(r);
	if (i) {
		let e = Cl(a);
		return t.concat(a, a.visualViewport || [], sl(r) ? r : [], e && n ? Sl(e) : []);
	}
	return t.concat(r, Sl(r, [], n));
}
function Cl(e) {
	return e.parent && Object.getPrototypeOf(e.parent) ? e.frameElement : null;
}
// packages/ui-vue2/dist/lib/vendor/_floating-ui/dom/dist/floating-ui.dom.js
function wl(e) {
	let t = vl(e), n = parseFloat(t.width) || 0, r = parseFloat(t.height) || 0, i = al(e), a = i ? e.offsetWidth : n, o = i ? e.offsetHeight : r, s = mc(n) !== a || mc(r) !== o;
	return s && (n = a, r = o), {
		width: n,
		height: r,
		$: s
	};
}
function Tl(e) {
	return il(e) ? e : e.contextElement;
}
function El(e) {
	let t = Tl(e);
	if (!al(t)) return gc(1);
	let n = t.getBoundingClientRect(), { width: r, height: i, $: a } = wl(t), o = (a ? mc(n.width) : n.width) / r, s = (a ? mc(n.height) : n.height) / i;
	return o && Number.isFinite(o) || (o = 1), s && Number.isFinite(s) || (s = 1), {
		x: o,
		y: s
	};
}
var Dl = /*#__PURE__*/ gc(0);
function Ol(e) {
	let t = $(e);
	return !gl() || !t.visualViewport ? Dl : {
		x: t.visualViewport.offsetLeft,
		y: t.visualViewport.offsetTop
	};
}
function kl(e, t, n) {
	return t === void 0 && (t = !1), !!n && t && n === $(e);
}
function Al(e, t, n, r) {
	t === void 0 && (t = !1), n === void 0 && (n = !1);
	let i = e.getBoundingClientRect(), a = Tl(e), o = gc(1);
	t && (r ? il(r) && (o = El(r)) : o = El(e));
	let s = kl(a, n, r) ? Ol(a) : gc(0), c = (i.left + s.x) / o.x, l = (i.top + s.y) / o.y, u = i.width / o.x, d = i.height / o.y;
	if (a && r) {
		let e = $(a), t = il(r) ? $(r) : r, n = e, i = Cl(n);
		for (; i && t !== n;) {
			let e = El(i), t = i.getBoundingClientRect(), r = vl(i), a = t.left + (i.clientLeft + parseFloat(r.paddingLeft)) * e.x, o = t.top + (i.clientTop + parseFloat(r.paddingTop)) * e.y;
			c *= e.x, l *= e.y, u *= e.x, d *= e.y, c += a, l += o, n = $(i), i = Cl(n);
		}
	}
	return Rc({
		width: u,
		height: d,
		x: c,
		y: l
	});
}
function jl(e, t) {
	let n = yl(e).scrollLeft;
	return t ? t.left + n : Al(nl(e)).left + n;
}
function Ml(e, t) {
	let n = e.getBoundingClientRect();
	return {
		x: n.left + t.scrollLeft - jl(e, n),
		y: n.top + t.scrollTop
	};
}
function Nl(e) {
	let { elements: t, rect: n, offsetParent: r, strategy: i } = e, a = i === "fixed", o = nl(r), s = t ? ll(t.floating) : !1;
	if (r === o || s && a) return n;
	let c = {
		scrollLeft: 0,
		scrollTop: 0
	}, l = gc(1), u = gc(0), d = al(r);
	if ((d || !a) && ((tl(r) !== "body" || sl(o)) && (c = yl(r)), d)) {
		let e = Al(r);
		l = El(r), u.x = e.x + r.clientLeft, u.y = e.y + r.clientTop;
	}
	let f = o && !d && !a ? Ml(o, c) : gc(0);
	return {
		width: n.width * l.x,
		height: n.height * l.y,
		x: n.x * l.x - c.scrollLeft * l.x + u.x + f.x,
		y: n.y * l.y - c.scrollTop * l.y + u.y + f.y
	};
}
function Pl(e) {
	return e.getClientRects ? Array.from(e.getClientRects()) : [];
}
function Fl(e) {
	let t = yl(e), n = e.ownerDocument.body, r = pc(e.scrollWidth, e.clientWidth, n.scrollWidth, n.clientWidth), i = pc(e.scrollHeight, e.clientHeight, n.scrollHeight, n.clientHeight), a = -t.scrollLeft + jl(e), o = -t.scrollTop;
	return vl(n).direction === "rtl" && (a += pc(e.clientWidth, n.clientWidth) - r), {
		width: r,
		height: i,
		x: a,
		y: o
	};
}
var Il = 25;
function Ll(e, t, n) {
	n === void 0 && (n = "viewport");
	let r = n === "layoutViewport", i = $(e), a = nl(e), o = i.visualViewport, s = a.clientWidth, c = a.clientHeight, l = 0, u = 0;
	if (o) {
		let e = !gl() || t === "fixed";
		r ? e || (l = -o.offsetLeft, u = -o.offsetTop) : (s = o.width, c = o.height, e && (l = o.offsetLeft, u = o.offsetTop));
	}
	if (jl(a) <= 0) {
		let e = a.ownerDocument, t = e.body, n = getComputedStyle(t), r = e.compatMode === "CSS1Compat" && parseFloat(n.marginLeft) + parseFloat(n.marginRight) || 0, i = Math.abs(a.clientWidth - t.clientWidth - r), o = getComputedStyle(a).scrollbarGutter === "stable both-edges" ? i / 2 : i;
		o <= Il && (s -= o);
	}
	return {
		width: s,
		height: c,
		x: l,
		y: u
	};
}
function Rl(e, t) {
	let n = Al(e, !0, t === "fixed"), r = n.top + e.clientTop, i = n.left + e.clientLeft, a = El(e);
	return {
		width: e.clientWidth * a.x,
		height: e.clientHeight * a.y,
		x: i * a.x,
		y: r * a.y
	};
}
function zl(e, t, n) {
	let r;
	if (t === "viewport" || t === "layoutViewport") r = Ll(e, n, t);
	else if (t === "document") r = Fl(nl(e));
	else if (il(t)) r = Rl(t, n);
	else {
		let n = Ol(e);
		r = {
			x: t.x - n.x,
			y: t.y - n.y,
			width: t.width,
			height: t.height
		};
	}
	return Rc(r);
}
function Bl(e, t) {
	let n = t.get(e);
	if (n) return n;
	let r = Sl(e, [], !1).filter((e) => il(e) && tl(e) !== "body"), i = null, a = vl(e).position === "fixed", o = a ? bl(e) : e;
	for (; il(o) && !_l(o);) {
		let e = vl(o), t = ml(o), n = i ? i.position : a ? "fixed" : "";
		!t && (n === "fixed" || n === "absolute" && e.position === "static") ? r = r.filter((e) => e !== o) : i = e, o = bl(o);
	}
	return t.set(e, r), r;
}
function Vl(e) {
	let { element: t, boundary: n, rootBoundary: r, strategy: i } = e, a = [...n === "clippingAncestors" ? ll(t) ? [] : Bl(t, this._c) : [].concat(n), r], o = zl(t, a[0], i), s = o.top, c = o.right, l = o.bottom, u = o.left;
	for (let e = 1; e < a.length; e++) {
		let n = zl(t, a[e], i);
		s = pc(n.top, s), c = fc(n.right, c), l = fc(n.bottom, l), u = pc(n.left, u);
	}
	return {
		width: c - u,
		height: l - s,
		x: u,
		y: s
	};
}
function Hl(e) {
	let { width: t, height: n } = wl(e);
	return {
		width: t,
		height: n
	};
}
function Ul(e, t, n) {
	let r = al(t), i = nl(t), a = n === "fixed", o = Al(e, !0, a, t), s = {
		scrollLeft: 0,
		scrollTop: 0
	}, c = gc(0);
	if ((r || !a) && ((tl(t) !== "body" || sl(i)) && (s = yl(t)), r)) {
		let e = Al(t, !0, a, t);
		c.x = e.x + t.clientLeft, c.y = e.y + t.clientTop;
	}
	!r && i && (c.x = jl(i));
	let l = i && !r && !a ? Ml(i, s) : gc(0);
	return {
		x: o.left + s.scrollLeft - c.x - l.x,
		y: o.top + s.scrollTop - c.y - l.y,
		width: o.width,
		height: o.height
	};
}
function Wl(e) {
	return vl(e).position === "static";
}
function Gl(e, t) {
	if (!al(e) || vl(e).position === "fixed") return null;
	if (t) return t(e);
	let n = e.offsetParent;
	return nl(e) === n && (n = n.ownerDocument.body), n;
}
function Kl(e, t) {
	let n = $(e);
	if (ll(e)) return n;
	if (!al(e)) {
		let t = bl(e);
		for (; t && !_l(t);) {
			if (il(t) && !Wl(t)) return t;
			t = bl(t);
		}
		return n;
	}
	let r = Gl(e, t);
	for (; r && cl(r) && Wl(r);) r = Gl(r, t);
	return r && _l(r) && Wl(r) && !ml(r) ? n : r || hl(e) || n;
}
var ql = async function(e) {
	let t = this.getOffsetParent || Kl, n = await (0, this.getDimensions)(e.floating);
	return {
		reference: Ul(e.reference, await t(e.floating), e.strategy),
		floating: {
			x: 0,
			y: 0,
			width: n.width,
			height: n.height
		}
	};
};
function Jl(e) {
	return vl(e).direction === "rtl";
}
var Yl = {
	convertOffsetParentRelativeRectToViewportRelativeRect: Nl,
	getDocumentElement: nl,
	getClippingRect: Vl,
	getOffsetParent: Kl,
	getElementRects: ql,
	getClientRects: Pl,
	getDimensions: Hl,
	getScale: El,
	isElement: il,
	isRTL: Jl
};
function Xl(e, t) {
	return e.x === t.x && e.y === t.y && e.width === t.width && e.height === t.height;
}
function Zl(e, t, n) {
	let r = null, i, a = nl(e);
	function o() {
		var e;
		clearTimeout(i), (e = r) == null || e.disconnect(), r = null;
	}
	function s(n, c) {
		n === void 0 && (n = !1), c === void 0 && (c = 1), o();
		let l = e.getBoundingClientRect(), { left: u, top: d, width: f, height: p } = l;
		if (n || t(), !f || !p) return;
		let m = hc(d), h = hc(a.clientWidth - (u + f)), g = hc(a.clientHeight - (d + p)), _ = hc(u), v = {
			rootMargin: -m + "px " + -h + "px " + -g + "px " + -_ + "px",
			threshold: pc(0, fc(1, c)) || 1
		}, y = !0;
		function b(t) {
			let n = t[0].intersectionRatio;
			if (!Xl(l, e.getBoundingClientRect())) return s();
			if (n !== c) {
				if (!y) return s();
				n ? s(!1, n) : i = setTimeout(() => {
					s(!1, 1e-7);
				}, 1e3);
			}
			y = !1;
		}
		try {
			r = new IntersectionObserver(b, {
				...v,
				root: a.ownerDocument
			});
		} catch {
			r = new IntersectionObserver(b, v);
		}
		r.observe(e);
	}
	let c = $(e), l = () => s(n);
	return c.addEventListener("resize", l), s(!0), () => {
		c.removeEventListener("resize", l), o();
	};
}
function Ql(e, t, n, r) {
	r === void 0 && (r = {});
	let { ancestorScroll: i = !0, ancestorResize: a = !0, elementResize: o = typeof ResizeObserver == "function", layoutShift: s = typeof IntersectionObserver == "function", animationFrame: c = !1 } = r, l = Tl(e), u = i || a ? [...l ? Sl(l) : [], ...t ? Sl(t) : []] : [];
	u.forEach((e) => {
		i && e.addEventListener("scroll", n), a && e.addEventListener("resize", n);
	});
	let d = l && s ? Zl(l, n, a) : null, f = -1, p = null;
	o && (p = new ResizeObserver((e) => {
		let [r] = e;
		r && r.target === l && p && t && (p.unobserve(t), cancelAnimationFrame(f), f = requestAnimationFrame(() => {
			var e;
			(e = p) == null || e.observe(t);
		})), n();
	}), l && !c && p.observe(l), t && p.observe(t));
	let m, h = c ? Al(e) : null;
	c && g();
	function g() {
		let t = Al(e);
		h && !Xl(h, t) && n(), h = t, m = requestAnimationFrame(g);
	}
	return n(), () => {
		var e;
		u.forEach((e) => {
			i && e.removeEventListener("scroll", n), a && e.removeEventListener("resize", n);
		}), d?.(), (e = p) == null || e.disconnect(), p = null, c && cancelAnimationFrame(m);
	};
}
var $l = Xc, eu = Zc, tu = Wc, nu = $c, ru = qc, iu = Uc, au = Qc, ou = (e, t, n) => {
	let r = /* @__PURE__ */ new Map(), i = n ?? {}, a = {
		...Yl,
		...i.platform,
		_c: r
	};
	return Hc(e, t, {
		...i,
		platform: a
	});
};
// packages/ui-vue2/dist/lib/vendor/_floating-ui/vue/dist/floating-ui.vue.js
function su(e) {
	return typeof e == "object" && !!e && "$el" in e;
}
function cu(e) {
	if (su(e)) {
		let t = e.$el;
		return rl(t) && tl(t) === "#comment" ? null : t;
	}
	return e;
}
function lu(e) {
	return {
		name: "arrow",
		options: e,
		fn(t) {
			let n = cu(z(e.element));
			return n == null ? {} : iu({
				element: n,
				padding: e.padding
			}).fn(t);
		}
	};
}
function uu(e) {
	return typeof window > "u" ? 1 : (e.ownerDocument.defaultView || window).devicePixelRatio || 1;
}
function du(e, t) {
	let n = uu(e);
	return Math.round(t * n) / n;
}
function fu(e, t, n) {
	n === void 0 && (n = {});
	let r = n.whileElementsMounted, i = Z(() => z(n.open) ?? !0), a = Z(() => z(n.middleware)), o = Z(() => z(n.placement) ?? "bottom"), s = Z(() => z(n.strategy) ?? "absolute"), c = Z(() => z(n.transform) ?? !0), l = Z(() => cu(e.value)), u = Z(() => cu(t.value)), d = /* @__PURE__ */ L(0), f = /* @__PURE__ */ L(0), p = /* @__PURE__ */ L(s.value), m = /* @__PURE__ */ L(o.value), h = /* @__PURE__ */ nn({}), g = /* @__PURE__ */ L(!1), _ = Z(() => {
		let e = {
			position: p.value,
			left: "0",
			top: "0"
		};
		if (!u.value) return e;
		let t = du(u.value, d.value), n = du(u.value, f.value);
		return c.value ? {
			...e,
			transform: "translate(" + t + "px, " + n + "px)",
			...uu(u.value) >= 1.5 && { willChange: "transform" }
		} : {
			position: p.value,
			left: t + "px",
			top: n + "px"
		};
	}), v;
	function y() {
		if (l.value == null || u.value == null) return;
		let e = i.value;
		ou(l.value, u.value, {
			middleware: a.value,
			placement: o.value,
			strategy: s.value
		}).then((t) => {
			d.value = t.x, f.value = t.y, p.value = t.strategy, m.value = t.placement, h.value = t.middlewareData, g.value = e !== !1;
		});
	}
	function b() {
		typeof v == "function" && (v(), v = void 0);
	}
	function x() {
		b(), r === void 0 ? y() : l.value != null && u.value != null && (v = r(l.value, u.value, y));
	}
	function S() {
		i.value || (g.value = !1);
	}
	return H([
		a,
		o,
		s,
		i
	], y, { flush: "sync" }), H([l, u], x, { flush: "sync" }), H(i, S, { flush: "sync" }), Ne() && Pe(b), {
		x: /* @__PURE__ */ Yt(d),
		y: /* @__PURE__ */ Yt(f),
		strategy: /* @__PURE__ */ Yt(p),
		placement: /* @__PURE__ */ Yt(m),
		middlewareData: /* @__PURE__ */ Yt(h),
		isPositioned: /* @__PURE__ */ Yt(g),
		floatingStyles: _,
		update: y
	};
}
// packages/ui-vue2/dist/lib/vendor/reka-ui/dist/Popper/PopperContent.js
var pu = ["dir"], mu = {
	side: "bottom",
	sideOffset: 0,
	sideFlip: !0,
	fallbackAxisSideDirection: "none",
	align: "center",
	alignOffset: 0,
	alignFlip: !0,
	arrowPadding: 0,
	hideShiftedArrow: !0,
	avoidCollisions: !0,
	collisionBoundary: () => [],
	collisionPadding: 0,
	sticky: "partial",
	hideWhenDetached: !1,
	positionStrategy: "fixed",
	updatePositionStrategy: "optimized",
	prioritizePosition: !1
}, hu = /* @__PURE__ */ Er({
	inheritAttrs: !1,
	__name: "PopperContent",
	props: /* @__PURE__ */ yi({
		memoDependencies: {
			type: Array,
			required: !1
		},
		side: {
			type: null,
			required: !1
		},
		sideOffset: {
			type: Number,
			required: !1
		},
		sideFlip: {
			type: Boolean,
			required: !1
		},
		fallbackAxisSideDirection: {
			type: String,
			required: !1
		},
		align: {
			type: null,
			required: !1
		},
		alignOffset: {
			type: Number,
			required: !1
		},
		alignFlip: {
			type: Boolean,
			required: !1
		},
		avoidCollisions: {
			type: Boolean,
			required: !1
		},
		collisionBoundary: {
			type: null,
			required: !1
		},
		collisionPadding: {
			type: [Number, Object],
			required: !1
		},
		arrowPadding: {
			type: Number,
			required: !1
		},
		hideShiftedArrow: {
			type: Boolean,
			required: !1
		},
		sticky: {
			type: String,
			required: !1
		},
		hideWhenDetached: {
			type: Boolean,
			required: !1
		},
		positionStrategy: {
			type: String,
			required: !1
		},
		updatePositionStrategy: {
			type: String,
			required: !1
		},
		disableUpdateOnLayoutShift: {
			type: Boolean,
			required: !1
		},
		prioritizePosition: {
			type: Boolean,
			required: !1
		},
		reference: {
			type: null,
			required: !1
		},
		dir: {
			type: String,
			required: !1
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
		},
		scope: {
			type: String,
			required: !1
		},
		present: {
			type: Boolean,
			required: !1
		}
	}, {
		present: !0,
		...mu
	}),
	emits: ["placed"],
	setup(e, { emit: t }) {
		let n = e, r = t, i = nc(n.scope), { forwardRef: a, currentElement: o } = fs(), s = Is(Z(() => n.dir)), c = /* @__PURE__ */ L(), l = /* @__PURE__ */ L(), { width: u, height: d } = ac(l), f = Z(() => n.side + (n.align === "center" ? "" : `-${n.align}`)), p = Z(() => typeof n.collisionPadding == "number" ? n.collisionPadding : {
			top: 0,
			right: 0,
			bottom: 0,
			left: 0,
			...n.collisionPadding
		}), m = Z(() => Array.isArray(n.collisionBoundary) ? n.collisionBoundary : [n.collisionBoundary]), h = Z(() => ({
			padding: p.value,
			boundary: m.value.filter(cc),
			altBoundary: m.value.length > 0
		})), g = Z(() => ({
			mainAxis: n.sideFlip,
			crossAxis: n.alignFlip,
			fallbackAxisSideDirection: n.sideFlip ? n.fallbackAxisSideDirection : "none"
		})), _ = Z(() => [
			$l({
				mainAxis: n.sideOffset + d.value,
				alignmentAxis: n.alignOffset
			}),
			n.prioritizePosition && n.avoidCollisions && tu({
				...h.value,
				...g.value
			}),
			n.avoidCollisions && eu({
				mainAxis: !0,
				crossAxis: !!n.prioritizePosition,
				limiter: n.sticky === "partial" ? au() : void 0,
				...h.value
			}),
			!n.prioritizePosition && n.avoidCollisions && tu({
				...h.value,
				...g.value
			}),
			nu({
				...h.value,
				apply: ({ elements: e, rects: t, availableWidth: n, availableHeight: r }) => {
					let { width: i, height: a } = t.reference, o = e.floating.style;
					o.setProperty("--reka-popper-available-width", `${n}px`), o.setProperty("--reka-popper-available-height", `${r}px`), o.setProperty("--reka-popper-anchor-width", `${i}px`), o.setProperty("--reka-popper-anchor-height", `${a}px`);
				}
			}),
			l.value && lu({
				element: l.value,
				padding: n.arrowPadding
			}),
			lc({
				arrowWidth: u.value,
				arrowHeight: d.value,
				dir: s.value
			}),
			n.hideWhenDetached && ru({
				strategy: "referenceHidden",
				...h.value
			})
		]), v = /* @__PURE__ */ L(!1);
		Vr(() => v.value = !0), Br(() => v.value = !1);
		let { floatingStyles: y, placement: b, isPositioned: x, middlewareData: S, update: C } = fu(Z(() => n.present && !v.value ? n.reference ?? i.anchor.value : void 0), c, {
			strategy: n.positionStrategy,
			placement: f,
			whileElementsMounted: (...e) => Ql(...e, {
				layoutShift: !n.disableUpdateOnLayoutShift,
				animationFrame: n.updatePositionStrategy === "always"
			}),
			middleware: _
		}), w = Z(() => uc(b.value)[0]), T = Z(() => uc(b.value)[1]);
		nr(() => {
			x.value && r("placed");
		});
		let ee = Z(() => {
			let e = S.value.arrow?.centerOffset !== 0;
			return n.hideShiftedArrow && e;
		});
		tr(() => {
			o.value && c.value && (c.value.style.zIndex = window.getComputedStyle(o.value).zIndex);
		});
		let te = Z(() => y.value.position), ne = Z(() => y.value.left), E = Z(() => y.value.top), re = Z(() => x.value ? y.value.transform : "translate(0, -200%)"), D = Z(() => y.value.willChange), ie = Z(() => [S.value.transformOrigin?.x, S.value.transformOrigin?.y].join(" ")), ae = Z(() => !!S.value.hide?.referenceHidden);
		return sc({
			placedSide: w,
			onArrowChange: (e) => l.value = e,
			arrowX: Z(() => S.value.arrow?.x ?? 0),
			arrowY: Z(() => S.value.arrow?.y ?? 0),
			shouldHideArrow: ee
		}), (e, t) => (Na(), Ra("div", {
			ref_key: "floatingRef",
			ref: c,
			"data-reka-popper-content-wrapper": "",
			dir: R(s),
			style: ue({
				position: te.value,
				left: ne.value,
				top: E.value,
				transform: re.value,
				...D.value && { willChange: D.value },
				minWidth: "max-content",
				"--reka-popper-transform-origin": ie.value,
				...ae.value && {
					visibility: "hidden",
					pointerEvents: "none"
				}
			})
		}, [n.memoDependencies ? Co([
			n.asChild,
			n.as,
			w.value,
			T.value,
			R(s),
			R(x),
			...Object.values(e.$attrs),
			...n.memoDependencies
		], () => (Na(), za(R(Fs), $a({
			key: 0,
			ref: R(a)
		}, e.$attrs, {
			"as-child": n.asChild,
			as: n.as,
			"data-side": w.value,
			"data-align": T.value,
			dir: R(s),
			style: { animation: R(x) ? void 0 : "none" }
		}), {
			default: qn(() => [ci(e.$slots, "default")]),
			_: 3
		}, 16, [
			"as-child",
			"as",
			"data-side",
			"data-align",
			"dir",
			"style"
		])), t, 0) : (Na(), za(R(Fs), $a({
			key: 1,
			ref: R(a)
		}, e.$attrs, {
			"as-child": n.asChild,
			as: n.as,
			"data-side": w.value,
			"data-align": T.value,
			dir: R(s),
			style: { animation: R(x) ? void 0 : "none" }
		}), {
			default: qn(() => [ci(e.$slots, "default")]),
			_: 3
		}, 16, [
			"as-child",
			"as",
			"data-side",
			"data-align",
			"dir",
			"style"
		]))], 12, pu));
	}
});
export { J as $, dn as $t, Q as A, hi as At, K as B, Zt as Bt, rs as C, ae as Cn, ci as Ct, Do as D, gi as Dt, us as E, ui as Et, Zo as F, rr as Ft, qa as G, cn as Gt, vr as H, en as Ht, Eo as I, qn as It, za as J, qt as Jt, Z as K, Kt, qo as L, Jn as Lt, Go as M, H as Mt, Ko as N, tr as Nt, Oo as O, Dr as Ot, Xo as P, nr as Pt, Ja as Q, mn as Qt, Qo as R, Co as Rt, ns as S, Oe as Sn, si as St, ls as T, $n as Tt, Aa as U, Pe as Ut, G as V, I as Vt, Tn as W, xn as Wt, Ra as X, nn as Xt, Ya as Y, Yt, _a as Z, P as Zt, vs as _, Te as _n, qr as _t, nc as a, D as an, Qn as at, ds as b, ge as bn, Na as bt, Xs as c, d as cn, yi as ct, zs as d, a as dn, Pn as dt, z as en, Lr as et, Is as f, p as fn, Br as ft, bs as g, we as gn, Vr as gt, Ss as h, _ as hn, Jr as ht, ic as i, s as in, So as it, No as j, kr as jt, Ho as k, zi as kt, Vs as l, h as ln, bi as lt, Es as m, g as mn, Xr as mt, hu as n, E as nn, X as nt, Qs as o, ye as on, Zn as ot, Fs as p, ve as pn, Kr as pt, Wa as q, L as qt, ac as r, ie as rn, Ka as rt, Zs as s, k as sn, Ba as st, mu as t, R as tn, Er as tt, Rs as u, o as un, $a as ut, _s as v, se as vn, Zr as vt, is as w, ii as wt, ts as x, ue as xn, Xn as xt, fs as y, he as yn, Yr as yt, es as z, Ne as zt };
