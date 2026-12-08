import { $ as e, $t as t, Ct as n, Dt as r, Gt as i, K as a, Kt as o, Mt as s, Ot as c, Sn as l, St as u, Ut as d, V as f, X as p, Xt as m, Zt as h, _t as g, bt as _, dt as v, en as y, it as b, nt as x, ot as S, qt as C, st as w, tt as T, ut as E, xt as D } from "./PopperContent-C2PoOZ0T.js";
import { $s as ee, Ac as O, As as te, Bc as k, Bs as A, Cc as ne, Cs as j, Dc as M, Ds as re, Ec as ie, Es as ae, Fc as N, Fs as oe, Gc as se, Gs as ce, Hc as P, Hs as le, Ic as F, Is as ue, Jc as I, Js as L, Kc as de, Ks as fe, Lc as pe, Ls as me, Mc as he, Ms as ge, Nc as _e, Ns as ve, Oc as ye, Os as be, Pc as xe, Ps as Se, Qs as Ce, Rc as we, Rs as Te, Sc as Ee, Ss as De, Tc as Oe, Ts as ke, Uc as Ae, Us as je, Vc as Me, Vs as Ne, Wc as R, Ws as Pe, Xs as Fe, Yc as Ie, Ys as Le, Zo as z, Zs as Re, _c as ze, _s as B, ac as Be, bc as Ve, bs as He, cc as Ue, cs as We, dc as Ge, ds as V, ec as Ke, fc as qe, fs as Je, gc as Ye, gs as Xe, hc as Ze, hs as Qe, ic as $e, jc as H, js as et, kc as U, ks as tt, lc as nt, ls as rt, mc as W, ms as it, nc as at, oc as ot, os as st, pc as ct, ps as lt, qc as ut, qs as G, rc as dt, sc as ft, ss as pt, tc as mt, uc as ht, us as gt, vc as _t, vs as vt, wc as yt, ws as bt, xc as xt, xs as St, yc as Ct, ys as wt, zc as K, zs as Tt } from "./dist-BeDrfJxo.js";
// packages/ui-vue2/dist/lib/vendor/vccs/dist/es/shape/Dot.js
var Et = /* @__PURE__ */ T({
	name: "Dot",
	props: {
		cx: { type: [Number, String] },
		cy: { type: [Number, String] },
		r: { type: [Number, String] },
		clipDot: { type: Boolean },
		class: G
	},
	inheritAttrs: !1,
	setup(t, { attrs: n }) {
		return () => {
			let { cx: r, cy: i, r: a } = t;
			return r === +r && i === +i && a === +a ? e("circle", E(vt(n), {
				class: ["v-charts-dot", t.class],
				cx: r,
				cy: i,
				r: a
			}), null) : null;
		};
	}
});
// packages/ui-vue2/dist/lib/vendor/es-toolkit/dist/array/last.js
function Dt(e) {
	return e[e.length - 1];
}
// packages/ui-vue2/dist/lib/vendor/es-toolkit/dist/compat/_internal/toArray.js
function Ot(e) {
	return Array.isArray(e) ? e : Array.from(e);
}
// packages/ui-vue2/dist/lib/vendor/es-toolkit/dist/compat/array/last.js
function kt(e) {
	if (he(e) && e.length !== 0) return Dt(Ot(e));
}
var At = {
	id: { type: String },
	data: { type: Array },
	valueAccessor: {
		type: Function,
		default: (e) => Array.isArray(e.value) ? kt(e.value) : e.value
	},
	clockWise: { type: Boolean },
	dataKey: { type: [String, Function] },
	textBreakAll: { type: Boolean },
	position: { type: [String, Object] },
	offset: { type: Number },
	angle: { type: Number },
	formatter: { type: Function }
}, jt = {
	id: { type: String },
	class: {
		...G,
		default: ""
	},
	viewBox: { type: Object },
	value: { type: [Number, String] },
	formatter: { type: Function },
	offset: {
		type: Number,
		default: 5
	},
	position: { type: [String, Object] },
	textBreakAll: { type: Boolean },
	angle: { type: Number }
}, Mt = {
	...jt,
	parentViewBox: { type: Object },
	index: { type: Number }
}, q = /* @__PURE__ */ T({
	name: "VChartsLayer",
	inheritAttrs: !1,
	setup(t, { attrs: n, slots: r }) {
		return () => e("g", E(vt(n), { class: "v-charts-layer" }), [r.default?.()]);
	}
});
// packages/ui-vue2/dist/lib/vendor/vccs/dist/es/utils/chart.js
function J(e, t, n) {
	return F(typeof t == "function" ? e : h(e), t, n);
}
// packages/ui-vue2/dist/lib/vendor/vccs/dist/es/components/label/utils.js
function Nt(e) {
	let { cx: t, cy: n, angle: r, startAngle: i, endAngle: a, r: o, radius: s, innerRadius: c, outerRadius: l, x: u, y: d, top: f, left: p, width: m, height: h, clockWise: g, labelViewBox: _ } = e;
	if (_) return _;
	if (R(m) && R(h)) {
		if (R(u) && R(d)) return {
			x: u,
			y: d,
			width: m,
			height: h
		};
		if (R(f) && R(p)) return {
			x: f,
			y: p,
			width: m,
			height: h
		};
	}
	if (R(u) && R(d)) return {
		x: u,
		y: d,
		width: 0,
		height: 0
	};
	if (R(t) && R(n)) return {
		cx: t,
		cy: n,
		startAngle: i || r || 0,
		endAngle: a || r || 0,
		innerRadius: c || 0,
		outerRadius: l || s || o || 0,
		clockWise: g
	};
	if (e.viewBox) return e.viewBox;
}
function Pt(e) {
	if ("cx" in e && R(e.cx)) return {
		cx: e.cx,
		cy: e.cy ?? 0,
		innerRadius: e.innerRadius ?? 0,
		outerRadius: e.outerRadius ?? 0,
		startAngle: e.startAngle ?? 0,
		endAngle: e.endAngle ?? 0,
		clockWise: e.clockWise ?? !1
	};
	let t = e;
	return {
		x: t.x ?? 0,
		y: t.y ?? 0,
		width: t.width ?? 0,
		height: t.height ?? 0
	};
}
function Ft(e) {
	return "cx" in e;
}
function It(e, t) {
	return K(t - e) * Math.min(Math.abs(t - e), 360);
}
function Lt(t, n, r, i, a, o) {
	let { offset: s = 5, class: c, id: l } = t, { cx: u, cy: d, innerRadius: f, outerRadius: p, startAngle: m, endAngle: h, clockWise: g } = a, _ = (f + p) / 2, v = It(m, h), y = v >= 0 ? 1 : -1, b, x;
	switch (n) {
		case "insideStart":
			b = m + y * s, x = g;
			break;
		case "insideEnd":
			b = h - y * s, x = !g;
			break;
		case "end":
			b = h + y * s, x = g;
			break;
		default: throw Error(`Unsupported position ${n}`);
	}
	x = v <= 0 ? x : !x;
	let S = yt(u, d, _, b), C = yt(u, d, _, b + (x ? 1 : -1) * 359), w = `M${S.x},${S.y} A${_},${_},0,1,${+!x},${C.x},${C.y}`, T = l ?? o;
	return e("text", E({ "data-slot": "label" }, i, {
		"dominant-baseline": "central",
		class: ["v-charts-radial-bar-label", c]
	}), [e("defs", null, [e("path", {
		id: T,
		d: w
	}, null)]), e("textPath", { "xlink:href": `#${T}` }, [r])]);
}
function Rt(e, t) {
	let { offset: n = 5, position: r } = e, { cx: i, cy: a, innerRadius: o, outerRadius: s, startAngle: c, endAngle: l } = t, u = (c + l) / 2;
	if (r === "outside") {
		let { x: e, y: t } = yt(i, a, s + n, u);
		return {
			x: e,
			y: t,
			textAnchor: e >= i ? "start" : "end",
			verticalAnchor: "middle"
		};
	}
	if (r === "center") return {
		x: i,
		y: a,
		textAnchor: "middle",
		verticalAnchor: "middle"
	};
	if (r === "centerTop") return {
		x: i,
		y: a,
		textAnchor: "middle",
		verticalAnchor: "start"
	};
	if (r === "centerBottom") return {
		x: i,
		y: a,
		textAnchor: "middle",
		verticalAnchor: "end"
	};
	let d = (o + s) / 2, { x: f, y: p } = yt(i, a, d, u);
	return {
		x: f,
		y: p,
		textAnchor: "middle",
		verticalAnchor: "middle"
	};
}
function zt(e, t) {
	let { offset: n = 5, position: r } = e, i = e.parentViewBox && Pt(e.parentViewBox), a = i && !Ft(i) ? i : void 0, { x: o, y: s, width: c, height: l } = t, u = l >= 0 ? 1 : -1, d = u * n, f = u > 0 ? "end" : "start", p = u > 0 ? "start" : "end", m = c >= 0 ? 1 : -1, h = m * n, g = m > 0 ? "end" : "start", _ = m > 0 ? "start" : "end";
	if (r === "top") return {
		x: o + c / 2,
		y: s - u * n,
		textAnchor: "middle",
		verticalAnchor: f,
		...a ? {
			height: Math.max(s - a.y, 0),
			width: c
		} : {}
	};
	if (r === "bottom") return {
		x: o + c / 2,
		y: s + l + d,
		textAnchor: "middle",
		verticalAnchor: p,
		...a ? {
			height: Math.max(a.y + a.height - (s + l), 0),
			width: c
		} : {}
	};
	if (r === "left") {
		let e = {
			x: o - h,
			y: s + l / 2,
			textAnchor: g,
			verticalAnchor: "middle"
		};
		return {
			...e,
			...a ? {
				width: Math.max(e.x - a.x, 0),
				height: l
			} : {}
		};
	}
	if (r === "right") {
		let e = {
			x: o + c + h,
			y: s + l / 2,
			textAnchor: _,
			verticalAnchor: "middle"
		};
		return {
			...e,
			...a ? {
				width: Math.max(a.x + a.width - e.x, 0),
				height: l
			} : {}
		};
	}
	let v = a ? {
		width: c,
		height: l
	} : {};
	if (r === "insideLeft") return {
		x: o + h,
		y: s + l / 2,
		textAnchor: _,
		verticalAnchor: "middle",
		...v
	};
	if (r === "insideRight") return {
		x: o + c - h,
		y: s + l / 2,
		textAnchor: g,
		verticalAnchor: "middle",
		...v
	};
	if (r === "insideTop") return {
		x: o + c / 2,
		y: s + d,
		textAnchor: "middle",
		verticalAnchor: p,
		...v
	};
	if (r === "insideBottom") return {
		x: o + c / 2,
		y: s + l - d,
		textAnchor: "middle",
		verticalAnchor: f,
		...v
	};
	if (r === "insideTopLeft") return {
		x: o + h,
		y: s + d,
		textAnchor: _,
		verticalAnchor: p,
		...v
	};
	if (r === "insideTopRight") return {
		x: o + c - h,
		y: s + d,
		textAnchor: g,
		verticalAnchor: p,
		...v
	};
	if (r === "insideBottomLeft") return {
		x: o + h,
		y: s + l - d,
		textAnchor: _,
		verticalAnchor: f,
		...v
	};
	if (r === "insideBottomRight") return {
		x: o + c - h,
		y: s + l - d,
		textAnchor: g,
		verticalAnchor: f,
		...v
	};
	let y = typeof r == "object" ? r : void 0;
	return y?.x != null && y.y != null && (R(y.x) || se(y.x)) && (R(y.y) || se(y.y)) ? {
		x: o + we(y.x, c),
		y: s + we(y.y, l),
		textAnchor: "end",
		verticalAnchor: "end",
		...v
	} : {
		x: o + c / 2,
		y: s + l / 2,
		textAnchor: "middle",
		verticalAnchor: "middle",
		...v
	};
}
// packages/ui-vue2/dist/lib/vendor/vccs/dist/es/context/polarLabelViewBoxContext.js
var Bt = Symbol("polar-label-view-box");
function Vt() {
	return S(Bt, a(() => void 0));
}
// packages/ui-vue2/dist/lib/vendor/vccs/dist/es/utils/env.js
function Ht() {
	return typeof document > "u";
}
// packages/ui-vue2/dist/lib/vendor/vccs/dist/es/utils/attrs.js
var Ut = 2e4, Wt = /* @__PURE__ */ new Map(), Gt = /* @__PURE__ */ new WeakMap(), Kt, qt = {
	position: "absolute",
	top: "-20000px",
	left: "0px",
	padding: "0px",
	margin: "0px",
	border: "none",
	whiteSpace: "pre"
}, Jt = "v-charts_measurement_span";
function Yt(e) {
	let t = { ...e };
	return Object.keys(t).forEach((e) => {
		t[e] || delete t[e];
	}), t;
}
function Xt(e) {
	let t = Gt.get(e);
	return t === void 0 && (t = JSON.stringify(Yt(e)), Gt.set(e, t)), t;
}
function Zt(e, t = {}, n = !Ht()) {
	if (e == null || !n) return {
		width: 0,
		height: 0
	};
	let r = Xt(t), i = `${r}\u0000${e}`, a = Wt.get(i);
	if (a) return a;
	try {
		let n = document.getElementById(Jt);
		n || (n = document.createElement("span"), n.setAttribute("id", Jt), n.setAttribute("aria-hidden", "true"), document.body.appendChild(n), Kt = void 0), Kt !== r && (n.removeAttribute("style"), Object.assign(n.style, {
			...qt,
			...Yt(t)
		}), Kt = r), n.textContent = `${e}`;
		let a = n.getBoundingClientRect(), o = {
			width: a.width,
			height: a.height
		};
		if (Wt.size >= Ut) {
			let e = Ut / 4;
			for (let t of Wt.keys()) if (Wt.delete(t), --e <= 0) break;
		}
		return Wt.set(i, o), o;
	} catch {
		return {
			width: 0,
			height: 0
		};
	}
}
// packages/ui-vue2/dist/lib/vendor/vccs/dist/es/utils/ReduceCSSCalc.js
var Qt = /(-?\d+(?:\.\d+)?[a-z%]*)([*/])(-?\d+(?:\.\d+)?[a-z%]*)/i, $t = /(-?\d+(?:\.\d+)?[a-z%]*)([+-])(-?\d+(?:\.\d+)?[a-z%]*)/i, en = /^px|cm|vh|vw|em|rem|%|mm|in|pt|pc|ex|ch|vmin|vmax|Q$/, tn = /(-?\d+(?:\.\d+)?)([a-z%]+)?/i, nn = {
	cm: 96 / 2.54,
	mm: 96 / 25.4,
	pt: 96 / 72,
	pc: 16,
	in: 96,
	Q: 96 / 101.6,
	px: 1
}, rn = Object.keys(nn), an = "NaN";
function on(e, t) {
	return e * nn[t];
}
var sn = class e {
	static parse(t) {
		let [, n, r] = tn.exec(t) ?? [];
		return new e(parseFloat(n), r ?? "");
	}
	constructor(e, t) {
		this.num = e, this.unit = t, this.num = e, this.unit = t, Me(e) && (this.unit = ""), t !== "" && !en.test(t) && (this.num = NaN, this.unit = ""), rn.includes(t) && (this.num = on(e, t), this.unit = "px");
	}
	add(t) {
		return this.unit === t.unit ? new e(this.num + t.num, this.unit) : new e(NaN, "");
	}
	subtract(t) {
		return this.unit === t.unit ? new e(this.num - t.num, this.unit) : new e(NaN, "");
	}
	multiply(t) {
		return this.unit !== "" && t.unit !== "" && this.unit !== t.unit ? new e(NaN, "") : new e(this.num * t.num, this.unit || t.unit);
	}
	divide(t) {
		return this.unit !== "" && t.unit !== "" && this.unit !== t.unit ? new e(NaN, "") : new e(this.num / t.num, this.unit || t.unit);
	}
	toString() {
		return `${this.num}${this.unit}`;
	}
	isNaN() {
		return Me(this.num);
	}
};
function cn(e) {
	if (e.includes(an)) return an;
	let t = e;
	for (; t.includes("*") || t.includes("/");) {
		let [, e, n, r] = Qt.exec(t) ?? [], i = sn.parse(e ?? ""), a = sn.parse(r ?? ""), o = n === "*" ? i.multiply(a) : i.divide(a);
		if (o.isNaN()) return an;
		t = t.replace(Qt, o.toString());
	}
	for (; t.includes("+") || /.-\d+(?:\.\d+)?/.test(t);) {
		let [, e, n, r] = $t.exec(t) ?? [], i = sn.parse(e ?? ""), a = sn.parse(r ?? ""), o = n === "+" ? i.add(a) : i.subtract(a);
		if (o.isNaN()) return an;
		t = t.replace($t, o.toString());
	}
	return t;
}
var ln = /\(([^()]*)\)/;
function un(e) {
	let t = e, n;
	for (; (n = ln.exec(t)) != null;) {
		let [, e] = n;
		t = t.replace(ln, cn(e));
	}
	return t;
}
function dn(e) {
	let t = e.replace(/\s+/g, "");
	return t = un(t), t = cn(t), t;
}
function fn(e) {
	try {
		return dn(e);
	} catch {
		return an;
	}
}
function pn(e) {
	let t = fn(e.slice(5, -1));
	return t === an ? "" : t;
}
// packages/ui-vue2/dist/lib/vendor/vccs/dist/es/components/Text.vue_vue_type_script_setup_true_lang.js
var mn = [
	"x",
	"y",
	"transform",
	"text-anchor",
	"fill"
], hn = ["x", "dy"], gn = /* @__PURE__ */ T({
	inheritAttrs: !1,
	__name: "Text",
	props: {
		x: {
			type: [Number, String],
			default: 0
		},
		y: {
			type: [Number, String],
			default: 0
		},
		dx: {
			type: Number,
			default: void 0
		},
		dy: {
			type: Number,
			default: void 0
		},
		lineHeight: {
			type: [Number, String],
			default: "1em"
		},
		capHeight: {
			type: [Number, String],
			default: "0.71em"
		},
		scaleToFit: {
			type: Boolean,
			default: !1
		},
		textAnchor: {
			type: String,
			default: "start"
		},
		verticalAnchor: {
			type: String,
			default: "end"
		},
		fill: {
			type: String,
			default: "var(--v-charts-text, #808080)"
		},
		angle: {
			type: Number,
			default: 0
		},
		style: {
			type: Object,
			default: () => ({})
		},
		breakAll: {
			type: Boolean,
			default: !1
		},
		maxLines: {
			type: Number,
			default: void 0
		},
		width: {
			type: [Number, String],
			default: void 0
		},
		value: {
			type: [String, Number],
			default: ""
		}
	},
	setup(e) {
		let t = e, i = r(), o = a(() => vt(i)), s = at(), c = /[ \f\n\r\t\v\u2028\u2029]+/;
		function d(e, t, n) {
			let r = [];
			return e != null && (r = t ? e.toString().split("") : e.toString().split(c)), {
				wordsWithComputedWidth: r.map((e) => ({
					word: e,
					width: Zt(e, n, s.value).width
				})),
				spaceWidth: t ? 0 : Zt("\xA0", n, s.value).width
			};
		}
		function m(e, t, n, r, i, a, o, s) {
			let c = typeof e == "number", l = t, u = (e = []) => e.reduce((e, { word: t, width: n }) => {
				let r = e[e.length - 1];
				return r && (o == null || s || r.width + n + a < Number(o)) ? (r.words.push(t), r.width += n + a) : e.push({
					words: [t],
					width: n
				}), e;
			}, []), f = u(i), p = (e) => e.reduce((e, t) => e.width > t.width ? e : t);
			if (!c || s || !(f.length > e || p(f).width > Number(o))) return f;
			let m = (t) => {
				let { wordsWithComputedWidth: i } = d(l.slice(0, t) + "…", r, n), a = u(i);
				return [a.length > e || p(a).width > Number(o), a];
			}, h = 0, g = l.length - 1, _ = 0, v;
			for (; h <= g && _ <= l.length - 1;) {
				let e = Math.floor((h + g) / 2), [t, n] = m(e - 1), [r] = m(e);
				if (!t && !r && (h = e + 1), t && r && (g = e - 1), !t && r) {
					v = n;
					break;
				}
				_++;
			}
			return v || f;
		}
		function h({ width: e, scaleToFit: t, value: n, style: r, breakAll: i, maxLines: a }) {
			if (e || t) {
				let o = d(n, i, r);
				return m(a, n, r, i, o.wordsWithComputedWidth, o.spaceWidth, e, t);
			}
			return [{ words: n == null ? [] : n.toString().split(c) }];
		}
		let g = a(() => h({
			width: t.width,
			scaleToFit: t.scaleToFit,
			value: t.value,
			style: t.style,
			breakAll: t.breakAll,
			maxLines: t.maxLines
		})), v = a(() => Number(t.x) + (typeof t.dx == "number" ? t.dx : 0)), y = a(() => Number(t.y) + (typeof t.dy == "number" ? t.dy : 0)), b = a(() => {
			switch (t.verticalAnchor) {
				case "start": return pn(`calc(${t.capHeight})`);
				case "middle": return pn(`calc(${(g.value.length - 1) / 2} * -${t.lineHeight} + (${t.capHeight} / 2))`);
				default: return pn(`calc(${g.value.length - 1} * -${t.lineHeight})`);
			}
		}), x = a(() => {
			let e = [];
			return t.scaleToFit && g.value[0]?.width && t.width && e.push(`scale(${Number(t.width) / g.value[0].width})`), t.angle && e.push(`rotate(${t.angle}, ${v.value}, ${y.value})`), e.join(" ");
		});
		return (e, r) => (_(), p("text", E(o.value, {
			x: v.value,
			y: y.value,
			transform: x.value || void 0,
			"text-anchor": t.textAnchor,
			fill: t.fill && t.fill.includes("url") ? "var(--v-charts-text, #808080)" : t.fill,
			class: "v-charts-text",
			style: t.style
		}), [n(e.$slots, "default", {}, () => [(_(!0), p(f, null, u(g.value, (e, n) => (_(), p("tspan", {
			key: n,
			x: v.value,
			dy: n === 0 ? b.value : t.lineHeight
		}, l(e.words.join(t.breakAll ? "" : " ")), 9, hn))), 128))])], 16, mn));
	}
}), _n = /* @__PURE__ */ T({
	name: "LabelView",
	props: Mt,
	slots: Object,
	setup(t, { slots: n, attrs: r }) {
		let i = nt("v-charts-radial-line"), a = H().viewBox, o = Vt();
		return () => {
			let { viewBox: s, value: c, position: l, textBreakAll: u, formatter: d } = t, f = s || o.value || a.value;
			if (!f || P(c) && !n.content) return null;
			let p = Pt(f);
			if (n.content) return n.content({
				...t,
				viewBox: p
			});
			let m = c;
			if (typeof d == "function" && (m = d(m)), Ft(p) && (l === "insideStart" || l === "insideEnd" || l === "end")) return Lt(t, l, m, r, p, i);
			let h = Ft(p) ? Rt(t, p) : zt(t, p), g = r.textAnchor != null && (r.textAnchor === "start" || r.textAnchor === "middle" || r.textAnchor === "end") ? r.textAnchor : h.textAnchor;
			return e(gn, E({
				"data-slot": "label",
				class: ["v-charts-label", t.class]
			}, r, h, {
				textAnchor: g,
				angle: t.angle,
				breakAll: u,
				value: m
			}), null);
		};
	}
}), vn = Symbol("v-charts-cartesian-label-list");
function yn(e) {
	return D(vn, e), e;
}
function bn(e) {
	let t = S(vn, e);
	if (t === void 0) throw Error("vccs: useCartesianLabelListData requires its provider.");
	return t;
}
// packages/ui-vue2/dist/lib/vendor/vccs/dist/es/components/label/LabelListView.js
function xn(e) {
	return typeof e == "function" || Object.prototype.toString.call(e) === "[object Object]" && !w(e);
}
var Sn = /* @__PURE__ */ T({
	name: "LabelListView",
	inheritAttrs: !0,
	props: {
		item: {
			type: Object,
			required: !0
		},
		svgAttrs: {
			type: Object,
			required: !0
		}
	},
	setup(t, { slots: n }) {
		let r = ht(), i = Be("label"), a = bn(null);
		return () => {
			let o, s = t.item, c = t.svgAttrs, { dataKey: l, valueAccessor: u, clockWise: d, id: f, formatter: p, ...m } = s, h = s.data ?? a?.value;
			if (!h || !h.length) return null;
			let g = e(q, { class: "v-charts-label-list" }, xn(o = h.map((t, r) => {
				let i = P(l) ? u(t, r) : J(t && t.payload, l), a = typeof i == "number" || typeof i == "string" ? i : void 0, o = P(f) ? void 0 : `${f}-${r}`, s = Nt(P(d) ? t : {
					...t,
					clockWise: d
				}), h = typeof t.opacity == "number" ? { opacity: t.opacity } : void 0, g = n.content ?? n.label;
				if (g) return g({
					...m,
					formatter: p,
					...c,
					...h,
					...s,
					value: p ? i : a,
					index: r,
					key: `label-${String(t.key ?? r)}`
				});
				let _ = t.fill != null && !("fill" in m) && !("fill" in c) ? t.fill : void 0;
				return e(_n, E(m, c, _ == null ? {} : { fill: _ }, h, {
					id: o,
					parentViewBox: t.parentViewBox,
					value: p ? p(i) : a,
					viewBox: s,
					key: `label-${String(t.key ?? r)}`,
					index: r
				}), null);
			})) ? o : { default: () => [o] });
			return r(g, i);
		};
	}
});
// packages/ui-vue2/dist/lib/vendor/vccs/dist/es/utils/attributes.js
/* @__NO_SIDE_EFFECTS__ */
function Y(e) {
	return e;
}
// packages/ui-vue2/dist/lib/vendor/vccs/dist/es/components/label/LabelList.js
var Cn = /* @__PURE__ */ Y(/* @__PURE__ */ T({
	name: "LabelList",
	props: At,
	slots: Object,
	setup(e, { attrs: t, slots: n }) {
		let r = L(Sn);
		return () => b(r, {
			item: e,
			svgAttrs: t
		}, n);
	}
})), wn = Symbol("vccs-chart-animation");
function Tn(e) {
	D(wn, e);
}
function En() {
	return S(wn, {});
}
// packages/ui-vue2/dist/lib/vendor/vccs/dist/es/utils/theme.js
var Dn = [
	"#2563eb",
	"#f97316",
	"#14b8a6",
	"#a855f7",
	"#f59e0b",
	"#ec4899",
	"#06b6d4",
	"#84cc16"
];
function On(e) {
	let t = Math.max(0, e) % Dn.length;
	return `var(--v-charts-series-${t + 1}, var(--v-charts-series, ${Dn[t]}))`;
}
// packages/ui-vue2/dist/lib/vendor/vccs/dist/es/hooks/useSeriesProps.js
var kn = /* @__PURE__ */ new WeakMap();
function An(e) {
	return kn.get(e);
}
function jn(e, t = []) {
	let n = W(), r = n.legend, i = Symbol("series-color"), o = a(() => On((n.items.cartesian.entries.value.length ? n.items.cartesian.entries.value : n.items.polar.entries.value.filter((e) => e.type === "radar")).findIndex((e) => e.seriesId === i))), s = En(), c = a(() => e.hide || e.dataKey !== void 0 && r.state.value.hidden.has(String(e.dataKey))), l = new Proxy(e, { get(n, r, i) {
		return (r === "fill" || r === "stroke") && t.includes(r) ? Reflect.get(n, r, i) ?? o.value : r === "hide" ? c.value : r === "isAnimationActive" ? e.isAnimationActive ?? s.isAnimationActive ?? !0 : r === "transition" ? e.transition ?? s.transition : Reflect.get(n, r, i);
	} });
	return t.length && kn.set(l, i), l;
}
// packages/ui-vue2/dist/lib/vendor/vccs/dist/es/events/usePointEvents.js
function Mn(e) {
	let t = W().tooltip, n = ye();
	return (r, i) => {
		let a = () => ({
			configuration: n?.value,
			index: i,
			coordinate: {
				x: r.x,
				y: r.y
			}
		});
		return {
			onClick: (n) => {
				t.activate("click", {
					...a(),
					type: "item"
				}), e("click", r, i, n);
			},
			onMouseenter: (n) => {
				t.activate("hover", {
					...a(),
					type: "item"
				}), e("mouseenter", r, i, n);
			},
			onMouseleave: (n) => {
				t.clear("hover", "item"), e("mouseleave", r, i, n);
			}
		};
	};
}
function Nn(e, t) {
	let n = W(), r = a(() => n.tooltip.source.active.value ? n.tooltip.target.value?.index ?? null : null), i = Mn(e), o = (e, n) => {
		let a = r.value ?? 0, o = t()[a];
		o && i(o, a)[e](n);
	};
	return {
		onClick: (e) => o("onClick", e),
		onMouseenter: (e) => o("onMouseenter", e),
		onMouseleave: (e) => o("onMouseleave", e)
	};
}
// packages/ui-vue2/dist/lib/vendor/vccs/dist/es/events/itemEvents.js
function X(e) {
	let t = (e, t, n) => !0, n = {
		...e,
		click: t,
		mouseenter: t,
		mouseleave: t,
		"animation-start": () => !0,
		"animation-end": () => !0
	}, r = Symbol("item events");
	return {
		emits: n,
		provide: (e) => D(r, e),
		use: () => {
			let e = S(r);
			if (!e) throw Error("Item events require a graphical item owner");
			return e;
		}
	};
}
var Pn = { "update:activeIndex": (e) => !0 }, Fn = X(Pn), In = X({}), Ln = X({}), Rn = X({});
X(Pn), X({}), X({}), X({});
// packages/ui-vue2/dist/lib/vendor/vccs/dist/es/cartesian/area/type.js
var zn = {
	type: rt.type,
	activeDot: {
		type: [Boolean, Object],
		default: !0
	},
	baseValue: {
		type: [Number, String],
		default: void 0
	},
	connectNulls: {
		type: Boolean,
		default: !1
	},
	data: {
		type: Array,
		default: void 0
	},
	dataKey: {
		type: [
			String,
			Number,
			Function
		],
		required: !0
	},
	dot: {
		type: [Boolean, Object],
		default: !1
	},
	fill: {
		type: String,
		default: void 0
	},
	fillOpacity: {
		type: Number,
		default: .6
	},
	strokeWidth: { type: Number },
	stroke: {
		type: String,
		default: void 0
	},
	hide: {
		type: Boolean,
		default: !1
	},
	isAnimationActive: {
		type: Boolean,
		default: void 0
	},
	label: {
		type: [Boolean, Object],
		default: void 0
	},
	legendType: {
		type: String,
		default: "line"
	},
	transition: {
		type: Object,
		default: void 0
	},
	stackId: {
		type: [String, Number],
		default: void 0
	},
	tooltipType: {
		type: String,
		default: void 0
	},
	unit: {
		type: [String, Number],
		default: void 0
	},
	xAxisId: {
		type: [String, Number],
		default: 0
	},
	yAxisId: {
		type: [String, Number],
		default: 0
	},
	id: {
		type: String,
		default: void 0
	},
	name: { type: [String, Number] },
	class: G
};
// packages/ui-vue2/dist/lib/vendor/vccs/dist/es/core/coordinates.js
function Bn(e, t) {
	if (!t || t.length !== 2 || !R(t[0]) || !R(t[1])) return e;
	let n = Math.min(t[0], t[1]), r = Math.max(t[0], t[1]), i = [e[0], e[1]];
	return (!R(e[0]) || e[0] < n) && (i[0] = n), (!R(e[1]) || e[1] > r) && (i[1] = r), i[0] > r && (i[0] = r), i[1] < n && (i[1] = n), i;
}
function Vn(e) {
	return e == null ? void 0 : String(e);
}
function Hn({ axis: e, ticks: t, bandSize: n, entry: r, index: i, dataKey: a }) {
	if (e.type === "category") {
		if (!e.allowDuplicatedCategory && e.dataKey && !P(r[e.dataKey])) {
			let i = pe(t, "value", r[e.dataKey]);
			if (i) return i.coordinate + n / 2;
		}
		return t[i] ? t[i].coordinate + n / 2 : null;
	}
	let o = F(r, P(a) ? e.dataKey : a), s = I(o instanceof Date ? Number(o) : o);
	return s == null ? null : e.scale(s);
}
function Un({ numericAxis: e }) {
	let t = e.scale.domain();
	if (e.type === "number") {
		let e = Math.min(t[0], t[1]), n = Math.max(t[0], t[1]);
		return e <= 0 && n >= 0 ? 0 : n < 0 ? n : e;
	}
	return t[0];
}
function Wn({ axis: e, ticks: t, offset: n, bandSize: r, entry: i, index: a }) {
	if (e.type === "category") return t[a] ? t[a].coordinate + n : null;
	let o = F(i, e.dataKey, e.scale.domain()[a]), s = I(o instanceof Date ? Number(o) : o);
	return s == null ? null : e.scale(s) - r / 2 + n;
}
function Gn(e, t) {
	return e != null && e.length > 0 && (!!t || e.length === 1);
}
function Kn(e) {
	return e && typeof e == "object" && "clipDot" in e ? !!e.clipDot : !0;
}
// packages/ui-vue2/dist/lib/vendor/vccs/dist/es/core/area.js
function qn(e, t, n, r, i) {
	let a = n ?? t;
	if (R(a)) return a;
	let o = e === "horizontal" ? i : r, s = o.scale.domain();
	if (o.type === "number") {
		let e = Math.max(s[0], s[1]), t = Math.min(s[0], s[1]);
		return a === "dataMin" ? t : a === "dataMax" || e < 0 ? e : Math.max(Math.min(s[0], s[1]), 0);
	}
	return a === "dataMin" ? s[0] : a === "dataMax" ? s[1] : s[0];
}
function Jn({ areaSettings: { connectNulls: e, baseValue: t, dataKey: n }, stackedData: r, layout: i, chartBaseValue: a, xAxis: o, yAxis: s, displayedData: c, dataStartIndex: l, xAxisTicks: u, yAxisTicks: d, bandSize: f }) {
	let p = r && r.length, m = qn(i, a, t, o, s), h = i === "horizontal", g = !1, _ = c.map((t, i) => {
		let a;
		p ? a = r[l + i] : (a = F(t, n), Array.isArray(a) ? g = !0 : a = [m, a]);
		let c = I(a[0]) == null || I(a[1]) == null || p && !e && I(F(t, n)) == null;
		return h ? {
			x: Hn({
				axis: o,
				ticks: u,
				bandSize: f,
				entry: t,
				index: i
			}),
			y: c ? null : s.scale(a[1]),
			value: a,
			payload: t
		} : {
			x: c ? null : o.scale(a[1]),
			y: Hn({
				axis: s,
				ticks: d,
				bandSize: f,
				entry: t,
				index: i
			}),
			value: a,
			payload: t
		};
	}), v;
	return v = p || g ? _.map((e) => {
		let t = Array.isArray(e.value) ? e.value[0] : null;
		return h ? {
			x: e.x,
			y: t != null && e.y != null ? s.scale(t) : null
		} : {
			x: t == null ? null : o.scale(t),
			y: e.y
		};
	}) : h ? s.scale(m) : o.scale(m), {
		points: _,
		baseLine: v,
		isRange: g
	};
}
// packages/ui-vue2/dist/lib/vendor/vccs/dist/es/cartesian/useNeedsClip.js
function Yn(e, t) {
	let n = W(), r = a(() => n.axis("xAxis", y(e)).settings.value.allowDataOverflow), i = a(() => n.axis("yAxis", y(t)).settings.value.allowDataOverflow);
	return {
		needClip: a(() => r.value || i.value),
		needClipX: r,
		needClipY: i
	};
}
// packages/ui-vue2/dist/lib/vendor/vccs/dist/es/cartesian/area/hooks/useArea.js
var Xn = Symbol("AreaContext");
function Zn(e) {
	D(Xn, e);
}
function Qn() {
	let e = S(Xn);
	if (!e) throw Error("useAreaContext must be used within Area component");
	return e;
}
function $n(e, t = {}, n) {
	let r = W(), i = H().layout, o = H().capabilities, s = nt("v-charts-area"), c = a(() => e.id || s), { needClip: l } = Yn(() => e.xAxisId, () => e.yAxisId), u = a(() => (i.value === "horizontal" || i.value === "vertical") && o.value.series.includes("area")), d = a(() => ({
		baseValue: e.baseValue,
		stackId: e.stackId,
		connectNulls: e.connectNulls,
		data: e.data,
		dataKey: e.dataKey
	})), f = a(() => r.axis("xAxis", e.xAxisId)), p = a(() => r.axis("yAxis", e.yAxisId)), m = a(() => {
		let t = i.value === "horizontal" ? p.value : f.value, n = Vn(e.stackId);
		return n == null ? void 0 : t.stackGroups.value[n]?.stackedData.find((t) => t.key === e.dataKey);
	}), h = a(() => {
		let t = f.value.withScale.value, n = p.value.withScale.value, a = f.value.graphicalTicks.value, o = p.value.graphicalTicks.value, { dataStartIndex: s } = r.dataRange.state.value, c = r.dataRange.displayedData(e), l = i.value;
		if (t && n && a?.length && o?.length && c && (l === "horizontal" || l === "vertical")) return Jn({
			layout: l,
			xAxis: t,
			yAxis: n,
			xAxisTicks: a,
			yAxisTicks: o,
			dataStartIndex: s,
			areaSettings: d.value,
			stackedData: m.value,
			displayedData: c,
			chartBaseValue: void 0,
			bandSize: (l === "horizontal" ? f.value : p.value).bandSize.value
		});
	}), g = {
		clipPathId: c,
		layout: i,
		points: a(() => h.value?.points),
		props: e,
		attrs: t,
		needClip: l,
		dotSlot: n,
		areaData: h
	};
	return Zn(g), {
		shouldRender: u,
		areaData: h,
		points: g.points,
		clipPathId: c,
		needClip: l
	};
}
// packages/ui-vue2/dist/lib/vendor/vccs/dist/es/animation/useAnimationCallbacks.js
function er(e, t) {
	let n = !0;
	return d(() => {
		n = !1;
	}), {
		onStart: () => {
			v(() => {
				n && e();
			});
		},
		onEnd: () => {
			v(() => {
				n && t();
			});
		}
	};
}
// packages/ui-vue2/dist/lib/vendor/es-toolkit/dist/function/noop.js
function tr() {}
// packages/ui-vue2/dist/lib/vendor/es-toolkit/dist/predicate/isPlainObject.js
function nr(e) {
	if (!e || typeof e != "object") return !1;
	let t = Object.getPrototypeOf(e);
	return t !== null && t !== Object.prototype && Object.getPrototypeOf(t) !== null ? !1 : Object.prototype.toString.call(e) === "[object Object]";
}
// packages/ui-vue2/dist/lib/vendor/es-toolkit/dist/predicate/isEqualWith.js
function rr(e, t, n) {
	return ir(e, t, void 0, void 0, void 0, void 0, n);
}
function ir(e, t, n, r, i, a, o) {
	let s = o(e, t, n, r, i, a);
	if (s !== void 0) return s;
	if (typeof e == typeof t) switch (typeof e) {
		case "bigint":
		case "string":
		case "boolean":
		case "symbol":
		case "undefined": return e === t;
		case "number": return e === t || Object.is(e, t);
		case "function": return e === t;
		case "object": return ar(e, t, a, o);
	}
	return ar(e, t, a, o);
}
function ar(e, t, n, r) {
	if (Object.is(e, t)) return !0;
	let i = xt(e), a = xt(t);
	if (i === "[object Arguments]" && (i = ue), a === "[object Arguments]" && (a = ue), i !== a) return !1;
	switch (i) {
		case Tt: return e.toString() === t.toString();
		case oe: {
			let n = e.valueOf(), r = t.valueOf();
			return _e(n, r);
		}
		case bt:
		case ae:
		case A: return Object.is(e.valueOf(), t.valueOf());
		case me: return e.source === t.source && e.flags === t.flags;
		case te: return e === t;
	}
	n ??= /* @__PURE__ */ new Map();
	let o = n.get(e), s = n.get(t);
	if (o != null && s != null) return o === t;
	n.set(e, t), n.set(t, e);
	try {
		switch (i) {
			case Se:
				if (e.size !== t.size) return !1;
				for (let [i, a] of e.entries()) if (!t.has(i) || !ir(a, t.get(i), i, e, t, n, r)) return !1;
				return !0;
			case Te: {
				if (e.size !== t.size) return !1;
				let i = Array.from(e.values()), a = Array.from(t.values());
				for (let o = 0; o < i.length; o++) {
					let s = i[o], c = a.findIndex((i) => ir(s, i, void 0, e, t, n, r));
					if (c === -1) return !1;
					a.splice(c, 1);
				}
				return !0;
			}
			case St:
			case je:
			case Pe:
			case Ne:
			case le:
			case j:
			case ve:
			case et:
			case ge:
			case De:
			case be:
			case tt:
				if (wt(e) !== wt(t) || e.length !== t.length) return !1;
				for (let i = 0; i < e.length; i++) if (!ir(e[i], t[i], i, e, t, n, r)) return !1;
				return !0;
			case He: return e.byteLength === t.byteLength && ar(new Uint8Array(e), new Uint8Array(t), n, r);
			case ke: return e.byteLength !== t.byteLength || e.byteOffset !== t.byteOffset ? !1 : ar(new Uint8Array(e), new Uint8Array(t), n, r);
			case re: return e.name === t.name && e.message === t.message;
			case ue: {
				if (!(ar(e.constructor, t.constructor, n, r) || nr(e) && nr(t))) return !1;
				let i = [...Object.keys(e), ...ce(e)], a = [...Object.keys(t), ...ce(t)];
				if (i.length !== a.length) return !1;
				for (let a = 0; a < i.length; a++) {
					let o = i[a], s = e[o];
					if (!Object.hasOwn(t, o) || !ir(s, t[o], o, e, t, n, r)) return !1;
				}
				return !0;
			}
			default: return !1;
		}
	} finally {
		n.delete(e), n.delete(t);
	}
}
// packages/ui-vue2/dist/lib/vendor/es-toolkit/dist/predicate/isEqual.js
function or(e, t) {
	return rr(e, t, tr);
}
// packages/ui-vue2/dist/lib/vendor/vccs/dist/es/animation/useKeyedTransition.js
var sr = (e) => e < 0 ? 0 : e > 1 ? 1 : e;
function cr(e, t) {
	let n = m([]), r = m(!1), i = it(), a = x(), o = a == null, c = mt(), l = Le(), u = !1, f = ot(), p = dt(), h = $e(), _, y = !1, b = !1, S, C = /* @__PURE__ */ new Map(), w;
	t.followsSeries || Ue().register(t.isActive);
	let T;
	function E() {
		T?.stop(), T = void 0;
	}
	function D(e) {
		n.value = e.filter((e) => e.phase !== "exit").map(({ key: e, to: t }) => ({
			key: e,
			value: t,
			phase: "update"
		}));
	}
	function ee(e) {
		let n = /* @__PURE__ */ new Map();
		return e.map((e, r) => {
			let i = t.key(e, r), a = n.get(i) ?? 0;
			return n.set(i, a + 1), {
				key: a === 0 ? i : `${String(i)}\u0000${a}`,
				value: e
			};
		});
	}
	function O(e) {
		w = e, E(), b = !1, n.value = ee(e).map(({ key: e, value: t }) => ({
			key: e,
			value: t,
			phase: "update"
		})), r.value = !1;
	}
	function te(e, r) {
		let i = n.value, a = new Map(i.map((e) => [e.key, e.value])), o = ee(e), s = new Set(o.map((e) => e.key)), c = (e, t) => {
			let n = Array.from({ length: e }), r = Array.from({ length: e });
			for (let r = 0, i = -1; r < e; r++) n[r] = i, t(r) && (i = r);
			for (let n = e - 1, i = -1; n >= 0; n--) r[n] = i, t(n) && (i = n);
			return {
				before: n,
				after: r
			};
		}, l = a.size ? c(o.length, (e) => a.has(o[e].key)) : void 0, u = (e) => e < 0 ? void 0 : {
			from: a.get(o[e].key),
			to: o[e].value
		}, d = (e) => {
			if (!l) return {};
			let t = u(l.before[e]), n = u(l.after[e]);
			return {
				previous: t?.from,
				next: n?.from,
				previousMove: t,
				nextMove: n
			};
		}, f = o.map(({ key: e, value: n }, i) => {
			let o = a.get(e);
			return o === void 0 ? {
				key: e,
				from: r?.from?.(n) ?? t.enterFrom(n, d(i)),
				to: n,
				phase: "enter"
			} : {
				key: e,
				from: o,
				to: n,
				phase: "update"
			};
		}), p = new Map(f.map((e) => [e.key, e.to])), m = c(i.length, (e) => s.has(i[e].key)), h = (e) => e < 0 ? void 0 : {
			from: i[e].value,
			to: p.get(i[e].key)
		}, g = (e) => {
			let t = h(m.before[e]), n = h(m.after[e]);
			return {
				previous: t?.to,
				next: n?.to,
				previousMove: t,
				nextMove: n
			};
		}, _ = /* @__PURE__ */ new Map(), v = [];
		return i.forEach((e, n) => {
			if (s.has(e.key)) return;
			let r = {
				key: e.key,
				from: e.value,
				to: t.exitTo(e.value, g(n)),
				phase: "exit"
			}, a = m.after[n];
			if (a >= 0) {
				let e = _.get(i[a].key) ?? [];
				e.push(r), _.set(i[a].key, e);
			} else v.push(r);
		}), [...f.flatMap((e) => [..._.get(e.key) ?? [], e]), ...v];
	}
	function k() {
		return {
			next: e(),
			active: t.isActive(),
			reduced: i.value,
			size: f(),
			dragging: p.value,
			seen: h.value
		};
	}
	function A(e) {
		if (!e) return;
		let { next: i, active: a, reduced: s, size: d, dragging: f, seen: p } = e, m = i ?? [];
		if (!o && !l && a) {
			n.value = te(m, t.reveal?.()).map(({ key: e, from: t }) => ({
				key: e,
				value: t,
				phase: "enter",
				progress: 0
			}));
			return;
		}
		let h = c && !u;
		if (h && (t.entranceAfterHydration ?? !t.followsSeries) && a && m.length) {
			n.value = [];
			let e = te(m, t.reveal?.()).map(({ key: e, from: t }) => ({
				key: e,
				value: t,
				phase: "enter",
				progress: 0
			}));
			if (l) {
				n.value = e, c = !1;
				return;
			}
			if (s === "reduce") {
				n.value = e, c = !1, v(() => O(m)), u = !0;
				return;
			}
			if (d === null || !p) {
				n.value = e;
				return;
			}
			n.value = [], h = !1;
		}
		if ((d === null || !p) && !h && !u && !l && a && s !== "reduce") {
			n.value = [];
			return;
		}
		let g = d != null && d !== _ && (_ !== void 0 || u && !b);
		_ = d ?? _, c = !1, g && (y = !0, typeof requestAnimationFrame == "function" ? requestAnimationFrame(() => {
			y = !1;
		}) : y = !1);
		let x = y && !g, k = !1;
		if ((g || x) && b && t.keepEntrance && a && s !== "reduce" && !f) {
			let e = new Map(n.value.map((e) => [e.key, e.value]));
			n.value = ee(m).map(({ key: n, value: r }) => {
				let i = e.get(n);
				return {
					key: n,
					phase: "update",
					value: i === void 0 ? r : t.keepEntrance(i, r)
				};
			}), k = !0;
		}
		if (h || !a || s === "reduce" || (g || x) && !k || f) {
			u = !0, O(m);
			return;
		}
		let A = !u;
		if (!A && or(m, w)) return;
		w = m;
		let ne = A ? t.reveal?.() : void 0, j = te(m, ne);
		if (!A && j.every((e) => e.phase === "update" && or(e.from, e.to))) {
			E(), b = !1, r.value = !1, D(j);
			return;
		}
		let M = A ? ne?.order && !t.entrance : b && C.size > 0;
		A && (C = new Map(M ? j.map((e) => [e.key, sr(ne.order(e.to)) * V.spread * V.duration]) : []));
		let re = b ? S?.elapsed ?? 0 : 0, ie = A ? t.entrance?.() ?? (M ? V : lt.enter) : void 0;
		if (A) S = {
			elapsed: 0,
			timing: ie
		};
		else if (b && S) {
			let e = lr(S.timing, re);
			e.duration >= lt.update.duration && (ie = e);
		}
		let ae = (e) => ie ?? lt[t.connected ? "update" : e];
		u = !0, E(), b ||= A, r.value = !0, t.onStart?.();
		let N = (e) => {
			n.value = j.map((n) => {
				let { key: r, from: i, to: a, phase: o } = n, s = e(n);
				return {
					key: r,
					phase: o,
					progress: sr(s),
					value: s === 1 ? a : t.interpolate(i, a, s)
				};
			});
		}, oe = () => {
			T = void 0, b = !1, D(j), r.value = !1, t.onEnd?.();
		}, se = t.transition?.();
		if (se) {
			N(() => 0), T = gt(0, 1, {
				...se,
				onUpdate: (e) => N(() => e),
				onComplete: oe
			});
			return;
		}
		let ce = Math.max(...j.map((e) => ae(e.phase).duration), 0), P = V.duration * (1 - V.spread);
		N(() => 0), T = gt(0, ce, {
			duration: ce,
			ease: "linear",
			onUpdate: (e) => {
				b && S && (S.elapsed = re + e), N((t) => {
					let n = ie && M ? C.get(t.key) : void 0;
					if (n !== void 0) {
						let t = V.ease(sr((re - n) / P)), r = V.ease(sr((re + e - n) / P));
						return t >= 1 ? 1 : (r - t) / (1 - t);
					}
					let { duration: r, ease: i } = ae(t.phase);
					return i(sr(e / r));
				});
			},
			onComplete: oe
		});
	}
	return s(k, A, { immediate: !0 }), a && g(() => {
		o = !0, t.isActive() && i.value !== "reduce" && (n.value = [], A(k()));
	}), d(E), {
		items: n,
		isAnimating: r
	};
}
function lr({ duration: e, ease: t }, n) {
	let r = Math.min(1, Math.max(0, n / e)), i = t(r);
	return r >= 1 || i >= 1 ? {
		duration: .001,
		ease: () => 1
	} : {
		duration: e * (1 - r),
		ease: (e) => (t(r + e * (1 - r)) - i) / (1 - i)
	};
}
// packages/ui-vue2/dist/lib/vendor/vccs/dist/es/animation/usePointTransition.js
function ur(e) {
	let t = [];
	return a(() => {
		let n = e();
		return n.length === t.length && n.every((e, n) => e === t[n]) ? t : t = n;
	});
}
function dr(e, t) {
	let n = !1, r = er(t.onStart, t.onEnd), i = (e, t, n) => e.x === t.x && e.y === t.y ? t : {
		...t,
		x: e.x == null || t.x == null ? t.x : e.x + (t.x - e.x) * n,
		y: e.y == null || t.y == null ? t.y : e.y + (t.y - e.y) * n
	}, o = m([]), { items: c, isAnimating: l } = cr(() => {
		if (t.hidden?.()) return o.value;
		let n = t.baseline?.();
		return e()?.map((e, t) => ({
			point: e,
			index: t,
			reveal: 1,
			baseline: typeof n == "number" ? n : n?.[t]
		}));
	}, {
		key: ({ point: e, index: n }) => t.key(e, n),
		interpolate: (e, t, n) => e.point === t.point && e.baseline === t.baseline ? e.reveal === t.reveal ? t : {
			...t,
			reveal: e.reveal + (t.reveal - e.reveal) * n
		} : {
			...t,
			point: i(e.point, t.point, n),
			baseline: typeof e.baseline == "number" && typeof t.baseline == "number" ? e.baseline + (t.baseline - e.baseline) * n : typeof e.baseline == "object" && typeof t.baseline == "object" ? i(e.baseline, t.baseline, n) : t.baseline,
			reveal: e.reveal + (t.reveal - e.reveal) * n
		},
		enterFrom: (e, { previous: t, next: r }) => {
			let i = t ?? r;
			return !n || !i ? {
				...e,
				reveal: 0
			} : {
				...e,
				point: {
					...e.point,
					x: i.point.x,
					y: i.point.y
				},
				baseline: i.baseline
			};
		},
		exitTo: (e, { previous: t, next: n }) => {
			let r = t ?? n;
			return r ? {
				...e,
				point: {
					...e.point,
					x: r.point.x,
					y: r.point.y
				},
				baseline: r.baseline
			} : {
				...e,
				reveal: 0
			};
		},
		isActive: t.isActive,
		connected: !0,
		transition: t.transition,
		entrance: t.entrance,
		keepEntrance: (e, t) => ({
			...t,
			reveal: e.reveal
		}),
		entranceAfterHydration: t.entranceAfterHydration,
		onStart: () => {
			(e()?.length || n) && r.onStart(), e()?.length && (n = !0);
		},
		onEnd: () => {
			n && r.onEnd();
		}
	});
	s(() => t.hidden?.() ?? !1, (e) => {
		if (!e) return;
		let n = t.valueAxis?.() ?? "y";
		o.value = c.value.filter((e) => e.phase !== "exit" && e.value.baseline != null).map(({ value: e }) => ({
			...e,
			point: {
				...e.point,
				[n]: typeof e.baseline == "number" ? e.baseline : e.baseline[n]
			}
		}));
	}, { flush: "sync" });
	let u = ur(() => c.value.map((e) => e.value.baseline).filter((e) => typeof e == "object" && !!e));
	return {
		items: c,
		points: ur(() => c.value.map((e) => e.value.point)),
		baseline: a(() => {
			let e = c.value[0]?.value.baseline;
			return typeof e == "number" ? e : u.value;
		}),
		reveal: a(() => c.value.reduce((e, t) => Math.min(e, t.value.reveal), 1)),
		isAnimating: l
	};
}
// packages/ui-vue2/dist/lib/vendor/vccs/dist/es/animation/SweepClip.js
var fr = /* @__PURE__ */ T({
	props: {
		id: {
			type: String,
			required: !0
		},
		progress: {
			type: Number,
			required: !0
		},
		vertical: Boolean,
		x: {
			type: Number,
			required: !0
		},
		y: {
			type: Number,
			required: !0
		},
		width: {
			type: Number,
			required: !0
		},
		height: {
			type: Number,
			required: !0
		}
	},
	setup: (t) => () => e("clipPath", { id: t.id }, [e("rect", {
		x: t.x,
		y: t.y,
		width: t.width * (t.vertical ? 1 : t.progress),
		height: t.height * (t.vertical ? t.progress : 1)
	}, null)])
});
// packages/ui-vue2/dist/lib/vendor/vccs/dist/es/animation/ridingLabels.js
function pr(e) {
	if (e.progress != null && e.phase !== "update") return e.phase === "enter" ? e.progress : 1 - e.progress;
}
var mr = .3;
function hr(e, t, n) {
	if (t >= 1) return e;
	let r = [];
	return e.forEach((e, i) => {
		let a = n(e, i);
		if (a == null) return;
		let o = Math.max(Math.min(mr, 1 - a), 1e-6), s = Math.min(1, (t - a) / o);
		s > 0 && r.push(s < 1 ? {
			...e,
			opacity: Math.min(s, e.opacity ?? 1)
		} : e);
	}), r;
}
function gr(e, t, n) {
	return e == null ? void 0 : Math.min(1, Math.max(0, (e - t) / n));
}
function _r(e) {
	let { shares: t, total: n } = yr(e);
	return t.map((e) => e == null ? void 0 : n > 0 ? e / n : 0);
}
function vr(e) {
	return yr(e).total;
}
function yr(e) {
	let t = [], n = 0, r;
	for (let i of e) i.x == null || i.y == null ? t.push(void 0) : (r && (n += Math.hypot(i.x - r.x, i.y - r.y)), t.push(n), r = {
		x: i.x,
		y: i.y
	});
	return {
		shares: t,
		total: n
	};
}
// packages/ui-vue2/dist/lib/vendor/vccs/dist/es/cartesian/area/RenderArea.js
var br = /* @__PURE__ */ T({
	name: "Dots",
	props: {
		keys: {
			type: Array,
			default: () => []
		},
		indices: {
			type: Array,
			default: () => []
		},
		exiting: {
			type: Array,
			default: () => []
		},
		points: {
			type: Array,
			default: () => []
		}
	},
	setup(t) {
		let n = Ln.use(), { props: r, attrs: i, dotSlot: a, needClip: o, clipPathId: s } = Qn(), c = Mn(n);
		return () => {
			let { points: n } = t;
			if (!Gn(n, r.dot)) return null;
			let l = Kn(r.dot), u = typeof r.dot == "object" && r.dot !== null ? r.dot : {}, d = {
				fill: r.fill,
				"fill-opacity": r.fillOpacity,
				"stroke-width": r.strokeWidth,
				stroke: r.stroke
			};
			return e(q, {
				class: "v-charts-area-dots",
				"clip-path": o.value ? `url(#clipPath-${l ? "" : "dots-"}${s.value})` : void 0
			}, { default: () => [n?.map((n, r) => {
				let o = t.indices[r] ?? r, s = t.exiting[r], f = s ? {} : c(n, o), p = {
					...d,
					...i,
					r: 3,
					...u,
					cx: n.x,
					cy: n.y,
					class: "v-charts-area-dot",
					clipDot: l
				};
				return a ? e("g", E({
					key: t.keys[r],
					"pointer-events": s ? "none" : void 0
				}, f), [a(p)]) : e("g", E({
					key: t.keys[r],
					"pointer-events": s ? "none" : void 0
				}, f), [e(Et, p, null)]);
			})] });
		};
	}
}), xr = /* @__PURE__ */ T({
	name: "StaticArea",
	setup(t, { slots: n }) {
		let r = Ln.use(), { points: i, clipPathId: o, layout: s, attrs: c, areaData: l, props: u, needClip: d } = Qn(), p = Nn(r, () => i.value ?? []), m = H().offset, h = W(), g = a(() => s.value === "vertical" ? h.axis("yAxis", u.yAxisId).settings.value : h.axis("xAxis", u.xAxisId).settings.value), _ = dr(() => i.value, {
			key: (e, t) => {
				let n = g.value?.dataKey, r = n == null ? void 0 : J(e.payload, n);
				return r == null ? t : String(r);
			},
			baseline: () => l.value?.baseLine,
			hidden: () => !!u.hide,
			valueAxis: () => s.value === "vertical" ? "x" : "y",
			isActive: () => u.isAnimationActive !== !1,
			transition: () => u.transition,
			entrance: () => Je(vr(i.value ?? [])),
			onStart: () => r("animation-start"),
			onEnd: () => r("animation-end")
		}), v = _.points, y = _.baseline, b = a(() => s.value === "vertical" ? {
			start: m.value.top - 8,
			size: m.value.height + 16,
			vertical: !0
		} : {
			start: m.value.left - 8,
			size: m.value.width + 16,
			vertical: !1
		}), x = a(() => hr(_.items.value.map((e) => {
			let t = u.hide ? 1 - (e.progress ?? 1) : pr(e);
			return {
				...e.value.point,
				key: e.key,
				...t == null ? {} : { opacity: t }
			};
		}), _.reveal.value, (e) => gr(b.value.vertical ? e.y : e.x, b.value.start, b.value.size)));
		return () => {
			if (u.hide && !_.isAnimating.value) return null;
			let t = {
				...c,
				fill: u.fill,
				"fill-opacity": u.fillOpacity,
				height: m.value.height,
				width: m.value.width,
				"stroke-width": u.strokeWidth
			}, r = `animationClipPath-${o.value}`, i = l.value?.isRange, a = u.label || n.label, h = typeof u.label == "object" ? u.label : {};
			return e(f, null, [
				e("defs", null, [e(fr, {
					id: r,
					progress: _.reveal.value,
					vertical: s.value === "vertical",
					x: m.value.left - 8,
					y: m.value.top - 8,
					width: m.value.width + 16,
					height: m.value.height + 16
				}, null)]),
				e("g", { "clip-path": _.reveal.value < 1 ? `url(#${r})` : void 0 }, [v.value && v.value.length > 1 && e(q, E(p, { "clip-path": d.value ? `url(#clipPath-${o.value})` : void 0 }), { default: () => [
					e(We, E(t, {
						points: v.value,
						connectNulls: u.connectNulls,
						type: u.type,
						layout: s.value,
						baseLine: y.value,
						stroke: "none",
						class: "v-charts-area-area"
					}), null),
					u.stroke !== "none" && e(We, E(t, {
						layout: s.value,
						type: u.type,
						connectNulls: u.connectNulls,
						fill: "none",
						points: v.value,
						stroke: u.stroke,
						class: "v-charts-area-curve"
					}), null),
					u.stroke !== "none" && i && e(We, E(t, {
						class: "v-charts-area-curve",
						layout: s.value,
						type: u.type,
						connectNulls: u.connectNulls,
						fill: "none",
						points: typeof y.value == "number" ? [] : y.value,
						stroke: u.stroke
					}), null)
				] }), e(br, {
					points: v.value,
					keys: _.items.value.map((e) => e.key),
					indices: _.items.value.map((e) => e.value.index),
					exiting: _.items.value.map((e) => e.phase === "exit")
				}, null)]),
				a && e(Cn, E(h, {
					data: x.value,
					dataKey: u.dataKey
				}), { label: n.label })
			]);
		};
	}
}), Sr = /* @__PURE__ */ T({
	props: { isAnimationActive: {
		type: Boolean,
		default: !0
	} },
	setup(t, { slots: n }) {
		let r = C(), i = it(), a = mt(), o;
		return g(() => v(() => {
			let e = r.value;
			if (!e || !t.isAnimationActive || a || i.value === "reduce") return;
			let n = e.querySelector("circle"), s = n?.getAttribute("r");
			o = gt(0, 1, {
				duration: lt.feedback.duration,
				ease: lt.feedback.ease,
				onUpdate: (t) => {
					e.style.opacity = String(t), n && s && n.setAttribute("r", String(Number(s) * t));
				}
			}), e.style.opacity = "0", n && n.setAttribute("r", "0");
		})), d(() => o?.stop()), () => e("g", { ref: r }, [n.default?.()]);
	}
}), Cr = /* @__PURE__ */ T({
	name: "ActivePoints",
	props: {
		isAnimationActive: {
			type: Boolean,
			default: !0
		},
		points: {
			type: Array,
			required: !0
		},
		mainColor: {
			type: String,
			default: void 0
		},
		itemDataKey: {
			type: [
				String,
				Number,
				Function
			],
			required: !0
		},
		activeDot: {
			type: [Object, Boolean],
			required: !0
		}
	},
	slots: Object,
	setup(t, { slots: n }) {
		let r = ye();
		if (!r) throw Error("vccs: ActivePoints requires its series tooltip entry.");
		let i = W().tooltip.activeIndexFor(r);
		return () => {
			let r = i.value, a = r == null ? void 0 : t.points[r];
			if (r == null || a == null || t.activeDot === !1) return null;
			let o = {
				index: r,
				dataKey: t.itemDataKey,
				cx: a.x,
				cy: a.y,
				r: 4,
				fill: t.mainColor,
				"stroke-width": 2,
				stroke: "var(--v-charts-background, #fff)",
				payload: a.payload,
				value: a.value,
				...typeof t.activeDot == "object" ? t.activeDot : {}
			};
			return e(q, { class: "v-charts-active-dot" }, { default: () => [e(Sr, { isAnimationActive: t.isAnimationActive }, { default: () => [n.activeDot ? n.activeDot(o) : e(Et, o, null)] })] });
		};
	}
});
// packages/ui-vue2/dist/lib/vendor/vccs/dist/es/core/color.js
function wr(e, { stroke: t, fill: n }) {
	return (e === "area" || e === "line" || e === "radar") && t && t !== "none" ? t : n;
}
function Tr(e) {
	return typeof e == "object" && e && "fill" in e && typeof e.fill == "string" ? e.fill : void 0;
}
function Er({ cell: e, row: t, seriesFill: n, index: r }) {
	return Tr(e) ?? Tr(t) ?? n ?? On(r);
}
// packages/ui-vue2/dist/lib/vendor/vccs/dist/es/hooks/useSetupGraphicalItem.js
function Dr(e, t, n) {
	let r = Ze(() => e.data), i = a(() => [{
		inactive: e.hide,
		dataKey: e.dataKey,
		type: e.legendType,
		color: wr(t, e),
		value: U(e.name, e.dataKey),
		payload: {
			...e,
			data: r.value
		}
	}]), o = a(() => ({
		seriesId: An(e),
		data: r.value,
		dataKey: e.dataKey,
		stackId: Vn(e.stackId),
		hide: e.hide ?? !1,
		xAxisId: e.xAxisId ?? 0,
		yAxisId: e.yAxisId ?? 0,
		zAxisId: e.zAxisId,
		barSize: e.barSize,
		minPointSize: e.minPointSize,
		type: t,
		errorBars: n?.errorBars?.value
	}));
	return W().items.cartesian.register(o), W().legend.entries.register(i), n?.skipTooltip || Or(e, t, r), {
		data: r,
		settings: o
	};
}
function Or(e, t, n, r, i) {
	let o = a(() => ({
		dataDefinedOnItem: n.value,
		positions: r?.(),
		model: i,
		settings: {
			stroke: e.stroke,
			strokeWidth: e.strokeWidth,
			fill: e.fill,
			dataKey: e.dataKey,
			nameKey: void 0,
			name: U(e.name, e.dataKey),
			hide: e.hide,
			type: e.tooltipType,
			color: wr(t, e),
			unit: e.unit
		}
	}));
	return W().tooltip.entries.register(o), ie(o), o;
}
// packages/ui-vue2/dist/lib/vendor/vccs/dist/es/cartesian/GraphicalItemClipPath.js
var kr = /* @__PURE__ */ T({
	name: "GraphicalItemClipPath",
	props: {
		xAxisId: {
			type: [String, Number],
			default: 0
		},
		yAxisId: {
			type: [String, Number],
			default: 0
		},
		clipPathId: {
			type: String,
			required: !0
		}
	},
	setup(t) {
		let n = H().offset, { needClipX: r, needClipY: i, needClip: a } = Yn(() => t.xAxisId, () => t.yAxisId);
		return () => {
			if (!a.value) return null;
			let o = r.value, s = i.value, { left: c, top: l, width: u, height: d } = n.value;
			return e("clipPath", { id: `clipPath-${t.clipPathId}` }, [e("rect", {
				x: o ? c : c - u / 2,
				y: s ? l : l - d / 2,
				width: o ? u : u * 2,
				height: s ? d : d * 2
			}, null)]);
		};
	}
}), Ar = /* @__PURE__ */ T({
	name: "DotsClipPath",
	props: {
		clipPathId: {
			type: String,
			required: !0
		},
		dot: {
			type: [
				Boolean,
				Object,
				Function
			],
			default: void 0
		}
	},
	setup(t) {
		let n = H().offset;
		return () => {
			if (Kn(t.dot)) return null;
			let r = typeof t.dot == "object" && t.dot !== null ? t.dot : {}, i = "r" in r ? Number(r.r) : 3, a = "strokeWidth" in r ? Number(r.strokeWidth) : 2, o = i * 2 + a, { left: s, top: c, width: l, height: u } = n.value;
			return e("clipPath", { id: `clipPath-dots-${t.clipPathId}` }, [e("rect", {
				x: s - o / 2,
				y: c - o / 2,
				width: l + o,
				height: u + o
			}, null)]);
		};
	}
}), jr = /* @__PURE__ */ T({
	name: "AreaView",
	inheritAttrs: !1,
	props: {
		item: {
			type: Object,
			required: !0
		},
		data: {
			type: Object,
			required: !0
		},
		svgAttrs: {
			type: Object,
			required: !0
		}
	},
	slots: Object,
	setup(n, { slots: r }) {
		let a = n.item, o = n.svgAttrs, { shouldRender: s, areaData: c, needClip: l, clipPathId: u } = $n(i({
			...t(a),
			data: n.data
		}), o, r.dot), d = Nn(Ln.use(), () => c.value?.points ?? []), p = ht(), m = Be("graphical");
		return () => {
			if (!s.value) return null;
			let t = e(f, null, [e(q, {
				"data-slot": "series",
				class: ["v-charts-area", a.class]
			}, { default: () => [l.value && e("defs", null, [e(kr, {
				clipPathId: u.value,
				xAxisId: a.xAxisId,
				yAxisId: a.yAxisId
			}, null), e(Ar, {
				clipPathId: u.value,
				dot: a.dot
			}, null)]), e(xr, null, { label: r.label })] }), e(q, d, { default: () => [!a.hide && e(Cr, {
				points: c.value?.points ?? [],
				mainColor: wr("area", a),
				itemDataKey: a.dataKey,
				activeDot: a.activeDot,
				isAnimationActive: a.isAnimationActive
			}, { activeDot: r.activeDot })] })]);
			return p(t, m);
		};
	}
}), Mr = /* @__PURE__ */ Y(/* @__PURE__ */ T({
	name: "Area",
	emits: Ln.emits,
	props: zn,
	inheritAttrs: !1,
	slots: Object,
	setup(e, { attrs: t, slots: n, emit: r }) {
		let i = jn(e, ["fill", "stroke"]);
		Ln.provide(r);
		let { data: a } = Dr(i, "area"), o = L(jr);
		return () => b(o, {
			item: i,
			data: a,
			svgAttrs: t
		}, n);
	}
})), Nr = /* @__PURE__ */ Y(/* @__PURE__ */ T({
	name: "Label",
	props: jt,
	inheritAttrs: !1,
	slots: Object,
	setup(e, { attrs: t, slots: n }) {
		return () => {
			let { parentViewBox: r, "parent-view-box": i, index: a, ...o } = t;
			return b(_n, {
				...o,
				...e
			}, n);
		};
	}
}));
// packages/ui-vue2/dist/lib/vendor/vccs/dist/es/animation/useTickMotion.js
function Pr(e, t, n) {
	let r = Ue(), i = !1;
	g(() => {
		i = !0;
	});
	let a, o = (e) => {
		let [t, r] = n();
		return Math.min(Math.max(t, r), Math.max(Math.min(t, r), e));
	}, s = (e, t, n) => {
		let r = t?.(e.value), i = n?.(e.value);
		if (typeof r != "number" || !Number.isFinite(r) || typeof i != "number" || !Number.isFinite(i)) return {
			...e,
			opacity: 0
		};
		let a = r - i;
		return {
			...e,
			coordinate: o(e.coordinate + a),
			...typeof e.tickCoord == "number" ? { tickCoord: o(e.tickCoord + a) } : {},
			opacity: 0
		};
	}, c = (e, t, n) => e + (t - e) * n;
	return cr(() => e().map((e) => ({
		...e,
		opacity: 1
	})), {
		key: (e, t) => e.value == null ? t : String(e.value),
		interpolate: (e, t, n) => ({
			...t,
			coordinate: c(e.coordinate, t.coordinate, n),
			...typeof e.tickCoord == "number" && typeof t.tickCoord == "number" ? { tickCoord: c(e.tickCoord, t.tickCoord, n) } : {},
			opacity: Math.min(1, Math.max(0, c(e.opacity, t.opacity, n)))
		}),
		enterFrom: (e) => s(e, a, t()),
		exitTo: (e) => s(e, t(), a),
		connected: !0,
		followsSeries: !0,
		isActive: () => i && r.anyActive(),
		onStart: () => {
			a = t();
		}
	});
}
// packages/ui-vue2/dist/lib/vendor/vccs/dist/es/core/rectangle.js
function Fr(e) {
	return (e % 180 + 180) % 180;
}
function Ir({ width: e, height: t }, n = 0) {
	let r = Fr(n) * Math.PI / 180, i = Math.atan(t / e), a = r > i && r < Math.PI - i ? t / Math.sin(r) : e / Math.cos(r);
	return Math.abs(a);
}
// packages/ui-vue2/dist/lib/vendor/vccs/dist/es/utils/tick.js
function Lr(e, t) {
	return Rr(e, t + 1);
}
function Rr(e, t, n) {
	if (t < 1) return [];
	if (t === 1 && n === void 0) return e;
	let r = [];
	for (let i = 0; i < e.length; i += t) if (n === void 0 || n(e[i]) === !0) r.push(e[i]);
	else return;
	return r;
}
function zr(e, t, n) {
	return Ir({
		width: e.width + t.width,
		height: e.height + t.height
	}, n);
}
function Br(e, t, n) {
	let r = n === "width", { x: i, y: a, width: o, height: s } = e;
	return t === 1 ? {
		start: r ? i : a,
		end: r ? i + o : a + s
	} : {
		start: r ? i + o : a + s,
		end: r ? i : a
	};
}
// packages/ui-vue2/dist/lib/vendor/vccs/dist/es/utils/cartesian.js
function Vr(e, t, n, r, i) {
	let a = (r || []).slice(), { start: o, end: s } = t, c = 0, l = 1, u = o;
	for (; l <= a.length;) {
		let t = r?.[c];
		if (t === void 0) return Rr(r, l) ?? [];
		let a = c, d, f = () => (d === void 0 && (d = n(t, a)), d), p = t.coordinate, m = c === 0 || de(e, p, f, u, s);
		m || (c = 0, u = o, l += 1), m && (u = p + e * (f() / 2 + i), c += l);
	}
	return [];
}
// packages/ui-vue2/dist/lib/vendor/vccs/dist/es/cartesian/utils/get-ticks.js
function Hr(e, t, n, r, i) {
	let a = (r || []).slice(), o = a.length, { start: s } = t, { end: c } = t;
	for (let t = o - 1; t >= 0; t--) {
		let r = a[t], l, u = () => (l === void 0 && (l = n(r, t)), l);
		if (t === o - 1) {
			let n = e * (r.coordinate + e * u() / 2 - c);
			a[t] = r = {
				...r,
				tickCoord: n > 0 ? r.coordinate - n * e : r.coordinate
			};
		} else a[t] = r = {
			...r,
			tickCoord: r.coordinate
		};
		de(e, r.tickCoord, u, s, c) && (c = r.tickCoord - e * (u() / 2 + i), a[t] = {
			...r,
			isShow: !0
		});
	}
	return a;
}
function Ur(e, t, n, r, i, a) {
	let o = (r || []).slice(), s = o.length, { start: c, end: l } = t;
	if (a) {
		let t = r[s - 1], a = n(t, s - 1), u = e * (t.coordinate + e * a / 2 - l);
		o[s - 1] = t = {
			...t,
			tickCoord: u > 0 ? t.coordinate - u * e : t.coordinate
		}, de(e, t.tickCoord, () => a, c, l) && (l = t.tickCoord - e * (a / 2 + i), o[s - 1] = {
			...t,
			isShow: !0
		});
	}
	let u = a ? s - 1 : s;
	for (let t = 0; t < u; t++) {
		let r = o[t], a, s = () => (a === void 0 && (a = n(r, t)), a);
		if (t === 0) {
			let n = e * (r.coordinate - e * s() / 2 - c);
			o[t] = r = {
				...r,
				tickCoord: n < 0 ? r.coordinate - n * e : r.coordinate
			};
		} else o[t] = r = {
			...r,
			tickCoord: r.coordinate
		};
		de(e, r.tickCoord, s, c, l) && (c = r.tickCoord + e * (s() / 2 + i), o[t] = {
			...r,
			isShow: !0
		});
	}
	return o;
}
function Wr(e, t, n, r = !Ht()) {
	let { tick: i, ticks: a, viewBox: o, minTickGap: s, orientation: c, interval: l, tickFormatter: u, unit: d, angle: f } = e;
	if (!a || !a.length || !i) return [];
	if (R(l) || !r) return Lr(a, R(l) ? l : 0) ?? [];
	let p = [], m = c === "top" || c === "bottom" ? "width" : "height", h = d && m === "width" ? Zt(d, {
		fontSize: t,
		letterSpacing: n
	}, r) : {
		width: 0,
		height: 0
	}, g = (e, i) => {
		let a = typeof u == "function" ? u(e.value, i) : e.value;
		return m === "width" ? zr(Zt(a, {
			fontSize: t,
			letterSpacing: n
		}, r), h, f) : Zt(a, {
			fontSize: t,
			letterSpacing: n
		}, r)[m];
	}, _ = a.length >= 2 ? K(a[1].coordinate - a[0].coordinate) : 1, v = Br(o, _, m);
	return l === "equidistantPreserveStart" ? Vr(_, v, g, a, s) : (p = l === "preserveStart" || l === "preserveStartEnd" ? Ur(_, v, g, a, s, l === "preserveStartEnd") : Hr(_, v, g, a, s), p.filter((e) => e.isShow));
}
// packages/ui-vue2/dist/lib/vendor/vccs/dist/es/cartesian/cartesian-axis/CartesianAxis.js
var Gr = /* @__PURE__ */ Y(/* @__PURE__ */ T({
	name: "CartesianAxis",
	props: {
		x: {
			type: Number,
			default: 0
		},
		y: {
			type: Number,
			default: 0
		},
		width: {
			type: Number,
			default: 0
		},
		height: {
			type: Number,
			default: 0
		},
		unit: [String, Number],
		orientation: {
			type: String,
			default: "bottom"
		},
		viewBox: {
			type: Object,
			default: () => ({
				x: 0,
				y: 0,
				width: 0,
				height: 0
			})
		},
		tick: {
			type: [Boolean, Object],
			default: !0
		},
		axisLine: {
			type: [Boolean, Object],
			default: () => !0
		},
		tickLine: {
			type: [Boolean, Object],
			default: () => !0
		},
		mirror: {
			type: Boolean,
			default: !1
		},
		tickMargin: {
			type: Number,
			default: 2
		},
		hide: Boolean,
		label: null,
		minTickGap: {
			type: Number,
			default: 5
		},
		ticks: {
			type: Array,
			default: () => []
		},
		tickSize: {
			type: Number,
			default: 6
		},
		tickFormatter: Function,
		interval: {
			type: [String, Number],
			default: "preserveEnd"
		},
		angle: Number,
		scale: { type: [Function] },
		stroke: {
			type: String,
			default: "var(--v-charts-axis, #666)"
		},
		tickTextProps: {
			type: Object,
			default: void 0
		}
	},
	setup(t, { slots: n }) {
		let r = at(), i = o({
			fontSize: "",
			letterSpacing: ""
		}), s = (e) => {
			let { x: n, y: r, width: i, height: a, orientation: o, tickSize: s, mirror: c, tickMargin: l } = t, u, d, f, p, m, h, g = c ? -1 : 1, _ = e.tickSize || s, v = R(e.tickCoord) ? e.tickCoord : e.coordinate;
			switch (o) {
				case "top":
					u = d = e.coordinate, p = r + +!c * a, f = p - g * _, h = f - g * l, m = v;
					break;
				case "left":
					f = p = e.coordinate, d = n + +!c * i, u = d - g * _, m = u - g * l, h = v;
					break;
				case "right":
					f = p = e.coordinate, d = n + +c * i, u = d + g * _, m = u + g * l, h = v;
					break;
				default: u = d = e.coordinate, p = r + +c * a, f = p + g * _, h = f + g * l, m = v;
			}
			return {
				line: {
					x1: u,
					y1: f,
					x2: d,
					y2: p
				},
				tick: {
					x: m,
					y: h
				}
			};
		}, c = () => {
			let { orientation: e, mirror: n } = t, r;
			switch (e) {
				case "left":
					r = n ? "start" : "end";
					break;
				case "right":
					r = n ? "end" : "start";
					break;
				default: r = "middle";
			}
			return r;
		}, l = () => {
			let { orientation: e, mirror: n } = t;
			switch (e) {
				case "left":
				case "right": return "middle";
				case "top": return n ? "start" : "end";
				default: return n ? "end" : "start";
			}
		}, u = () => {
			let { x: n, y: r, width: i, height: a, orientation: o, mirror: s, axisLine: c } = t, l = {
				...B(t, !1),
				...B(c, !1),
				fill: "none",
				x1: 0,
				y1: 0,
				x2: 0,
				y2: 0
			};
			if (o === "top" || o === "bottom") {
				let e = +(o === "top" && !s || o === "bottom" && s);
				l = {
					...l,
					x1: n,
					y1: r + e * a,
					x2: n + i,
					y2: r + e * a
				};
			} else {
				let e = +(o === "left" && !s || o === "right" && s);
				l = {
					...l,
					x1: n + e * i,
					y1: r,
					x2: n + e * i,
					y2: r + a
				};
			}
			return e("line", E(l, { class: ["v-charts-cartesian-axis-line", k(c, "class")] }), null);
		};
		function d(t, n) {
			let r = ["v-charts-cartesian-axis-tick-value", t.class];
			return e(gn, E(t, {
				class: r,
				value: n
			}), null);
		}
		let f = a(() => Wr({
			...t,
			angle: t.angle ?? 0
		}, i.fontSize, i.letterSpacing, r.value)), { items: p } = Pr(() => t.hide ? [] : f.value, () => t.scale, () => t.orientation === "left" || t.orientation === "right" ? [t.y, t.y + t.height] : [t.x, t.x + t.width]);
		function m() {
			let { tickLine: r, stroke: i, tick: a, tickFormatter: o, unit: u } = t, f = p.value, m = c(), h = l(), g = B(t, !1), _ = B(a, !1), v = {
				...g,
				fill: "none",
				...B(r, !1)
			}, y = f.map(({ key: i, value: c }, l) => {
				let { line: p, tick: y } = s(c), b = {
					textAnchor: m,
					verticalAnchor: h,
					...g,
					stroke: "none",
					fill: "var(--v-charts-text, #666)",
					..._,
					...y,
					index: l,
					payload: c,
					visibleTicksCount: f.length,
					tickFormatter: o,
					...t.tickTextProps
				};
				return e(q, {
					class: "v-charts-cartesian-axis-tick",
					key: i,
					opacity: c.opacity < 1 ? c.opacity : void 0
				}, { default: () => [r && e("line", E(v, p, { class: ["v-charts-cartesian-axis-tick-line", k(r, "class")] }), null), a && (n.tick ? n.tick({
					...b,
					value: c.value
				}) : d(b, `${typeof o == "function" ? o(c.value, l) : c.value}${u || ""}`))] });
			});
			return y.length > 0 ? e("g", { class: "v-charts-cartesian-axis-ticks" }, [y]) : null;
		}
		let h = () => {
			let { label: n, x: r, y: i, width: a, height: o } = t;
			if (!n) return null;
			let s = {
				x: r,
				y: i,
				width: a,
				height: o
			};
			return typeof n == "string" || typeof n == "number" ? e(Nr, {
				value: n,
				viewBox: s
			}, null) : typeof n == "object" ? e(Nr, E(n, { viewBox: s }), null) : null;
		};
		return () => {
			let { axisLine: n, width: r, height: a, hide: o } = t;
			return o || r != null && r <= 0 || a != null && a <= 0 ? null : e(q, {
				class: ["v-charts-cartesian-axis"],
				ref: (e) => {
					let t = e instanceof Element ? e : e?.$el;
					if (t instanceof Element && !i.fontSize) {
						let e = t.getElementsByClassName("v-charts-cartesian-axis-tick-value")[0];
						if (e) {
							let t = window.getComputedStyle(e).fontSize, n = window.getComputedStyle(e).letterSpacing;
							(t !== i.fontSize || n !== i.letterSpacing) && (i.fontSize = window.getComputedStyle(e).fontSize, i.letterSpacing = window.getComputedStyle(e).letterSpacing);
						}
					}
				}
			}, { default: () => [
				n && u(),
				m(),
				h()
			] });
		};
	}
})), Kr = {
	type: { type: String },
	allowDataOverflow: {
		type: Boolean,
		default: !1
	},
	allowDecimals: {
		type: Boolean,
		default: !0
	},
	allowDuplicatedCategory: {
		type: Boolean,
		default: !0
	},
	includeHidden: {
		type: Boolean,
		default: !1
	},
	hide: {
		type: Boolean,
		default: !1
	},
	mirror: {
		type: Boolean,
		default: !1
	},
	reversed: {
		type: Boolean,
		default: !1
	},
	scale: {
		type: [String, Function],
		default: "auto"
	},
	tickCount: {
		type: Number,
		default: 5
	},
	dataKey: { type: [
		String,
		Number,
		Function
	] },
	domain: { type: [Array, Function] },
	axisLine: {
		type: [Boolean, Object],
		default: !0
	},
	tickLine: {
		type: [Boolean, Object],
		default: !0
	},
	tick: {
		type: [Boolean, Object],
		default: !0
	},
	ticks: { type: Array },
	interval: {
		type: [String, Number],
		default: "preserveEnd"
	},
	unit: String,
	name: String,
	angle: {
		type: Number,
		default: 0
	},
	label: { type: [
		String,
		Number,
		Object
	] },
	stroke: {
		type: String,
		default: "var(--v-charts-axis, #666)"
	},
	tickSize: {
		type: Number,
		default: 6
	},
	tickMargin: {
		type: Number,
		default: 2
	},
	minTickGap: {
		type: Number,
		default: 5
	},
	tickFormatter: Function
}, qr = /* @__PURE__ */ T({
	props: {
		xAxisId: {
			type: [String, Number],
			default: 0
		},
		ticks: Array
	},
	inheritAttrs: !1,
	setup(t, { attrs: n, slots: r }) {
		let i = W(), o = "xAxis", s = a(() => i.axis(o, t.xAxisId).scale.value), c = a(() => i.axis("xAxis", t.xAxisId).size.value), l = a(() => i.axis("xAxis", t.xAxisId).position.value), u = a(() => i.axis(o, t.xAxisId).ticks.value), d = a(() => i.axisViewBox.value);
		return () => {
			let { ticks: i, ...a } = t;
			return c.value == null || l.value == null ? null : e(Gr, E(a, n, {
				viewBox: d.value,
				scale: s.value,
				x: l.value?.x,
				y: l.value?.y,
				width: c.value?.width,
				height: c.value?.height,
				ticks: u.value,
				"data-slot": "x-axis",
				class: "v-charts-x-axis"
			}), r.tick ? { tick: r.tick } : void 0);
		};
	}
}), Jr = /* @__PURE__ */ Y(/* @__PURE__ */ T({
	name: "XAxis",
	props: {
		...Kr,
		xAxisId: {
			type: [String, Number],
			default: 0
		},
		height: {
			type: Number,
			default: Ye.height
		},
		orientation: {
			type: String,
			default: Ye.orientation
		},
		padding: {
			type: [String, Object],
			default: () => ({
				left: 0,
				right: 0
			})
		},
		type: {
			...Kr.type,
			default: Ye.type
		}
	},
	inheritAttrs: !1,
	slots: Object,
	setup(t, { attrs: n, slots: r }) {
		let i = a(() => ({
			...t,
			id: t.xAxisId
		}));
		W().axes.xAxis.register(i);
		let o = L(qr);
		return () => e(o, E(t, n), r);
	}
}));
// packages/ui-vue2/dist/lib/vendor/vccs/dist/es/utils/YAxisUtils.js
function Yr({ ticks: e, label: t, labelGapWithTick: n = 5, tickSize: r = 0, tickMargin: i = 0 }) {
	let a = 0;
	if (e) {
		Array.from(e).forEach((e) => {
			if (e) {
				let t = e.getBoundingClientRect();
				t.width > a && (a = t.width);
			}
		});
		let o = t ? t.getBoundingClientRect().width : 0, s = (r ?? 0) + (i ?? 0), c = a + s + o + (t ? n : 0);
		return Math.round(c);
	}
	return 0;
}
// packages/ui-vue2/dist/lib/vendor/vccs/dist/es/cartesian/axis/YAxis.js
var Xr = /* @__PURE__ */ T({
	props: { yAxisId: {
		type: [String, Number],
		default: 0
	} },
	inheritAttrs: !1,
	emits: ["measure-width"],
	setup(t, { attrs: n, slots: r, emit: i }) {
		let o = W(), c = at(), l = "yAxis", u = a(() => o.axis(l, t.yAxisId).scale.value), d = a(() => o.axis("yAxis", t.yAxisId).size.value), f = a(() => o.axis("yAxis", t.yAxisId).position.value), p = a(() => o.axis(l, t.yAxisId).ticks.value), m = a(() => o.axisViewBox.value), h = a(() => !o.dataRange.state.value.chartData?.length), g = C(null), _ = () => n.width === "auto", y = () => {
			let e = g.value?.$el;
			return e instanceof Element ? Yr({
				ticks: e.getElementsByClassName("v-charts-cartesian-axis-tick-value"),
				label: e.getElementsByClassName("v-charts-label")[0],
				labelGapWithTick: 5,
				tickSize: typeof n.tickSize == "number" ? n.tickSize : 6,
				tickMargin: typeof n.tickMargin == "number" ? n.tickMargin : 2
			}) : void 0;
		};
		s(h, (e) => {
			e === !1 && _() && i("measure-width", 60);
		});
		let b = () => {
			if (!c.value || !_() || d.value == null) return;
			let e = n.label;
			if (typeof e == "function" || w(e)) return;
			let t = y();
			t != null && Math.round(d.value.width) !== Math.round(t) && i("measure-width", t);
		};
		return s([
			c,
			d,
			p,
			() => n.label
		], () => {
			v(b);
		}, {
			flush: "post",
			immediate: !0
		}), () => {
			let { ...i } = t;
			return d.value == null || f.value == null ? null : e(Gr, E(i, n, {
				viewBox: m.value,
				scale: u.value,
				x: f.value?.x,
				y: f.value?.y,
				width: d.value?.width,
				height: d.value?.height,
				ticks: p.value,
				tickTextProps: _() ? { width: void 0 } : { width: d.value?.width },
				"data-slot": "y-axis",
				class: "v-charts-y-axis",
				ref: g
			}), { tick: r.tick });
		};
	}
}), Zr = /* @__PURE__ */ Y(/* @__PURE__ */ T({
	name: "YAxis",
	props: {
		...Kr,
		yAxisId: {
			type: [String, Number],
			default: 0
		},
		width: {
			type: [Number, String],
			default: ze.width
		},
		orientation: {
			type: String,
			default: ze.orientation
		},
		padding: {
			type: [String, Object],
			default: () => ({
				top: 0,
				bottom: 0
			})
		},
		type: {
			...Kr.type,
			default: ze.type
		}
	},
	inheritAttrs: !1,
	slots: Object,
	setup(t, { attrs: n, slots: r }) {
		let i = m();
		function o(e) {
			let n = i.value?.id === xe(t.yAxisId) ? i.value : void 0;
			if (n?.width === e) return;
			let r = n?.history ?? [];
			r.length === 3 && r[0] === r[2] && e === r[1] && Math.abs(e - r[0]) <= 1 || (i.value = {
				id: xe(t.yAxisId),
				width: e,
				history: [...r, e].slice(-3)
			});
		}
		let s = a(() => ({
			...t,
			id: t.yAxisId,
			width: t.width === "auto" && i.value?.id === xe(t.yAxisId) ? i.value.width : t.width
		}));
		W().axes.yAxis.register(s);
		let c = L(Xr);
		return () => e(c, E(t, n, { "onMeasure-width": o }), r);
	}
})), Qr = /* @__PURE__ */ Y(/* @__PURE__ */ T({
	name: "Cell",
	inheritAttrs: !1,
	setup() {
		return () => null;
	}
})), $r = {
	class: G,
	barSize: { type: [String, Number] },
	data: {
		type: Array,
		default: void 0
	},
	dataKey: {
		type: [
			String,
			Number,
			Function
		],
		required: !0
	},
	fill: {
		type: String,
		default: void 0
	},
	stroke: {
		type: String,
		default: void 0
	},
	strokeWidth: {
		type: Number,
		default: void 0
	},
	unit: {
		type: [String, Number],
		default: void 0
	},
	name: { type: [String, Number] },
	tooltipType: {
		type: String,
		default: void 0
	},
	legendType: {
		type: String,
		default: "rect"
	},
	minPointSize: {
		type: [Number, Function],
		default: 0
	},
	maxBarSize: { type: Number },
	hide: {
		type: Boolean,
		default: !1
	},
	background: {
		type: [Boolean, Object],
		default: !1
	},
	radius: {
		type: [Number, Array],
		default: void 0
	},
	isAnimationActive: {
		type: Boolean,
		default: void 0
	},
	activeBar: {
		type: [
			Object,
			Boolean,
			Function
		],
		default: !1
	},
	activeIndex: {
		type: Number,
		default: void 0
	},
	stackId: {
		type: [String, Number],
		default: void 0
	},
	xAxisId: {
		type: [String, Number],
		default: 0
	},
	yAxisId: {
		type: [String, Number],
		default: 0
	},
	transition: {
		type: Object,
		default: void 0
	},
	label: {
		type: [Boolean, Object],
		default: !1
	}
};
// packages/ui-vue2/dist/lib/vendor/es-toolkit/dist/util/invariant.js
function ei(e, t) {
	if (!e) throw typeof t == "string" ? Error(t) : t;
}
// packages/ui-vue2/dist/lib/vendor/vccs/dist/es/core/bar.js
function ti(e, t = 0) {
	return (n, r) => {
		if (R(e)) return e;
		let i = R(n) || P(n);
		return i ? e(n, r) : (ei(i, `minPointSize callback function received a value with type of ${typeof n}. Currently only numbers or null/undefined are supported.`), t);
	};
}
var ni = 0;
function ri({ layout: e, barSettings: { dataKey: t, minPointSize: n }, pos: r, bandSize: i, xAxis: a, yAxis: o, xAxisTicks: s, yAxisTicks: c, stackedData: l, displayedData: u, offset: d }) {
	let f = r.size;
	if (f == null) return;
	let p = {
		x: d.left,
		y: d.top,
		width: d.width,
		height: d.height
	}, m = e === "horizontal" ? o : a, h = l ? m.scale.domain() : null, g = Un({ numericAxis: m }), _ = m.scale(g);
	return u.map((u, m) => {
		let v = u, y, b, x, S, C, w;
		if (l) y = Bn(l[m], h);
		else {
			let e = F(v, t);
			y = Array.isArray(e) ? e : [g, e];
		}
		let T = ti(n ?? ni, ni)(y[1], m);
		if (e === "horizontal") {
			let [e, t] = [o.scale(y[0]), o.scale(y[1])];
			b = Wn({
				axis: a,
				ticks: s,
				bandSize: i,
				offset: r.offset,
				entry: v,
				index: m
			}), x = t ?? e, S = f;
			let n = e - t;
			if (C = Ve(n) ? 0 : n, w = {
				x: b,
				y: d.top,
				width: S,
				height: d.height
			}, Math.abs(T) > 0 && Math.abs(C) < Math.abs(T)) {
				let e = K(C || T) * (Math.abs(T) - Math.abs(C));
				x -= e, C += e;
			}
		} else {
			let [e, t] = [a.scale(y[0]), a.scale(y[1])];
			if (b = e, x = Wn({
				axis: o,
				ticks: c,
				bandSize: i,
				offset: r.offset,
				entry: v,
				index: m
			}), S = t - e, C = f, w = {
				x: d.left,
				y: x,
				width: d.width,
				height: C
			}, Math.abs(T) > 0 && Math.abs(S) < Math.abs(T)) {
				let e = K(S || T) * (Math.abs(T) - Math.abs(S));
				S += e;
			}
		}
		return {
			x: b,
			y: x,
			width: S,
			height: C,
			stackedBarStart: _ ?? 0,
			value: l ? [y[0], y[1]] : y[1],
			payload: v,
			background: w,
			tooltipPosition: {
				x: (b ?? 0) + S / 2,
				y: (x ?? 0) + C / 2
			},
			parentViewBox: p
		};
	});
}
// packages/ui-vue2/dist/lib/vendor/vccs/dist/es/core/barSizing.js
function ii(e, t, n) {
	let r = n ?? e;
	return P(r) ? void 0 : we(r, t, 0);
}
function ai(e, t, n) {
	let r = Object.create(null), i = e.filter((e) => e.stackId != null), a = e.filter((e) => e.stackId == null), o = i.reduce((e, t) => (e[t.stackId] || (e[t.stackId] = []), e[t.stackId].push(t), e), r), s = Object.entries(o).map(([e, r]) => ({
		stackId: e,
		dataKeys: r.flatMap((e) => e.dataKey == null ? [] : [e.dataKey]),
		barSize: ii(t, n, r[0].barSize)
	})), c = a.map((e) => ({
		stackId: void 0,
		dataKeys: e.dataKey == null ? [] : [e.dataKey],
		barSize: ii(t, n, e.barSize)
	}));
	return [...s, ...c];
}
function oi(e, t, n, r, i) {
	let a = r.length;
	if (a < 1) return null;
	let o = we(e, n, 0, !0), s, c = [];
	if (r[0].barSize === +r[0].barSize) {
		let e = !1, t = n / a, i = r.reduce((e, t) => e + t.barSize || 0, 0);
		i += (a - 1) * o, i >= n && (i -= (a - 1) * o, o = 0), i >= n && t > 0 && (e = !0, t *= .9, i = a * t);
		let l = {
			offset: ((n - i) / 2 | 0) - o,
			size: 0
		};
		s = r.reduce((n, r) => {
			let i = {
				stackId: r.stackId,
				dataKeys: r.dataKeys,
				position: {
					offset: l.offset + l.size + o,
					size: e ? t : r.barSize
				}
			}, a = [...n, i];
			return l = a[a.length - 1].position, a;
		}, c);
	} else {
		let e = we(t, n, 0, !0);
		n - 2 * e - (a - 1) * o <= 0 && (o = 0);
		let l = (n - 2 * e - (a - 1) * o) / a;
		l > 1 && (l >>= 0);
		let u = i != null && i === +i ? Math.min(l, i) : l;
		s = r.reduce((t, n, r) => [...t, {
			stackId: n.stackId,
			dataKeys: n.dataKeys,
			position: {
				offset: e + (l + o) * r + (l - u) / 2,
				size: u
			}
		}], c);
	}
	return s;
}
function si(e, t, n, r, i, a, o) {
	let s = oi(n, r, i === a ? a : i, e, o ?? t);
	return i !== a && s != null && (s = s.map((e) => ({
		...e,
		position: {
			...e.position,
			offset: e.position.offset - i / 2
		}
	}))), s;
}
function ci(e, t) {
	if (!e || t?.dataKey == null) return;
	let { stackId: n } = t, r = e[n];
	if (!r) return;
	let { stackedData: i } = r;
	if (i) return i.find((e) => e.key === t.dataKey);
}
// packages/ui-vue2/dist/lib/vendor/vccs/dist/es/cartesian/bar/hooks/useBar.js
var li = Symbol("v-charts-bar-context");
function ui(e) {
	return D(li, e), e;
}
function di(e) {
	let t = S(li, e);
	if (t === void 0) throw Error("vccs: useBarContext requires its provider.");
	return t;
}
function fi(e, t, n, r) {
	let i = W(), o = H().layout, { needClip: s } = Yn(() => e.xAxisId, () => e.yAxisId), c = a(() => i.axis("xAxis", e.xAxisId)), l = a(() => i.axis("yAxis", e.yAxisId)), u = a(() => o.value === "horizontal" ? c.value : l.value), d = a(() => o.value === "horizontal" ? l.value : c.value), f = a(() => i.items.cartesian.entries.value.filter((t) => t.type === "bar" && !t.hide && (o.value === "horizontal" ? N(t.xAxisId, e.xAxisId) : N(t.yAxisId, e.yAxisId)))), p = a(() => ai(f.value, i.options.value.barSize, o.value === "horizontal" ? u.value.size.value.width : u.value.size.value.height)), h = a(() => u.value.bandSize.value), g = a(() => u.value.barBandSize.value ?? e.maxBarSize ?? i.options.value.maxBarSize ?? 0), _ = a(() => si(p.value, i.options.value.maxBarSize, i.options.value.barGap, i.options.value.barCategoryGap, g.value, h.value, e.maxBarSize)), v = a(() => _.value?.find((n) => n.stackId === t.value.stackId && n.dataKeys.includes(e.dataKey))?.position), y = a(() => ci(d.value.stackGroups.value, t.value)), b = a(() => {
		let n = c.value.withScale.value, r = l.value.withScale.value, a = c.value.graphicalTicks.value, s = l.value.graphicalTicks.value, u = v.value, d = i.dataRange.displayedData(e), f = o.value;
		if (u && n && r && a && s && d && (f === "horizontal" || f === "vertical")) return ri({
			layout: f,
			barSettings: t.value,
			pos: u,
			bandSize: h.value,
			xAxis: n,
			yAxis: r,
			xAxisTicks: a,
			yAxisTicks: s,
			stackedData: y.value,
			displayedData: d,
			offset: i.offset.value
		});
	}), x = a(() => v.value && h.value ? {
		offset: v.value.offset,
		size: h.value
	} : void 0), S = a(() => o.value === "vertical" || o.value === "horizontal"), C = nt("v-charts-bar"), w = m([]), T = m([]);
	return ui({
		clipPathId: C,
		layout: o,
		props: e,
		data: b,
		shapeSlot: n,
		activeBarSlot: r,
		cellProps: w,
		band: x,
		drawn: T
	}), {
		shouldRender: S,
		needClip: s,
		clipPathId: C,
		barData: b,
		cellProps: w,
		drawn: T
	};
}
// packages/ui-vue2/dist/lib/vendor/vccs/dist/es/cartesian/bar/components/BarBackground.js
var pi = /* @__PURE__ */ T({
	name: "BarBackground",
	inheritAttrs: !1,
	setup(t, { attrs: n }) {
		let { props: r, data: i } = di();
		return () => {
			let t = i.value, n = r.background;
			return !n || !t ? null : e(f, null, [t.map((t, r) => {
				let { value: i, background: a, tooltipPosition: o, ...s } = t;
				if (!a) return null;
				let c = typeof n == "object" ? n : {}, l = {
					option: n,
					...s,
					fill: "var(--v-charts-muted, #eee)",
					...a,
					...c
				};
				return e(q, { key: `background-bar-${r}` }, { default: () => [e(st, l, null)] });
			})]);
		};
	}
});
// packages/ui-vue2/dist/lib/vendor/vccs/dist/es/utils/data-utils.js
function Z(e, t, n) {
	return e === t ? t : R(e) && R(t) ? e + n * (t - e) : t;
}
// packages/ui-vue2/dist/lib/vendor/vccs/dist/es/events/delegateItemEvents.js
function mi(e, t = !1) {
	let n = e.currentTarget, r = e.target;
	if (!(n instanceof Element) || !(r instanceof Element)) return;
	let i = r.closest("[data-v-charts-item-index]");
	if (!i || !n.contains(i) || t && r !== i) return;
	let a = Number(i.getAttribute("data-v-charts-item-index"));
	return Number.isInteger(a) && a >= 0 ? a : void 0;
}
function hi(e, t) {
	function n(n, r) {
		let i = mi(r, n !== "click"), a = i == null ? void 0 : e(i);
		a !== void 0 && i !== void 0 && t[n](a, i, r);
	}
	return {
		onClick: (e) => n("click", e),
		onMouseenterCapture: (e) => n("mouseenter", e),
		onMouseleaveCapture: (e) => n("mouseleave", e)
	};
}
// packages/ui-vue2/dist/lib/vendor/vccs/dist/es/cartesian/bar/components/BarRectangles.js
var gi = /* @__PURE__ */ T({
	name: "BarRectangles",
	inheritAttrs: !1,
	setup() {
		let t = Fn.use(), n = W().tooltip, r = ye();
		if (!r) throw Error("vccs: Bar requires its tooltip entry.");
		let i = n.activeIndexFor(r), { props: o, data: c, layout: l, shapeSlot: u, activeBarSlot: d, cellProps: f, band: p, drawn: m } = di(), h = W(), g = a(() => l.value === "vertical" ? h.axis("yAxis", o.yAxisId).settings.value : h.axis("xAxis", o.xAxisId).settings.value), _ = (e) => {
			let t = l.value === "vertical" ? e.y : e.x;
			return p.value && t != null ? {
				start: t - p.value.offset,
				size: p.value.size
			} : void 0;
		}, v = (e) => l.value === "vertical" ? {
			...e,
			x: e.stackedBarStart,
			width: 0
		} : {
			...e,
			y: e.stackedBarStart,
			height: 0
		}, y = ({ previous: e, next: t }) => {
			let n = e?.band && e.band.start + e.band.size, r = t?.band?.start;
			return n == null ? r : r == null ? n : (n + r) / 2;
		}, b = !1, x = ({ bar: e, band: t }) => {
			if (!b || !t || o.stackId != null) return;
			let [n, r] = l.value === "vertical" ? [e.y ?? 0, e.height ?? 0] : [e.x ?? 0, e.width ?? 0];
			return n + r / 2 < t.start + t.size / 2 ? t.start : t.start + t.size;
		}, S = (e, t) => {
			let { bar: n, index: r } = e, i = y(t) ?? x(e);
			return i == null ? {
				index: r,
				bar: v(n)
			} : {
				index: r,
				bar: l.value === "vertical" ? {
					...n,
					y: i,
					height: 0
				} : {
					...n,
					x: i,
					width: 0
				},
				band: {
					start: i,
					size: 0
				},
				opacity: 0
			};
		}, { items: C } = cr(() => o.hide ? [] : c.value?.map((e, t) => ({
			bar: e,
			index: t,
			band: _(e)
		})), {
			key: ({ bar: e, index: t }) => {
				let n = g.value?.dataKey, r = n == null ? void 0 : J(e.payload, n);
				return r == null ? t : String(r);
			},
			interpolate: ({ bar: e, band: t, opacity: n = 1 }, { bar: r, index: i, band: a, opacity: o = 1 }, s) => ({
				index: i,
				opacity: Z(n, o, s),
				band: t && a && {
					start: Z(t.start, a.start, s),
					size: Z(t.size, a.size, s)
				},
				bar: {
					...r,
					x: Z(e.x ?? 0, r.x ?? 0, s),
					y: Z(e.y ?? 0, r.y ?? 0, s),
					width: Z(e.width ?? 0, r.width ?? 0, s),
					height: Z(e.height ?? 0, r.height ?? 0, s)
				}
			}),
			enterFrom: S,
			exitTo: S,
			connected: !0,
			isActive: () => o.isAnimationActive !== !1,
			transition: () => o.transition,
			onStart: () => {
				b = !0, t("animation-start");
			},
			onEnd: () => t("animation-end")
		});
		s(C, (e) => {
			m.value = e.map(({ key: e, value: t }) => ({
				...t,
				key: e
			}));
		}, {
			immediate: !0,
			flush: "sync"
		});
		let w = (e, t, i) => {
			let a = {
				configuration: r.value,
				index: i,
				coordinate: {
					x: t.tooltipPosition.x,
					y: t.tooltipPosition.y
				}
			};
			e === "hover" ? n.activate("hover", {
				...a,
				type: "item"
			}) : n.activate("click", {
				...a,
				type: "item"
			});
		}, T = hi((e) => C.value[e]?.value, {
			click: ({ bar: e, index: n }, r, i) => {
				w("click", e, n), t("click", e, n, i);
			},
			mouseenter: ({ bar: e, index: n }, r, i) => {
				w("hover", e, n), t("mouseenter", e, n, i);
			},
			mouseleave: ({ bar: e, index: r }, i, a) => {
				n.clear("hover", "item"), t("mouseleave", e, r, a);
			}
		});
		return () => {
			let t = B(o, !1);
			delete t?.class;
			let n = u || d ? void 0 : vt(t), r = o.activeBar !== !1 || o.activeIndex != null || !!d;
			return e("g", T, [C.value.map(({ key: a, value: { bar: s, index: c, opacity: l }, phase: p }, m) => {
				let h = p !== "exit" && r && c === i.value, g = h && typeof o.activeBar == "object" ? o.activeBar : {}, _ = J(s.payload, "fill"), v = h && d ? d : u, y;
				if (n) y = pt({
					...n,
					..._ ? { fill: _ } : {},
					...vt(f.value?.[c]),
					...vt(g)
				}, s.x, s.y, s.width, s.height, g.radius ?? o.radius);
				else {
					let n = {
						...t,
						..._ ? { fill: _ } : {},
						...s,
						...f.value?.[c] ?? {},
						...g,
						isActive: h,
						index: c,
						dataKey: o.dataKey
					}, { x: r, y: i, width: a, height: l } = n, u = v && typeof r == "number" && typeof i == "number" && typeof a == "number" && typeof l == "number" && Number.isFinite(r) && Number.isFinite(i) && Number.isFinite(a) && Number.isFinite(l) && a !== 0 && l !== 0 ? {
						...n,
						x: r,
						y: i,
						width: a,
						height: l,
						fill: typeof n.fill == "string" ? n.fill : void 0
					} : void 0;
					y = v ? u ? v(u) : null : e(st, n, null);
				}
				return e("g", {
					key: a,
					class: "v-charts-layer v-charts-bar-rectangle",
					"data-v-charts-item-index": m,
					opacity: l != null && l < 1 ? l : void 0
				}, [y]);
			})]);
		};
	}
}), _i = Symbol("v-charts-error-bar-context");
function vi(e) {
	return D(_i, e), e;
}
var yi = Symbol("v-charts-error-bar-registry");
function bi(e) {
	return D(yi, e), e;
}
function xi() {
	let e = m([]);
	return {
		errorBars: e,
		register(t) {
			e.value = [...e.value, t];
		},
		unregister(t) {
			e.value = e.value.filter((e) => e !== t);
		}
	};
}
// packages/ui-vue2/dist/lib/vendor/vccs/dist/es/utils/cell.js
function Si(e) {
	let t = [];
	for (let n of e) n.type === Qr ? t.push(n.props ?? {}) : n.type === f && Array.isArray(n.children) && t.push(...Si(n.children));
	return t;
}
function Ci(e) {
	let t = [];
	for (let n of e) n.type !== Qr && (n.type === f && Array.isArray(n.children) ? t.push(...Ci(n.children)) : t.push(n));
	return t;
}
function wi(e, t) {
	let n = e.value;
	n.length === t.length && t.every((e, t) => {
		let r = n[t], i = Object.keys(e);
		return i.length === Object.keys(r).length && i.every((t) => Object.is(e[t], r[t]));
	}) || (e.value = t);
}
// packages/ui-vue2/dist/lib/vendor/vccs/dist/es/cartesian/bar/Bar.js
var Ti = (e, t) => {
	if (typeof e != "object" || !e || !("x" in e) || !("y" in e) || !("value" in e) || e.x != null && typeof e.x != "number" || e.y != null && typeof e.y != "number") throw Error("vccs: ErrorBar requires Bar geometry.");
	let n = Array.isArray(e.value) ? e.value[1] : e.value;
	return {
		x: e.x,
		y: e.y,
		value: n,
		errorVal: J("payload" in e ? e.payload ?? e : e, t)
	};
}, Ei = /* @__PURE__ */ T({
	name: "BarView",
	inheritAttrs: !1,
	props: {
		item: {
			type: Object,
			required: !0
		},
		svgAttrs: {
			type: Object,
			required: !0
		},
		data: {
			type: Object,
			required: !0
		},
		settings: {
			type: Object,
			required: !0
		}
	},
	slots: Object,
	setup(n, { slots: r }) {
		let o = n.item, s = n.svgAttrs, c = n.data, { shouldRender: l, needClip: u, clipPathId: d, barData: p, cellProps: m, drawn: h } = fi(i({
			...t(o),
			data: c
		}), n.settings, r.shape, r.activeBar), g = Fn.use();
		Or(o, "bar", c, () => p.value?.map((e) => e.tooltipPosition), {
			index: () => o.activeIndex,
			request: (e) => g("update:activeIndex", e)
		});
		let _ = H().layout;
		vi({
			data: p,
			get xAxisId() {
				return o.xAxisId ?? "xAxis-0";
			},
			get yAxisId() {
				return o.yAxisId ?? "yAxis-0";
			},
			dataPointFormatter: Ti,
			errorBarOffset: a(() => {
				let e = p.value?.[0];
				return e == null || e.height == null || e.width == null ? 0 : _.value === "vertical" ? e.height / 2 : e.width / 2;
			})
		});
		let v = a(() => h.value.map(({ bar: e, index: t, opacity: n, key: r }) => {
			let i = Er({
				cell: m.value[t],
				row: e.payload,
				seriesFill: o.fill,
				index: t
			});
			return {
				x: e.x,
				y: e.y,
				width: e.width,
				height: e.height,
				value: e.value,
				payload: e.payload,
				parentViewBox: e.parentViewBox,
				key: r,
				fill: i,
				...n != null && n < 1 ? { opacity: n } : {}
			};
		}));
		yn(v);
		let y = () => {
			if (!l.value) return null;
			let t = u.value;
			return e(f, null, [
				t && e("defs", null, [e(kr, {
					clipPathId: d,
					xAxisId: o.xAxisId,
					yAxisId: o.yAxisId
				}, null)]),
				e(q, {
					class: "v-charts-bar-rectangles",
					"clip-path": t ? `url(#clipPath-${d})` : void 0
				}, { default: () => [o.background && !o.hide && e(pi, null, null), e(gi, null, null)] }),
				(o.label || r.label) && e(Cn, E(typeof o.label == "object" ? o.label : {}, { data: v.value }), { label: r.label })
			]);
		}, x = L(/* @__PURE__ */ T({
			name: "BarGeometry",
			setup: () => y
		})), S = ht(), C = Be("graphical");
		return () => {
			if (!l.value) return null;
			let t = r.default?.() ?? [], n = Si(t);
			return wi(m, n), S(e(q, E(s, {
				"data-slot": "series",
				class: ["v-charts-bar", o.class]
			}), { default: () => [b(x), o.hide ? null : n.length > 0 ? Ci(t) : t] }), C);
		};
	}
}), Di = /* @__PURE__ */ Y(/* @__PURE__ */ T({
	name: "Bar",
	emits: Fn.emits,
	props: $r,
	inheritAttrs: !1,
	slots: Object,
	setup(e, { attrs: t, slots: n, emit: r }) {
		let i = jn(e, ["fill"]);
		Fn.provide(r);
		let a = xi();
		bi(a);
		let { data: o, settings: s } = Dr(i, "bar", {
			skipTooltip: !0,
			errorBars: a.errorBars
		});
		return () => b(Ei, {
			item: i,
			svgAttrs: t,
			data: o,
			settings: s
		}, n);
	}
}));
// packages/ui-vue2/dist/lib/vendor/vccs/dist/es/utils/grid.js
function Oi(e, t, n, r) {
	if (r) return e.map((e) => e.coordinate);
	let i, a, o = e.map((e) => (e.coordinate === t && (i = !0), e.coordinate === n && (a = !0), e.coordinate));
	return i || o.push(t), a || o.push(n), o;
}
// packages/ui-vue2/dist/lib/vendor/vccs/dist/es/cartesian/cartesian-grid/const.js
var ki = {
	x: 0,
	y: 0,
	width: 0,
	height: 0,
	viewBox: {
		x: 0,
		y: 0,
		width: 0,
		height: 0
	},
	orientation: "bottom",
	ticks: [],
	stroke: "var(--v-charts-axis, #666)",
	tickLine: !0,
	axisLine: !0,
	mirror: !1,
	minTickGap: 5,
	tickSize: 6,
	tickMargin: 2,
	interval: "preserveEnd"
}, Ai = /* @__PURE__ */ T({
	name: "Background",
	inheritAttrs: !1,
	props: {
		fill: String,
		fillOpacity: Number,
		x: Number,
		y: Number,
		width: Number,
		height: Number,
		ry: Number
	},
	setup(t) {
		return () => !t.fill || t.fill === "none" ? null : e("rect", {
			x: t.x,
			y: t.y,
			ry: t.ry,
			width: t.width,
			height: t.height,
			stroke: "none",
			fill: t.fill,
			"fill-opacity": t.fillOpacity,
			class: "v-charts-cartesian-grid-bg"
		}, null);
	}
}), ji = /* @__PURE__ */ T({
	name: "HorizontalStripes",
	inheritAttrs: !1,
	props: {
		horizontalFill: Array,
		fillOpacity: Number,
		x: Number,
		y: Number,
		width: Number,
		height: Number,
		horizontalPoints: Array,
		horizontal: [Boolean, Object]
	},
	setup(t) {
		return () => {
			let { horizontalFill: n, fillOpacity: r, x: i, y: a, width: o, height: s, horizontalPoints: c, horizontal: l = !0 } = t;
			if (!l || !n || !n.length) return null;
			let u = c?.map((e) => Math.round(e + a - a)).sort((e, t) => e - t);
			a !== u?.[0] && u?.unshift(0);
			let d = u?.map((t, c) => {
				let l = u[c + 1] ? u[c + 1] - t : a + s - t;
				if (l <= 0) return null;
				let d = c % n.length;
				return e("rect", {
					key: `react-${c}`,
					y: t,
					x: i,
					height: l,
					width: o,
					stroke: "none",
					fill: n[d],
					"fill-opacity": r,
					class: "v-charts-cartesian-grid-bg"
				}, null);
			});
			return e("g", { class: "v-charts-cartesian-gridstripes-horizontal" }, [d]);
		};
	}
}), Mi = /* @__PURE__ */ T({
	name: "VerticalStripes",
	inheritAttrs: !1,
	props: {
		verticalFill: Array,
		fillOpacity: Number,
		x: Number,
		y: Number,
		width: Number,
		height: Number,
		verticalPoints: Array,
		vertical: [Boolean, Object]
	},
	setup(t) {
		return () => {
			let { verticalFill: n, fillOpacity: r, x: i, y: a, width: o, height: s, verticalPoints: c, vertical: l = !0 } = t;
			if (!l || !n || !n.length) return null;
			let u = c?.map((e) => Math.round(e + i - i)).sort((e, t) => e - t);
			i !== u?.[0] && u?.unshift(0);
			let d = u?.map((t, c) => {
				let l = u[c + 1] ? u[c + 1] - t : i + o - t;
				if (l <= 0) return null;
				let d = c % n.length;
				return e("rect", {
					key: `react-${c}`,
					x: t,
					y: a,
					width: l,
					height: s,
					stroke: "none",
					fill: n[d],
					"fill-opacity": r,
					class: "v-charts-cartesian-grid-bg"
				}, null);
			});
			return e("g", { class: "v-charts-cartesian-gridstripes-vertical" }, [d]);
		};
	}
});
// packages/ui-vue2/dist/lib/vendor/vccs/dist/es/cartesian/cartesian-grid/utils.js
function Ni(t, n, r) {
	if (t) return t(r);
	let { x1: i, y1: a, x2: o, y2: s, key: c, ...l } = { ...r }, { x: u, y: d, width: f, height: p, offset: m, ...h } = B(l, !1);
	return e("line", E(h, {
		x1: i,
		y1: a,
		x2: o,
		y2: s,
		fill: "none",
		key: c
	}), null);
}
// packages/ui-vue2/dist/lib/vendor/vccs/dist/es/cartesian/cartesian-grid/HorizontalGridLines.js
var Pi = /* @__PURE__ */ T({
	name: "HorizontalGridLines",
	slots: Object,
	inheritAttrs: !1,
	props: {
		x: Number,
		width: Number,
		horizontal: [Boolean, Object],
		horizontalPoints: Array,
		pointOpacity: Array,
		xAxisId: {
			type: [String, Number],
			default: 0
		},
		yAxisId: {
			type: [String, Number],
			default: 0
		},
		offset: Object,
		xAxis: Object,
		yAxis: Object
	},
	setup(t, { attrs: n, slots: r }) {
		return () => {
			let { x: i, width: a, horizontal: o = !0, horizontalPoints: s } = t;
			if (!o || !s || !s.length) return null;
			let { xAxisId: c, yAxisId: l, ...u } = {
				...t,
				...n
			}, d = s.map((e, s) => {
				let c = {
					...u,
					...n,
					x1: i,
					y1: e,
					x2: i + a,
					y2: e,
					key: `line-${s}`,
					index: s,
					...t.pointOpacity?.[s] != null && t.pointOpacity[s] < 1 ? { opacity: t.pointOpacity[s] } : {}
				};
				return Ni(r.horizontal, o, c);
			});
			return e("g", { class: "v-charts-cartesian-grid-horizontal" }, [d]);
		};
	}
}), Fi = /* @__PURE__ */ T({
	name: "VerticalGridLines",
	slots: Object,
	inheritAttrs: !1,
	props: {
		x: Number,
		y: Number,
		width: Number,
		height: Number,
		verticalPoints: Array,
		pointOpacity: Array,
		xAxisId: [String, Number],
		yAxisId: [String, Number],
		offset: Object,
		xAxis: Object,
		yAxis: Object,
		vertical: [Boolean, Object]
	},
	setup(t, { attrs: n, slots: r }) {
		return () => {
			let { y: i, height: a, vertical: o = !0, verticalPoints: s } = t;
			if (!o || !s || !s.length) return null;
			let { xAxisId: c, yAxisId: l, ...u } = {
				...t,
				...n
			}, d = s.map((e, n) => {
				let s = {
					...u,
					x1: e,
					y1: i,
					x2: e,
					y2: i + a,
					key: `line-${n}`,
					index: n,
					...t.pointOpacity?.[n] != null && t.pointOpacity[n] < 1 ? { opacity: t.pointOpacity[n] } : {}
				};
				return Ni(r.vertical, o, s);
			});
			return e("g", { class: "v-charts-cartesian-grid-vertical" }, [d]);
		};
	}
}), Ii = ({ yAxis: e, width: t, height: n, offset: r }, i) => Oi(Wr({
	...ki,
	...e,
	ticks: Ct(e, !0),
	viewBox: {
		x: 0,
		y: 0,
		width: t,
		height: n
	}
}), r.top, r.top + r.height, i), Li = ({ xAxis: e, width: t, height: n, offset: r }, i) => Oi(Wr({
	...Gr.defaultProps,
	...e,
	ticks: Ct(e, !0),
	viewBox: {
		x: 0,
		y: 0,
		width: t,
		height: n
	}
}), r.left, r.left + r.width, i), Ri = {
	xAxisId: {
		type: [String, Number],
		default: 0
	},
	yAxisId: {
		type: [String, Number],
		default: 0
	},
	x: Number,
	y: Number,
	width: Number,
	height: Number,
	syncWithTicks: {
		type: Boolean,
		default: void 0
	},
	horizontal: {
		type: [Boolean, Object],
		default: !0
	},
	vertical: {
		type: [Boolean, Object],
		default: !0
	},
	horizontalPoints: {
		type: Array,
		default: () => []
	},
	verticalPoints: {
		type: Array,
		default: () => []
	},
	horizontalValues: Array,
	verticalValues: Array,
	stroke: {
		type: [String, Number],
		default: "var(--v-charts-grid, #ccc)"
	},
	fill: {
		type: String,
		default: "none"
	},
	verticalFill: {
		type: Array,
		default: () => []
	},
	horizontalFill: {
		type: Array,
		default: () => []
	},
	fillOpacity: Number,
	ry: Number,
	verticalCoordinatesGenerator: Function,
	horizontalCoordinatesGenerator: Function
}, zi = /* @__PURE__ */ T({
	name: "CartesianGridView",
	slots: Object,
	inheritAttrs: !0,
	props: {
		item: {
			type: Object,
			required: !0
		},
		svgAttrs: {
			type: Object,
			required: !0
		}
	},
	setup(t, { slots: n }) {
		let r = W(), i = t.item, o = t.svgAttrs, s = H().width, c = H().height, l = H().offset, u = at(), d = a(() => r.axis("xAxis", i.xAxisId).grid.value), f = a(() => r.axis("yAxis", i.yAxisId).grid.value), p = (e, t, n, r) => {
			if (!e.value) return [];
			let i = Wr({
				...ki,
				...e.value,
				ticks: Ct(e.value, !0),
				viewBox: {
					x: 0,
					y: 0,
					width: s.value,
					height: c.value
				}
			}, void 0, void 0, u.value).map((e) => ({
				value: e.value,
				coordinate: e.coordinate
			}));
			return r || (i.some((e) => e.coordinate === t) || i.push({
				value: "\0start",
				coordinate: t
			}), i.some((e) => e.coordinate === n) || i.push({
				value: "\0end",
				coordinate: n
			})), i;
		}, m = (e, t, n) => (!e || !e.length) && !t && !(n && n.length), h = Pr(() => m(i.horizontalPoints, i.horizontalCoordinatesGenerator, i.horizontalValues) ? p(f, l.value.top, l.value.top + l.value.height, i.syncWithTicks) : [], () => f.value?.scale, () => [l.value.top, l.value.top + l.value.height]), g = Pr(() => m(i.verticalPoints, i.verticalCoordinatesGenerator, i.verticalValues) ? p(d, l.value.left, l.value.left + l.value.width, i.syncWithTicks) : [], () => d.value?.scale, () => [l.value.left, l.value.left + l.value.width]), _ = a(() => ({
			horizontal: h.items.value.map((e) => e.value),
			vertical: g.items.value.map((e) => e.value)
		}));
		return () => {
			let t = {
				...i,
				...o,
				x: R(i.x) ? i.x : l.value.left,
				y: R(i.y) ? i.y : l.value.top,
				width: R(i.width) ? i.width : l.value.width,
				height: R(i.height) ? i.height : l.value.height
			}, { x: r, y: a, width: u, height: p, syncWithTicks: m, horizontalValues: h, verticalValues: g } = t, v = t.verticalCoordinatesGenerator || Li, y = t.horizontalCoordinatesGenerator || Ii, { horizontalPoints: b, verticalPoints: x } = t, S, C;
			if (_.value.horizontal.length && (b = _.value.horizontal.map((e) => e.coordinate), S = _.value.horizontal.map((e) => e.opacity)), _.value.vertical.length && (x = _.value.vertical.map((e) => e.coordinate), C = _.value.vertical.map((e) => e.opacity)), (!b || !b.length) && typeof y == "function") {
				let e = h && h.length, t = y({
					yAxis: f.value ? {
						...f.value,
						ticks: e ? h : f.value?.ticks
					} : void 0,
					width: s.value,
					height: c.value,
					offset: l.value
				}, e ? !0 : m);
				O(Array.isArray(t), `horizontalCoordinatesGenerator should return Array but instead it returned [${typeof t}]`), Array.isArray(t) && (b = t);
			}
			if ((!x || !x.length) && typeof v == "function") {
				let e = g && g.length, t = v({
					xAxis: d.value ? {
						...d.value,
						ticks: e ? g : d.value?.ticks
					} : void 0,
					width: s.value,
					height: c.value,
					offset: l.value
				}, e ? !0 : m);
				O(Array.isArray(t), `verticalCoordinatesGenerator should return Array but instead it returned [${typeof t}]`), Array.isArray(t) && (x = t);
			}
			return !R(u) || u <= 0 || !R(p) || p <= 0 || !R(r) || r !== +r || !R(a) || a !== +a ? null : e("g", {
				"data-slot": "grid",
				class: "v-charts-cartesian-grid"
			}, [
				e(Ai, {
					fill: t.fill,
					fillOpacity: t.fillOpacity,
					x: t.x,
					y: t.y,
					width: t.width,
					height: t.height,
					ry: t.ry
				}, null),
				e(ji, E(t, { horizontalPoints: b }), null),
				e(Mi, E(t, { verticalPoints: x }), null),
				e(Pi, E(t, {
					offset: l.value,
					horizontalPoints: b,
					pointOpacity: S,
					xAxis: d.value,
					yAxis: f.value
				}), n.horizontal ? { horizontal: n.horizontal } : void 0),
				e(Fi, E(t, {
					offset: l.value,
					verticalPoints: x,
					pointOpacity: C,
					xAxis: d.value,
					yAxis: f.value
				}), n.vertical ? { vertical: n.vertical } : void 0)
			]);
		};
	}
}), Bi = /* @__PURE__ */ Y(/* @__PURE__ */ T({
	slots: Object,
	name: "CartesianGrid",
	inheritAttrs: !1,
	props: Ri,
	setup(e, { attrs: t, slots: n }) {
		let r = L(zi);
		return () => b(r, {
			item: e,
			svgAttrs: t
		}, n);
	}
})), Vi = {
	activeDot: {
		type: [Boolean, Object],
		default: !0
	},
	isAnimationActive: {
		type: Boolean,
		default: void 0
	},
	connectNulls: {
		type: Boolean,
		default: !1
	},
	data: {
		type: Array,
		default: void 0
	},
	dataKey: {
		type: [
			String,
			Number,
			Function
		],
		required: !0
	},
	dot: {
		type: [Boolean, Object],
		default: !0
	},
	hide: {
		type: Boolean,
		default: !1
	},
	label: { type: [Boolean, Object] },
	legendType: {
		type: String,
		default: "line"
	},
	stroke: {
		type: String,
		default: void 0
	},
	strokeWidth: {
		type: Number,
		default: 1
	},
	tooltipType: { type: String },
	transition: {
		type: Object,
		default: void 0
	},
	type: { type: [String, Function] },
	unit: { type: [String, Number] },
	xAxisId: {
		type: [String, Number],
		default: 0
	},
	yAxisId: {
		type: [String, Number],
		default: 0
	},
	id: { type: String },
	name: { type: [String, Number] },
	class: G
};
// packages/ui-vue2/dist/lib/vendor/vccs/dist/es/core/line.js
function Hi({ layout: e, xAxis: t, yAxis: n, xAxisTicks: r, yAxisTicks: i, dataKey: a, bandSize: o, displayedData: s }) {
	return s.map((s, c) => {
		let l = I(F(s, a));
		return e === "horizontal" ? {
			x: Hn({
				axis: t,
				ticks: r,
				bandSize: o,
				entry: s,
				index: c
			}),
			y: l == null ? null : n.scale(l),
			value: l,
			payload: s
		} : {
			x: l == null ? null : t.scale(l),
			y: Hn({
				axis: n,
				ticks: i,
				bandSize: o,
				entry: s,
				index: c
			}),
			value: l,
			payload: s
		};
	});
}
// packages/ui-vue2/dist/lib/vendor/vccs/dist/es/cartesian/line/hooks/useLine.js
var Ui = Symbol("LineContext");
function Wi(e) {
	D(Ui, e);
}
function Gi() {
	let e = S(Ui);
	if (!e) throw Error("useLineContext must be used within Line component");
	return e;
}
function Ki(e, t = {}, n, r, i) {
	let o = W(), s = H().layout, c = H().capabilities, l = nt("v-charts-line"), u = a(() => e.id || l), { needClip: d } = Yn(() => e.xAxisId, () => e.yAxisId), f = a(() => (s.value === "horizontal" || s.value === "vertical") && c.value.series.includes("line")), p = a(() => o.axis("xAxis", e.xAxisId)), h = a(() => o.axis("yAxis", e.yAxisId)), g = a(() => {
		let t = p.value.withScale.value, n = h.value.withScale.value, r = p.value.graphicalTicks.value, i = h.value.graphicalTicks.value, a = o.dataRange.displayedData(e);
		if (t && n && r?.length && i?.length && a) return Hi({
			layout: s.value,
			xAxis: t,
			yAxis: n,
			xAxisTicks: r,
			yAxisTicks: i,
			dataKey: e.dataKey,
			bandSize: (s.value === "horizontal" ? p.value : h.value).bandSize.value,
			displayedData: a
		});
	}), _ = a(() => Kn(e.dot)), v = {
		clipPathId: u,
		layout: s,
		points: a(() => g.value),
		props: e,
		attrs: t,
		lineData: g,
		needClip: d,
		clipDot: _,
		shapeSlot: n,
		dotSlot: r,
		labelSlot: i,
		labelData: m(void 0)
	};
	return Wi(v), {
		shouldRender: f,
		needClip: d,
		lineData: g,
		points: v.points,
		clipPathId: u,
		labelData: a(() => v.labelData.value?.value)
	};
}
// packages/ui-vue2/dist/lib/vendor/vccs/dist/es/cartesian/line/StaticLine.js
var qi = /* @__PURE__ */ T({
	name: "LineDots",
	props: {
		keys: {
			type: Array,
			default: () => []
		},
		indices: {
			type: Array,
			default: () => []
		},
		exiting: {
			type: Array,
			default: () => []
		},
		opacities: {
			type: Array,
			default: () => []
		},
		points: {
			type: Array,
			default: () => []
		}
	},
	setup(t) {
		let n = In.use(), { clipPathId: r, clipDot: i, props: a, attrs: o, needClip: s, dotSlot: c } = Gi(), l = Mn(n), u = hi((e) => {
			let n = t.points[e];
			if (n && !t.exiting[e]) return {
				point: n,
				index: t.indices[e] ?? e
			};
		}, {
			click: ({ point: e, index: t }, n, r) => l(e, t).onClick(r),
			mouseenter: ({ point: e, index: t }, n, r) => l(e, t).onMouseenter(r),
			mouseleave: ({ point: e, index: t }, n, r) => l(e, t).onMouseleave(r)
		});
		return () => {
			let { points: n } = t;
			if (!Gn(n, a.dot)) return null;
			let l = typeof a.dot == "object" && a.dot !== null ? a.dot : {}, d = {
				fill: "var(--v-charts-background, #fff)",
				stroke: a.stroke,
				"stroke-width": a.strokeWidth,
				...l
			};
			return e(q, E({ class: "v-charts-line-dots" }, u, { "clip-path": s.value ? `url(#clipPath-${i.value ? "" : "dots-"}${r.value})` : void 0 }), { default: () => [n?.map((n, r) => {
				let a = t.indices[r] ?? r, s = t.exiting[r];
				return e("g", {
					key: t.keys[r],
					"data-v-charts-item-index": s ? void 0 : r,
					opacity: t.opacities[r],
					"pointer-events": s ? "none" : void 0
				}, [c ? c({
					...d,
					...o,
					cx: n.x,
					cy: n.y,
					index: a,
					value: n.value,
					payload: n.payload
				}) : e(Et, E({ r: 3 }, d, o, {
					cx: n.x,
					cy: n.y,
					class: "v-charts-line-dot",
					clipDot: i.value
				}), null)]);
			})] });
		};
	}
}), Ji = /* @__PURE__ */ T({
	name: "StaticLine",
	setup() {
		let t = In.use(), { points: n, clipPathId: r, layout: i, attrs: o, props: s, needClip: c, shapeSlot: l, labelSlot: u, labelData: d } = Gi(), p = Nn(t, () => n.value ?? []), m = H().offset, h = W(), g = a(() => i.value === "vertical" ? h.axis("yAxis", s.yAxisId).settings.value : h.axis("xAxis", s.xAxisId).settings.value), _ = dr(() => s.hide ? [] : n.value, {
			key: (e, t) => {
				let n = g.value?.dataKey, r = n == null ? void 0 : J(e.payload, n);
				return r == null ? t : String(r);
			},
			isActive: () => s.isAnimationActive !== !1,
			transition: () => s.transition,
			entrance: () => Je(vr(n.value ?? [])),
			entranceAfterHydration: !0,
			onStart: () => t("animation-start"),
			onEnd: () => t("animation-end")
		}), v = a(() => _r(_.points.value)), y = a(() => hr(_.items.value.map((e) => {
			let t = pr(e);
			return {
				...e.value.point,
				key: e.key,
				...t == null ? {} : { opacity: t }
			};
		}), _.reveal.value, (e, t) => v.value[t]));
		d.value = y;
		let b = a(() => {
			let e = _.reveal.value;
			return e >= 1 ? [] : v.value.map((t) => t == null ? 0 : Math.min(1, Math.max(0, (e - t) / .04)));
		});
		return () => {
			let t = {
				...o,
				fill: "none",
				stroke: s.stroke,
				"stroke-width": s.strokeWidth,
				points: _.points.value,
				connectNulls: s.connectNulls,
				type: s.type,
				layout: i.value === "vertical" ? "vertical" : "horizontal",
				class: "v-charts-line-curve"
			}, n = _.reveal.value, a = n < 1 && !l ? {
				...t,
				pathLength: 1,
				"stroke-dasharray": `${n} 1`
			} : t, d = `line-anim-${r.value}`, h = typeof s.label == "object" ? s.label : {};
			return e(f, null, [
				e("defs", null, [e(fr, {
					id: d,
					progress: _.reveal.value,
					vertical: i.value === "vertical",
					x: m.value.left - 8,
					y: m.value.top - 8,
					width: m.value.width + 16,
					height: m.value.height + 16
				}, null)]),
				e("g", { "clip-path": n < 1 && l ? `url(#${d})` : void 0 }, [e(q, E(p, { "clip-path": c.value ? `url(#clipPath-${r.value})` : void 0 }), { default: () => [_.points.value.length > 1 && (l ? l(t) : e(We, a, null))] }), e(qi, {
					points: _.points.value,
					keys: _.items.value.map((e) => e.key),
					indices: _.items.value.map((e) => e.value.index),
					exiting: _.items.value.map((e) => e.phase === "exit"),
					opacities: b.value
				}, null)]),
				(s.label || u) && e(Cn, E(h, {
					data: y.value,
					dataKey: s.dataKey
				}), u ? { label: u } : void 0)
			]);
		};
	}
}), Yi = /* @__PURE__ */ T({
	name: "LineView",
	inheritAttrs: !1,
	props: {
		item: {
			type: Object,
			required: !0
		},
		svgAttrs: {
			type: Object,
			required: !0
		},
		data: {
			type: Object,
			required: !0
		}
	},
	slots: Object,
	setup(n, { slots: r }) {
		let a = n.item, o = n.svgAttrs, s = n.data, { shouldRender: c, needClip: l, clipPathId: u, lineData: d, points: p, labelData: m } = Ki(i({
			...t(a),
			data: s
		}), o, r.shape, r.dot, r.label), h = Nn(In.use(), () => d.value ?? []), g = ht(), _ = Be("graphical");
		return yn(m), () => {
			if (!c.value) return null;
			let t = a.hide ? void 0 : r.default?.(), n = e(f, null, [e(q, {
				"data-slot": "series",
				class: ["v-charts-line", a.class]
			}, { default: () => [
				l.value && e("defs", null, [e(kr, {
					clipPathId: u.value,
					xAxisId: a.xAxisId,
					yAxisId: a.yAxisId
				}, null), e(Ar, {
					clipPathId: u.value,
					dot: a.dot
				}, null)]),
				e(Ji, null, null),
				t
			] }), e(q, h, { default: () => [!a.hide && e(Cr, {
				points: d.value ?? [],
				mainColor: wr("line", a),
				itemDataKey: a.dataKey,
				activeDot: a.activeDot,
				isAnimationActive: a.isAnimationActive
			}, { activeDot: r.activeDot })] })]);
			return g(n, _);
		};
	}
}), Xi = /* @__PURE__ */ Y(/* @__PURE__ */ T({
	name: "Line",
	emits: In.emits,
	props: Vi,
	inheritAttrs: !1,
	slots: Object,
	setup(e, { attrs: t, slots: n, emit: r }) {
		let i = jn(e, ["stroke"]);
		In.provide(r);
		let { data: a } = Dr(i, "line"), o = L(Yi);
		return () => b(o, {
			item: i,
			svgAttrs: t,
			data: a
		}, n);
	}
}));
// packages/ui-vue2/dist/lib/vendor/vccs/dist/es/utils/scale.js
function Zi(e, t) {
	let n = e(t);
	if (ut(n)) return n + (e.bandwidth?.() ?? 0) / 2;
}
function Qi(e, t) {
	let n = e.range(), r = Math.min(n[0], n[1]), i = Math.max(n[0], n[1]);
	return t >= r && t <= i;
}
// packages/ui-vue2/dist/lib/vendor/vccs/dist/es/cartesian/reference-line/ReferenceLine.js
var $i = {
	x: {
		type: [Number, String],
		default: void 0
	},
	y: {
		type: [Number, String],
		default: void 0
	},
	xAxisId: {
		type: [Number, String],
		default: 0
	},
	yAxisId: {
		type: [Number, String],
		default: 0
	},
	stroke: {
		type: String,
		default: "var(--v-charts-grid, #ccc)"
	},
	strokeWidth: {
		type: [Number, String],
		default: 1
	},
	fill: {
		type: String,
		default: "none"
	},
	label: {
		type: [
			String,
			Number,
			Boolean,
			Object
		],
		default: void 0
	},
	ifOverflow: {
		type: String,
		default: "discard"
	},
	class: G
}, ea = /* @__PURE__ */ T({
	name: "ReferenceLineView",
	inheritAttrs: !1,
	props: {
		item: {
			type: Object,
			required: !0
		},
		svgAttrs: {
			type: Object,
			required: !0
		}
	},
	setup(t, { slots: n }) {
		let r = W(), i = t.item, o = t.svgAttrs, s = ft(), c = H().viewBox, l = a(() => r.axis("xAxis", i.xAxisId).settings.value), u = a(() => r.axis("yAxis", i.yAxisId).settings.value), d = a(() => r.axis("xAxis", i.xAxisId).scale.value), f = a(() => r.axis("yAxis", i.yAxisId).scale.value), p = a(() => {
			let e = c.value, t = d.value, n = f.value;
			if (!e || !t || !n) return null;
			if (Ae(i.y)) {
				let t = Zi(n, i.y);
				if (t == null || i.ifOverflow === "discard" && !Qi(n, t)) return null;
				let r = u.value?.orientation, a = [{
					x: e.x + e.width,
					y: t
				}, {
					x: e.x,
					y: t
				}];
				return r === "left" ? a.reverse() : a;
			}
			if (Ae(i.x)) {
				let n = Zi(t, i.x);
				if (n == null || i.ifOverflow === "discard" && !Qi(t, n)) return null;
				let r = l.value?.orientation, a = [{
					x: n,
					y: e.y + e.height
				}, {
					x: n,
					y: e.y
				}];
				return r === "top" ? a.reverse() : a;
			}
			return null;
		});
		return () => {
			let t = p.value;
			if (!t || t.length < 2) return null;
			let [r, a] = t;
			if (!ut(r.x) || !ut(r.y) || !ut(a.x) || !ut(a.y)) return null;
			let c = i.ifOverflow === "hidden" ? `url(#${s})` : void 0, l = {
				...o,
				stroke: i.stroke,
				"stroke-width": i.strokeWidth,
				fill: i.fill
			}, u = {
				x: Math.min(r.x, a.x),
				y: Math.min(r.y, a.y),
				width: Math.abs(a.x - r.x),
				height: Math.abs(a.y - r.y)
			}, d = i.label, f = typeof d == "object" && d ? d : {};
			return e(q, { class: ["v-charts-reference-line", i.class] }, { default: () => [n.shape ? n.shape({
				x1: r.x,
				y1: r.y,
				x2: a.x,
				y2: a.y
			}) : e("line", E(l, {
				"clip-path": c,
				x1: r.x,
				y1: r.y,
				x2: a.x,
				y2: a.y,
				class: "v-charts-reference-line-line"
			}), null), d != null && d !== !1 && e(Nr, E({
				viewBox: u,
				value: typeof d == "string" || typeof d == "number" ? d : void 0
			}, f), null)] });
		};
	}
}), ta = /* @__PURE__ */ Y(/* @__PURE__ */ T({
	name: "ReferenceLine",
	props: $i,
	inheritAttrs: !1,
	slots: Object,
	setup(e, { attrs: t, slots: n }) {
		let { lines: r } = W().references, i = a(() => ({
			xAxisId: e.xAxisId,
			yAxisId: e.yAxisId,
			ifOverflow: e.ifOverflow,
			x: e.x,
			y: e.y
		}));
		r.register(i);
		let o = L(ea);
		return () => b(o, {
			item: e,
			svgAttrs: t
		}, n);
	}
}));
// packages/ui-vue2/dist/lib/vendor/vccs/dist/es/core/scatter.js
function na({ displayedData: e, xAxis: t, yAxis: n, zAxis: r, scatterSettings: i, xAxisTicks: a, yAxisTicks: o }) {
	let s = P(t.dataKey) ? i.dataKey : t.dataKey, c = P(n.dataKey) ? i.dataKey : n.dataKey, l = r && r.dataKey, u = r ? r.range : _t.range, d = u && u[0], f = t.scale.bandwidth ? t.scale.bandwidth() : 0, p = n.scale.bandwidth ? n.scale.bandwidth() : 0;
	return e.map((e, u) => {
		let m = e, h = F(m, s), g = F(m, c), _ = !P(l) && F(m, l) || "-", v = [{
			name: P(t.dataKey) ? i.name : t.name || U(void 0, t.dataKey),
			unit: t.unit || "",
			value: h,
			payload: m,
			dataKey: s,
			type: i.tooltipType
		}, {
			name: P(n.dataKey) ? i.name : n.name || U(void 0, n.dataKey),
			unit: n.unit || "",
			value: g,
			payload: m,
			dataKey: c,
			type: i.tooltipType
		}];
		_ !== "-" && r != null && v.push({
			name: r.name || U(void 0, r.dataKey),
			unit: r.unit || "",
			value: _,
			payload: m,
			dataKey: l,
			type: i.tooltipType
		});
		let y = Hn({
			axis: t,
			ticks: a,
			bandSize: f,
			entry: m,
			index: u,
			dataKey: s
		}), b = Hn({
			axis: n,
			ticks: o,
			bandSize: p,
			entry: m,
			index: u,
			dataKey: c
		}), x = I(_), S = x != null && r != null ? r.scale(x) : d, C = S == null ? 0 : Math.sqrt(Math.max(S, 0) / Math.PI);
		return {
			...Object(m),
			cx: y ?? void 0,
			cy: b ?? void 0,
			x: y == null ? void 0 : y - C,
			y: b == null ? void 0 : b - C,
			width: 2 * C,
			height: 2 * C,
			size: S,
			node: {
				x: h,
				y: g,
				z: _
			},
			tooltipPayload: v,
			tooltipPosition: y == null || b == null ? void 0 : {
				x: y,
				y: b
			},
			payload: m
		};
	});
}
// packages/ui-vue2/dist/lib/vendor/vccs/dist/es/cartesian/scatter/hooks/useScatter.js
function ra(e) {
	let t = W(), n = a(() => ({
		data: e.data,
		dataKey: e.dataKey,
		tooltipType: e.tooltipType,
		name: U(e.name, e.dataKey)
	})), r = a(() => t.axis("xAxis", e.xAxisId ?? 0)), i = a(() => t.axis("yAxis", e.yAxisId ?? 0)), o = a(() => t.axis("zAxis", e.zAxisId ?? 0)), s = a(() => {
		let a = r.value.withScale.value, s = i.value.withScale.value, c = r.value.graphicalTicks.value, l = i.value.graphicalTicks.value, u = t.dataRange.displayedData(e);
		if (a && s && c?.length && l?.length && u) return na({
			displayedData: u,
			xAxis: a,
			yAxis: s,
			zAxis: o.value.withScale.value,
			scatterSettings: n.value,
			xAxisTicks: c,
			yAxisTicks: l
		});
	});
	return {
		shouldRender: a(() => !e.hide && s.value != null && s.value.length > 0),
		points: s
	};
}
// packages/ui-vue2/dist/lib/vendor/vccs/dist/es/utils/getLinearRegression.js
function ia(e) {
	let t = e.length, n = 0, r = 0, i = 0, a = 0, o = 1e400, s = -1e400;
	for (let c = 0; c < t; c++) {
		let t = e[c]?.cx || 0, l = e[c]?.cy || 0;
		n += t, r += l, i += t * l, a += t * t, o = Math.min(o, t), s = Math.max(s, t);
	}
	let c = t * a === n * n ? 0 : (t * i - n * r) / (t * a - n * n);
	return {
		xmin: o,
		xmax: s,
		a: c,
		b: (r - c * n) / t
	};
}
// packages/ui-vue2/dist/lib/vendor/vccs/dist/es/cartesian/scatter/type.js
var aa = {
	xAxisId: {
		type: [String, Number],
		default: 0
	},
	yAxisId: {
		type: [String, Number],
		default: 0
	},
	zAxisId: {
		type: [String, Number],
		default: 0
	},
	dataKey: {
		type: [
			String,
			Number,
			Function
		],
		default: void 0
	},
	data: {
		type: Array,
		default: void 0
	},
	name: {
		type: [String, Number],
		default: void 0
	},
	hide: {
		type: Boolean,
		default: !1
	},
	fill: {
		type: String,
		default: void 0
	},
	shape: {
		type: String,
		default: "circle"
	},
	isAnimationActive: {
		type: Boolean,
		default: void 0
	},
	line: {
		type: [Boolean, Object],
		default: !1
	},
	lineType: {
		type: String,
		default: "joint"
	},
	lineJointType: {
		type: [String, Function],
		default: "linear"
	},
	label: {
		type: [Boolean, Object],
		default: !1
	},
	legendType: {
		type: String,
		default: "circle"
	},
	tooltipType: {
		type: String,
		default: void 0
	},
	transition: {
		type: Object,
		default: void 0
	},
	class: G
}, oa = (e, t) => (n) => e + (t - e) * n, sa = (e, t, n) => {
	if (typeof e != "object" || !e || !("cx" in e) || !("cy" in e) || !("node" in e) || e.cx !== void 0 && typeof e.cx != "number" || e.cy !== void 0 && typeof e.cy != "number" || e.node == null || typeof e.node != "object") throw Error("vccs: ErrorBar requires Scatter geometry.");
	let r = e.node, i = n === "x" ? "x" in r ? r.x : void 0 : "y" in r ? r.y : void 0;
	return {
		x: e.cx,
		y: e.cy,
		value: Number(i),
		errorVal: J("payload" in e ? e.payload : void 0, t)
	};
}, ca = /* @__PURE__ */ T({
	name: "ScatterView",
	inheritAttrs: !1,
	props: {
		item: {
			type: Object,
			required: !0
		},
		svgAttrs: {
			type: Object,
			required: !0
		},
		data: {
			type: Object,
			required: !0
		}
	},
	slots: Object,
	setup(n, { slots: r }) {
		let o = W(), s = Rn.use(), c = n.item, l = n.svgAttrs, u = n.data, { shouldRender: d, points: p } = ra(i({
			...t(c),
			data: u
		})), m = o.tooltip, h = a(() => ({
			dataDefinedOnItem: p.value?.map((e) => e.tooltipPayload),
			positions: p.value?.map((e) => e.tooltipPosition),
			settings: {
				stroke: l.stroke,
				strokeWidth: l["stroke-width"],
				fill: c.fill,
				dataKey: c.dataKey,
				nameKey: void 0,
				name: U(c.name, c.dataKey),
				hide: c.hide,
				type: c.tooltipType,
				color: wr("scatter", c),
				unit: ""
			}
		}));
		m.entries.register(h);
		let g = m.activeIndexFor(h);
		vi({
			data: p,
			get xAxisId() {
				return c.xAxisId;
			},
			get yAxisId() {
				return c.yAxisId;
			},
			dataPointFormatter: sa,
			errorBarOffset: a(() => 0)
		});
		let _ = () => cr(() => p.value, {
			key: (e, t) => t,
			interpolate: (e, t, n) => ({
				...t,
				cx: t.cx == null ? t.cx : oa(e.cx ?? t.cx, t.cx)(n),
				cy: t.cy == null ? t.cy : oa(e.cy ?? t.cy, t.cy)(n),
				size: oa(e.size ?? 0, t.size ?? 0)(n)
			}),
			enterFrom: (e) => ({
				...e,
				size: 0
			}),
			exitTo: (e) => ({
				...e,
				size: 0
			}),
			isActive: () => c.isAnimationActive !== !1,
			transition: () => c.transition,
			...er(() => s("animation-start"), () => s("animation-end"))
		}), v = (e, t) => {
			m.activate("hover", {
				configuration: h.value,
				index: t,
				coordinate: e.tooltipPosition
			});
		}, y = () => {
			m.clear("hover", "item");
		}, x = [], S = hi((e) => x[e], {
			click: (e, t, n) => {
				m.activate("click", {
					type: "item",
					configuration: h.value,
					index: t,
					coordinate: e.tooltipPosition
				}), s("click", e, t, n);
			},
			mouseenter: (e, t, n) => {
				v(e, t), s("mouseenter", e, t, n);
			},
			mouseleave: (e, t, n) => {
				y(), s("mouseleave", e, t, n);
			}
		});
		function C(e) {
			let t = mi(e), n = t == null ? void 0 : x[t];
			n && t !== void 0 && (e.stopPropagation(), v(n, t));
		}
		let w = (t, n) => {
			x = t;
			let i = g.value;
			return t.map((t, a) => {
				if (t.cx == null || t.cy == null) return null;
				let o = i === a, s = {
					...n,
					...c.fill == null ? {} : { fill: c.fill },
					cx: t.cx,
					cy: t.cy,
					size: o ? (t.size ?? 64) * 1.6 : t.size,
					type: c.shape,
					...o ? {
						stroke: "var(--v-charts-background, #fff)",
						"stroke-width": 2
					} : {}
				};
				return e("g", {
					key: a,
					class: "v-charts-scatter-symbol",
					"data-v-charts-item-index": a
				}, [r.shape ? r.shape({
					...t,
					index: a,
					isActive: o
				}) : Xe(s)]);
			});
		}, D = (t, n) => {
			if (!c.line) return null;
			let r;
			if (c.lineType === "joint") r = t.map((e) => ({
				x: e.cx ?? 0,
				y: e.cy ?? 0
			}));
			else {
				let { xmin: e, xmax: n, a: i, b: a } = ia(t);
				r = [{
					x: e,
					y: i * e + a
				}, {
					x: n,
					y: i * n + a
				}];
			}
			let i = {
				fill: "none",
				stroke: n.stroke ?? c.fill,
				...typeof c.line == "object" ? c.line : {},
				points: r
			};
			return e(q, {
				class: "v-charts-scatter-line",
				style: { pointerEvents: "none" }
			}, { default: () => [e(We, E(i, { type: c.lineJointType }), null)] });
		}, ee = (t) => {
			if (!d.value) return null;
			let n = t.items.value.map((e) => e.value), r = e(f, null, [D(n, l), w(n, l)]);
			return e(f, null, [r, c.label && (() => {
				let n = t.items.value.map((e) => {
					let t = e.value, n = pr(e);
					return {
						x: t.cx ?? 0,
						y: t.cy ?? 0,
						width: 0,
						height: 0,
						value: void 0,
						payload: t.payload,
						key: e.key,
						...n == null ? {} : { opacity: n }
					};
				});
				return e(Cn, E(typeof c.label == "object" ? c.label : {}, { data: n }), null);
			})()]);
		}, O = L(/* @__PURE__ */ T({
			name: "ScatterGeometry",
			setup: () => {
				let e = _();
				return () => ee(e);
			}
		})), te = ht(), k = Be("graphical");
		return () => c.hide ? null : te(e(q, E({
			"data-slot": "series",
			class: ["v-charts-scatter", c.class]
		}, S, { onMousemove: C }), { default: () => [r.default?.(), b(O)] }), k);
	}
}), la = /* @__PURE__ */ Y(/* @__PURE__ */ T({
	name: "Scatter",
	emits: Rn.emits,
	props: aa,
	inheritAttrs: !1,
	slots: Object,
	setup(e, { attrs: t, slots: n, emit: r }) {
		let i = jn(e, ["fill"]);
		Rn.provide(r);
		let a = xi();
		bi(a);
		let { data: o } = Dr(i, "scatter", {
			skipTooltip: !0,
			errorBars: a.errorBars
		});
		return () => b(ca, {
			item: i,
			svgAttrs: t,
			data: o
		}, n);
	}
})), Q = {
	accessibilityLayer: !0,
	barCategoryGap: "10%",
	barGap: 4,
	barSize: void 0,
	class: void 0,
	maxBarSize: void 0,
	reverseStackOrder: !1,
	stackOffset: "none",
	syncId: void 0,
	syncMethod: "index",
	layout: "horizontal",
	margin: {
		top: 5,
		right: 5,
		bottom: 5,
		left: 5
	},
	cx: "50%",
	cy: "50%",
	startAngle: 90,
	endAngle: -270,
	innerRadius: 0,
	outerRadius: "80%"
};
// packages/ui-vue2/dist/lib/vendor/vccs/dist/es/hooks/useRoundedSize.js
function ua(e = {
	width: 0,
	height: 0
}) {
	let t = C(e);
	function n(e, n) {
		let r = Math.round(e), i = Math.round(n);
		(t.value.width !== r || t.value.height !== i) && (t.value = {
			width: r,
			height: i
		});
	}
	return {
		size: t,
		setSize: n
	};
}
// packages/ui-vue2/dist/lib/vendor/vccs/dist/es/container/useSizeContext.js
var da = Symbol("v-charts-initial-dimension");
function fa(e) {
	let t = S(da, e);
	if (t === void 0) throw Error("vccs: useInitialDimension requires its provider.");
	return t;
}
// packages/ui-vue2/dist/lib/vendor/vccs/dist/es/hooks/useResponsiveSize.js
var pa = {
	width: { type: Number },
	height: { type: Number },
	aspect: { type: Number },
	initialDimension: { type: Object }
};
function ma(e) {
	let t = fa(null), { size: n, setSize: r } = ua(), i = C(!1), o = C(!1), s = a(() => typeof e.width == "number" && Number.isFinite(e.width) && e.width >= 0 ? e.width : void 0), c = a(() => typeof e.height == "number" && Number.isFinite(e.height) && e.height >= 0 ? e.height : void 0), l = a(() => s.value === void 0 || c.value === void 0), u = a(() => {
		let n = e.initialDimension ?? t?.value, r = s.value ?? n?.width ?? 640;
		return {
			width: r,
			height: c.value ?? n?.height ?? (e.aspect && e.aspect > 0 ? r / e.aspect : 360)
		};
	}), d = a(() => s.value ?? (i.value ? n.value.width : u.value.width)), f = a(() => c.value ?? (i.value ? n.value.height : u.value.height)), p = a(() => Ie({
		width: d.value,
		height: f.value
	}));
	Ce(() => !l.value || i.value ? `${d.value}x${f.value}` : null);
	let m = a(() => ({
		position: "relative",
		cursor: "default",
		...l.value && !o.value ? {
			visibility: "hidden",
			overflow: "hidden"
		} : {},
		width: s.value === void 0 ? "100%" : `${s.value}px`,
		height: c.value === void 0 ? e.aspect ? "auto" : "100%" : `${c.value}px`,
		aspectRatio: c.value === void 0 ? e.aspect : void 0
	}));
	function h(e, t) {
		let n = {
			width: s.value ?? e,
			height: c.value ?? t
		};
		l.value && Ie(n) && (r(n.width, n.height), i.value || (i.value = !0, typeof requestAnimationFrame == "function" ? requestAnimationFrame(() => {
			o.value = !0;
		}) : o.value = !0));
	}
	return {
		effectiveWidth: d,
		effectiveHeight: f,
		hasValidSize: p,
		handleResize: h,
		isResponsive: l,
		measured: i,
		boxStyle: m
	};
}
// packages/ui-vue2/dist/lib/vendor/vccs/dist/es/chart/chartProps.js
var ha = {
	accessibilityLayer: {
		type: Boolean,
		default: Q.accessibilityLayer
	},
	class: G,
	compact: { type: Boolean },
	data: {
		type: Array,
		default: () => []
	},
	desc: { type: String },
	id: { type: String },
	layout: {
		type: String,
		default: Q.layout
	},
	margin: {
		type: Object,
		default: () => ({ ...Q.margin })
	},
	...pa,
	reverseStackOrder: {
		type: Boolean,
		default: !1
	},
	role: { type: String },
	stackOffset: {
		type: String,
		default: Q.stackOffset
	},
	style: { type: [
		String,
		Object,
		Array
	] },
	syncId: { type: [Number, String] },
	syncMethod: {
		type: [String, Function],
		default: Q.syncMethod
	},
	tabIndex: { type: Number },
	title: { type: String },
	isAnimationActive: {
		type: Boolean,
		default: !0
	},
	transition: {
		type: Object,
		default: void 0
	}
}, ga = {
	barCategoryGap: {
		type: [Number, String],
		default: Q.barCategoryGap
	},
	barGap: {
		type: [Number, String],
		default: Q.barGap
	},
	barSize: { type: [Number, String] },
	maxBarSize: { type: Number }
}, _a = {
	cx: { type: [Number, String] },
	cy: { type: [Number, String] },
	endAngle: { type: Number },
	innerRadius: { type: [Number, String] },
	outerRadius: { type: [Number, String] },
	startAngle: { type: Number }
}, va = {
	...ha,
	...ga
};
({
	...ha,
	...ga,
	..._a
});
// packages/ui-vue2/dist/lib/vendor/vccs/dist/es/model/options.js
var ya = {
	categoryScale: "band",
	cursor: "line",
	series: []
}, $ = (e, t) => !0, ba = {
	click: $,
	mouseenter: $,
	mousemove: $,
	mouseleave: $,
	mousedown: $,
	mouseup: $,
	contextmenu: $,
	dblclick: $,
	touchstart: $,
	touchmove: $,
	touchend: $
};
function xa(e) {
	return {
		onClick: (t, n) => e("click", t, n),
		onMouseenter: (t, n) => e("mouseenter", t, n),
		onMousemove: (t, n) => e("mousemove", t, n),
		onMouseleave: (t, n) => e("mouseleave", t, n),
		onMousedown: (t, n) => e("mousedown", t, n),
		onMouseup: (t, n) => e("mouseup", t, n),
		onContextmenu: (t, n) => e("contextmenu", t, n),
		onDblclick: (t, n) => e("dblclick", t, n),
		onTouchstart: (t, n) => e("touchstart", t, n),
		onTouchmove: (t, n) => e("touchmove", t, n),
		onTouchend: (t, n) => e("touchend", t, n)
	};
}
// packages/ui-vue2/dist/lib/vendor/vccs/dist/es/container/ClipPath.js
var Sa = /* @__PURE__ */ T({
	name: "ClipPath",
	props: { clipPathId: {
		type: String,
		required: !0
	} },
	setup(t) {
		let n = H().offset;
		return () => {
			if (!n.value) return null;
			let { left: r, top: i, height: a, width: o } = n.value;
			return e("defs", null, [e("clipPath", { id: t.clipPathId }, [e("rect", {
				x: r,
				y: i,
				height: a,
				width: o
			}, null)])]);
		};
	}
}), Ca = "data-v-charts-item-index";
// packages/ui-vue2/dist/lib/vendor/vccs/dist/es/core/interaction.js
function wa(e, t, n, r, i, a, o, s) {
	if (!e || !t || !r || !i || !a) return;
	let c = Da(e.chartX, e.chartY, t, n, s);
	if (!c) return;
	let l = Ta(c, t);
	if (l == null) return;
	let u = Oa(l, o, a, r, i);
	return {
		activeIndex: u,
		activeCoordinate: ka(t, a, u, c)
	};
}
function Ta(e, t) {
	return t === "horizontal" ? e.x : t === "vertical" ? e.y : t === "centric" ? e.angle : e.radius;
}
function Ea({ x: e, y: t }, n) {
	let { radius: r, angle: i } = ne({
		x: e,
		y: t
	}, n), { innerRadius: a, outerRadius: o } = n;
	if (r < a || r > o || r === 0) return null;
	let { startAngle: s, endAngle: c } = Ee(n), l = i, u;
	if (s <= c) {
		for (; l > c;) l -= 360;
		for (; l < s;) l += 360;
		u = l >= s && l <= c;
	} else {
		for (; l > s;) l -= 360;
		for (; l < c;) l += 360;
		u = l >= c && l <= s;
	}
	return u ? {
		...n,
		radius: r,
		angle: Oe(l, n)
	} : null;
}
function Da(e, t, n, r, i) {
	return n === "horizontal" || n === "vertical" ? e >= i.left && e <= i.left + i.width && t >= i.top && t <= i.top + i.height ? {
		x: e,
		y: t
	} : null : r ? Ea({
		x: e,
		y: t
	}, r) : null;
}
function Oa(e, t, n, r, i) {
	let a = -1, o = t?.length ?? 0;
	if (o <= 1) return 0;
	if (r === "angleAxis" && i != null && Math.abs(Math.abs(i[1] - i[0]) - 360) <= 1e-6) for (let t = 0; t < o; t++) {
		let r = t > 0 ? n[t - 1].coordinate : n[o - 1].coordinate, s = n[t].coordinate, c = t >= o - 1 ? n[0].coordinate : n[t + 1].coordinate, l;
		if (K(s - r) !== K(c - s)) {
			let o = [];
			if (K(c - s) === K(i[1] - i[0])) {
				l = c;
				let e = s + i[1] - i[0];
				o[0] = Math.min(e, (e + r) / 2), o[1] = Math.max(e, (e + r) / 2);
			} else {
				l = r;
				let e = c + i[1] - i[0];
				o[0] = Math.min(s, (e + s) / 2), o[1] = Math.max(s, (e + s) / 2);
			}
			let u = [Math.min(s, (l + s) / 2), Math.max(s, (l + s) / 2)];
			if (e > u[0] && e <= u[1] || e >= o[0] && e <= o[1]) {
				a = n[t].index;
				break;
			}
		} else {
			let i = Math.min(r, c), o = Math.max(r, c);
			if (e > (i + s) / 2 && e <= (o + s) / 2) {
				a = n[t].index;
				break;
			}
		}
	}
	else for (let n = 0; n < o; n++) if (n === 0 && e <= (t[n].coordinate + t[n + 1].coordinate) / 2 || n > 0 && n < o - 1 && e > (t[n].coordinate + t[n - 1].coordinate) / 2 && e <= (t[n].coordinate + t[n + 1].coordinate) / 2 || n === o - 1 && e > (t[n].coordinate + t[n - 1].coordinate) / 2) {
		a = t[n].index;
		break;
	}
	return a;
}
function ka(e, t, n, r) {
	let i = t.find((e) => e && e.index === n);
	if (i) {
		if (e === "horizontal") return r.y == null ? {
			x: 0,
			y: 0
		} : {
			x: i.coordinate,
			y: r.y
		};
		if (e === "vertical") return r.x == null ? {
			x: 0,
			y: 0
		} : {
			x: r.x,
			y: i.coordinate
		};
		if (e === "centric") {
			let e = i.coordinate, { cx: t, cy: n, radius: a } = r;
			return t == null || n == null || a == null ? {
				x: 0,
				y: 0
			} : {
				...r,
				...yt(t, n, a, e),
				angle: e,
				radius: a
			};
		}
		let t = i.coordinate, { cx: n, cy: a, angle: o } = r;
		return n == null || a == null || o == null ? {
			x: 0,
			y: 0
		} : {
			...r,
			...yt(n, a, t, o),
			angle: o,
			radius: t
		};
	}
	return {
		x: 0,
		y: 0
	};
}
// packages/ui-vue2/dist/lib/vendor/vccs/dist/es/events/useItemInteractions.js
function Aa() {
	let e = M();
	function t(t) {
		let { key: n } = t, r = e.targets.value;
		if (n === "Escape") {
			e.clear("keyboard");
			return;
		}
		let i = e.source.index.value ?? -1;
		if (n === "Enter") {
			r[i]?.onClick?.(t);
			return;
		}
		let a;
		if (n === "Home") a = 0;
		else if (n === "End") a = r.length - 1;
		else if (n === "ArrowRight" || n === "ArrowDown") a = Math.min(i + 1, r.length - 1);
		else if (n === "ArrowLeft" || n === "ArrowUp") a = Math.max(i - 1, 0);
		else return;
		let o = r[a];
		o && e.activate("keyboard", {
			active: !0,
			index: o.index,
			coordinate: o.coordinate,
			configuration: o.entry?.value
		});
	}
	function n(t) {
		let n = t.touches[0];
		if (!n) return;
		let r = document.elementFromPoint(n.clientX, n.clientY);
		if (!r) return;
		let i = r.getAttribute(Ca), a = i === null ? null : Number(i), o = a === null ? void 0 : e.targets.value.find((e) => e.index === a);
		e.activate("hover", {
			type: "item",
			index: a,
			coordinate: o?.coordinate,
			configuration: o?.entry?.value
		});
	}
	function r() {}
	return {
		click: r,
		move: r,
		focus: r,
		keyDown: t,
		touchMove: n
	};
}
// packages/ui-vue2/dist/lib/vendor/vccs/dist/es/utils/pointer.js
function ja(e) {
	let t = e.currentTarget, n = t.getBoundingClientRect(), r = n.width / t.offsetWidth, i = n.height / t.offsetHeight;
	return {
		chartX: Math.round((e.clientX - n.left) / r),
		chartY: Math.round((e.clientY - n.top) / i)
	};
}
// packages/ui-vue2/dist/lib/vendor/vccs/dist/es/events/useChartInteractions.js
function Ma() {
	let e = W(), t = e.tooltip;
	function n(n, r) {
		let i = wa(n, e.inputs.layout(), e.polarLayout.viewBox.value, t.axisType.value, t.axis.value?.reversedRange.value, t.ticks.value, t.orderedTicks.value, e.offset.value);
		if (i || !n || !(r instanceof Element)) return i;
		let a = r.closest(".v-charts-radial-bar .v-charts-sector")?.getAttribute(Ca);
		if (a != null) return {
			activeIndex: Number(a),
			activeCoordinate: {
				x: n.chartX,
				y: n.chartY
			}
		};
	}
	function r(e) {
		return t.coordinateFor(t.targets.value.find((t) => t.index === e));
	}
	function i(e, r) {
		if (t.eventType.value === "axis") {
			let i = n(e, r);
			i?.activeIndex != null && t.activate("click", {
				type: "axis",
				index: i.activeIndex,
				coordinate: i.activeCoordinate
			});
		}
	}
	function a(e, r) {
		let i = t.eventType.value, a = n(e, r);
		i === "axis" && (a?.activeIndex == null ? t.clear("hover") : t.activate("hover", {
			type: "axis",
			index: a.activeIndex,
			coordinate: a.activeCoordinate
		}));
	}
	let { keyDown: o } = Aa();
	function s(n) {
		let { key: i } = n;
		if (e.options.value.accessibilityLayer === !1) return;
		if (t.eventType.value === "item") {
			o(n);
			return;
		}
		let a = {
			index: t.target.value?.index ?? null,
			active: t.source.active.value,
			dataKey: t.target.value?.entry?.value?.settings.dataKey
		};
		if (i !== "ArrowRight" && i !== "ArrowLeft" && i !== "Enter") return;
		let s = t.source.index.value ?? 0, c = t.ticks.value;
		if (!c?.length) return;
		if (i === "Enter") {
			let e = r(a.index);
			t.activate("keyboard", {
				type: "axis",
				active: !a.active,
				index: a.index,
				coordinate: e
			});
			return;
		}
		let l = e.direction.value === "left-to-right" ? 1 : -1, u = s + (i === "ArrowRight" ? 1 : -1) * l;
		if (u >= c.length || u < 0) return;
		let d = r(u);
		t.activate("keyboard", {
			type: "axis",
			active: !0,
			index: u,
			coordinate: d
		});
	}
	function c() {
		if (e.options.value.accessibilityLayer === !1 || t.eventType.value === "item") return;
		let n = {
			index: t.target.value?.index ?? null,
			active: t.source.active.value
		};
		if (!n.active && n.index == null) {
			let e = r(0);
			t.activate("keyboard", {
				type: "axis",
				active: !0,
				index: 0,
				coordinate: e
			});
		}
	}
	function l(e) {
		let r = e.touches[0];
		if (!r) return;
		let i = t.eventType.value;
		if (i === "axis") {
			let i = n(ja({
				clientX: r.clientX,
				clientY: r.clientY,
				currentTarget: e.currentTarget
			}));
			i?.activeIndex != null && t.activate("hover", {
				type: "axis",
				index: i.activeIndex,
				coordinate: i.activeCoordinate
			});
		} else if (i === "item") {
			let e = document.elementFromPoint(r.clientX, r.clientY);
			if (!e || !e.getAttribute) return;
			let n = e.getAttribute(Ca), i = n === null ? null : Number(n), a = i === null ? void 0 : t.targets.value.find((e) => e.index === i);
			t.activate("hover", {
				type: "item",
				index: i,
				configuration: a?.entry?.value,
				coordinate: a?.coordinate
			});
		}
	}
	return {
		click: i,
		move: a,
		keyDown: s,
		focus: c,
		touchMove: l
	};
}
// packages/ui-vue2/dist/lib/vendor/vccs/dist/es/events/useChartCallbacks.js
function Na() {
	let e = M(), t = e.source, n = a(() => {
		let n = t.active.value ? e.target.value : void 0, r = n ? n.payloadKey ?? String(n.index) : null;
		return {
			activeCoordinate: t.coordinate.value,
			activeDataKey: e.target.value?.entry?.value?.settings.dataKey,
			activeIndex: r,
			activeLabel: t.label.value,
			activeTooltipIndex: r,
			isTooltipActive: t.active.value
		};
	});
	return (e, t) => {
		e && e({ ...n.value }, t);
	};
}
// packages/ui-vue2/dist/lib/vendor/vccs/dist/es/chart/ChartWrapper.js
var Pa = {
	accessibilityLayer: {
		type: Boolean,
		default: !1
	},
	title: String,
	desc: String,
	descriptionId: String,
	role: String,
	tabIndex: Number,
	class: G,
	height: {
		type: Number,
		required: !0
	},
	isResponsive: {
		type: Boolean,
		default: !1
	},
	boxStyle: {
		type: Object,
		required: !0
	},
	interactive: {
		type: Boolean,
		default: !0
	},
	style: { type: [
		String,
		Object,
		Array
	] },
	width: {
		type: Number,
		required: !0
	}
}, Fa = /* @__PURE__ */ T({
	name: "ChartWrapper",
	props: {
		...Pa,
		interactions: {
			type: Object,
			required: !0
		}
	},
	inheritAttrs: !1,
	emits: {
		...ba,
		resize: (e, t) => !0
	},
	setup(t, { slots: n, emit: r, attrs: i }) {
		let a = c(), o = M(), l = Na(), u = t.interactions, d = C(null);
		Re({ portal: d });
		let f = (e) => {
			d.value = e instanceof HTMLDivElement ? e : null;
		};
		Fe(d), s(() => t.isResponsive ? d.value : null, (e, t, n) => {
			e && n(Ge(e, (e) => {
				let t = e[0]?.contentRect;
				t && r("resize", t.width, t.height);
			}).stop);
		}, {
			immediate: !0,
			flush: "post"
		});
		let p = (e) => {
			let t = ja(e);
			t && u.click(t, e.target), l((e, t) => r("click", e, t), e);
		}, m = (e) => {
			let t = ja(e);
			t && u.move(t, e.target), l((e, t) => r("mouseenter", e, t), e);
		}, h = (e) => {
			o.clear("hover"), l((e, t) => r("mouseleave", e, t), e);
		}, g = (e) => {
			let t = ja(e);
			t && u.move(t, e.target), l((e, t) => r("mousemove", e, t), e);
		}, _ = C(!1), v = !1, y = (e) => {
			e.target === d.value && t.accessibilityLayer && (_.value = !v && d.value.matches(":focus-visible"), _.value && u.focus());
		}, b = () => {
			_.value = !1, v = !1;
		}, x = () => {
			v = !0, _.value = !1;
		}, S = (e) => {
			e.target === d.value && t.accessibilityLayer && (v = !1, _.value = !0, [
				"ArrowRight",
				"ArrowDown",
				"ArrowLeft",
				"ArrowUp",
				"Home",
				"End",
				"Escape",
				"Enter"
			].includes(e.key) && e.preventDefault(), u.keyDown(e));
		}, w = (e) => {
			l((e, t) => r("contextmenu", e, t), e);
		}, T = (e) => {
			l((e, t) => r("dblclick", e, t), e);
		}, D = (e) => {
			x(), l((e, t) => r("mousedown", e, t), e);
		}, ee = (e) => {
			l((e, t) => r("mouseup", e, t), e);
		}, O = (e) => {
			l((e, t) => r("touchstart", e, t), e);
		}, te = (e) => {
			u.touchMove(e), l((e, t) => r("touchmove", e, t), e);
		}, k = (e) => {
			l((e, t) => r("touchend", e, t), e);
		};
		return () => e("div", E(i, {
			"data-slot": "chart",
			class: ["v-charts-wrapper", t.class],
			style: [
				t.boxStyle,
				t.style,
				!t.interactive && { pointerEvents: "none" },
				_.value && {
					outline: "2px solid var(--v-charts-focus, Highlight)",
					outlineOffset: "2px"
				}
			],
			role: t.accessibilityLayer ? t.role ?? "application" : void 0,
			tabindex: t.accessibilityLayer ? t.tabIndex ?? 0 : void 0,
			"aria-label": t.accessibilityLayer ? t.title : void 0,
			"aria-describedby": t.accessibilityLayer ? t.descriptionId ?? (t.desc ? a : void 0) : void 0,
			"data-focus-visible": _.value ? "" : void 0,
			onBlur: b,
			onPointerdown: x,
			onClick: p,
			onContextmenu: w,
			onDblclick: T,
			onFocus: y,
			onKeydown: S,
			onMousedown: D,
			onMouseenter: m,
			onMouseleave: h,
			onMousemove: g,
			onMouseup: ee,
			onTouchend: k,
			onTouchmove: te,
			onTouchstart: O,
			ref: f
		}), [
			t.desc && e("span", {
				id: a,
				hidden: !0
			}, [t.desc]),
			n.default?.(),
			t.accessibilityLayer && e("div", {
				"aria-live": "polite",
				"aria-atomic": "true",
				style: {
					position: "absolute",
					width: "1px",
					height: "1px",
					padding: 0,
					margin: "-1px",
					overflow: "hidden",
					clipPath: "inset(50%)",
					whiteSpace: "nowrap",
					border: 0
				}
			}, [o.announcement.value])
		]);
	}
});
// packages/ui-vue2/dist/lib/vendor/vccs/dist/es/chart/ChartsWrapper.js
function Ia(e) {
	return typeof e == "function" || Object.prototype.toString.call(e) === "[object Object]" && !w(e);
}
var La = /* @__PURE__ */ T({
	name: "ChartsWrapper",
	props: Pa,
	inheritAttrs: !1,
	emits: {
		...ba,
		resize: (e, t) => !0
	},
	setup(t, { attrs: n, slots: r, emit: i }) {
		let a = Ma();
		return Qe(W()), () => e(Fa, E(n, t, xa(i), {
			interactions: a,
			onResize: (e, t) => i("resize", e, t)
		}), Ia(r) ? r : { default: () => [r] });
	}
}), Ra = {
	width: "100%",
	height: "100%"
};
// packages/ui-vue2/dist/lib/vendor/vccs/dist/es/chart/chartRoot.js
function za({ chartName: t, title: n, defaultTooltipEventType: r = "axis", validateTooltipEventTypes: i = ["axis"], ...a }) {
	let o = {
		...ya,
		...a
	}, s = n ?? t.replace(/Chart$/, " chart").replace("RadialBar", "Radial bar");
	return function(n, { attrs: a, slots: c, emit: l }) {
		Tn(n);
		let { effectiveWidth: u, effectiveHeight: d, hasValidSize: p, handleResize: m, isResponsive: h, measured: g, boxStyle: _ } = ma(n), v = qe({
			data: () => p.value ? n.data : void 0,
			layout: () => n.layout,
			size: () => ({
				width: u.value,
				height: d.value
			}),
			margin: () => n.margin,
			options: () => n.compact ? Q : {
				accessibilityLayer: n.accessibilityLayer,
				barCategoryGap: n.barCategoryGap ?? Q.barCategoryGap,
				barGap: n.barGap ?? Q.barGap,
				barSize: n.barSize,
				class: n.class,
				maxBarSize: n.maxBarSize,
				reverseStackOrder: n.reverseStackOrder,
				stackOffset: n.stackOffset,
				syncId: n.syncId,
				syncMethod: n.syncMethod
			},
			polar: () => n.layout === "centric" || n.layout === "radial" ? {
				cx: n.cx ?? Q.cx,
				cy: n.cy ?? Q.cy,
				startAngle: n.startAngle ?? Q.startAngle,
				endAngle: n.endAngle ?? Q.endAngle,
				innerRadius: n.innerRadius ?? Q.innerRadius,
				outerRadius: n.outerRadius ?? Q.outerRadius
			} : null,
			tooltip: () => ({
				chartName: t,
				capabilities: o,
				defaultTooltipEventType: r,
				validateTooltipEventTypes: i
			})
		});
		ct(v), Ke();
		let y = ee(n), b = nt("v-charts-desc");
		return () => {
			let { compact: t, title: r, desc: i } = n, o = { ...a };
			if (t) return p.value ? e(f, null, [e(fe, E({ layers: !0 }, a, {
				class: n.class,
				style: n.style
			}, { role: n.accessibilityLayer ? void 0 : n.role ?? "img" }, {
				width: u.value,
				height: d.value,
				title: r,
				desc: i
			}), { default: () => [e(Sa, { clipPathId: y }, null), c.default?.()] })]) : null;
			if (!h.value && !p.value) return null;
			n.accessibilityLayer && (delete o.tabindex, delete o.role);
			let v = {}, x = {};
			for (let [e, t] of Object.entries(o)) e.startsWith("on") && typeof t == "function" ? v[e] = t : x[e] = t;
			return e(f, null, [e(La, E({
				accessibilityLayer: n.accessibilityLayer,
				tabIndex: n.tabIndex,
				role: n.role,
				title: r ?? s,
				descriptionId: i ? b : void 0,
				isResponsive: h.value,
				boxStyle: _.value,
				interactive: !h.value || g.value,
				onResize: m,
				style: n.style,
				class: n.class,
				width: u.value,
				height: d.value
			}, v, xa(l)), { default: () => [p.value && e(fe, E({ layers: !0 }, {
				...x,
				role: n.accessibilityLayer ? void 0 : n.role ?? "img",
				"aria-label": n.accessibilityLayer ? void 0 : r ?? s,
				"aria-describedby": i ? b : void 0
			}, {
				descriptionId: b,
				width: u.value,
				height: d.value,
				title: r,
				desc: i,
				style: Ra
			}), { default: () => [e(Sa, { clipPathId: y }, null), c.default?.()] }), c.tooltip?.()] })]);
		};
	};
}
function Ba(e) {
	return {
		name: e.chartName,
		inheritAttrs: !1,
		emits: ba,
		setup: za(e)
	};
}
// packages/ui-vue2/dist/lib/vendor/vccs/dist/es/chart/AreaChart.js
var Va = Ba({
	chartName: "AreaChart",
	categoryScale: "point",
	series: ["area"]
}), Ha = /* @__PURE__ */ Y(T({
	...Va,
	props: va,
	setup: (e, t) => Va.setup(e, t)
})), Ua = Ba({
	chartName: "ComposedChart",
	title: "Chart",
	categoryScale: "auto",
	series: ["line", "area"],
	defaultTooltipEventType: "axis",
	validateTooltipEventTypes: ["axis"]
}), Wa = /* @__PURE__ */ Y(T({
	...Ua,
	props: va,
	setup: (e, t) => Ua.setup(e, t)
})), Ga = Ba({
	chartName: "LineChart",
	categoryScale: "point",
	series: ["line"],
	defaultTooltipEventType: "axis",
	validateTooltipEventTypes: ["axis", "item"]
}), Ka = /* @__PURE__ */ Y(T({
	...Ga,
	props: va,
	setup: (e, t) => Ga.setup(e, t)
})), qa = /* @__PURE__ */ z("Area", Mr), Ja = /* @__PURE__ */ z("AreaChart", Ha), Ya = /* @__PURE__ */ z("Bar", Di), Xa = /* @__PURE__ */ z("CartesianGrid", Bi), Za = /* @__PURE__ */ z("ComposedChart", Wa), Qa = /* @__PURE__ */ z("Line", Xi), $a = /* @__PURE__ */ z("LineChart", Ka), eo = /* @__PURE__ */ z("ReferenceLine", ta), to = /* @__PURE__ */ z("Scatter", la), no = /* @__PURE__ */ z("XAxis", Jr), ro = /* @__PURE__ */ z("YAxis", Zr);
export { Za as a, eo as c, ro as d, Xa as i, to as l, Ja as n, $a as o, Ya as r, Qa as s, qa as t, no as u };
