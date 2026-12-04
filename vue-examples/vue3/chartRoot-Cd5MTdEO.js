import { $s as e, Ac as t, As as n, Bc as r, Bs as i, Cc as a, Cs as o, Dc as s, Ds as c, Ec as l, Es as u, Fs as d, Gs as f, Hs as p, Ic as m, Is as h, Js as g, Lc as _, Ls as v, Mc as y, Ms as b, Nc as x, Ns as S, Oc as C, Os as ee, Pc as w, Ps as T, Qo as E, Rc as D, Rs as O, Sc as k, Tc as A, Ts as te, Us as j, Vc as M, Vs as N, Ws as ne, Ys as re, _c as P, _s as F, ac as ie, bc as ae, bs as oe, cc as se, cs as ce, dc as le, ds as ue, ec as de, es as fe, fc as pe, fs as me, gc as he, gs as ge, hc as _e, hs as ve, ic as ye, is as I, jc as be, js as xe, kc as Se, ks as Ce, lc as we, ls as Te, mc as Ee, nc as De, oc as Oe, os as ke, pc as Ae, ps as je, qs as Me, rc as Ne, rs as Pe, sc as Fe, ss as Ie, tc as Le, uc as Re, us as L, vc as ze, wc as Be, ws as Ve, xc as He, xs as Ue, yc as We, ys as Ge, zs as Ke } from "./isolated-B96tTngu.js";
import { Cn as qe, Ct as Je, Jt as R, K as z, Nt as Ye, Ot as Xe, Qt as Ze, St as Qe, V as $e, Wt as et, X as tt, Zt as nt, at as rt, ct as it, dt as B, et as V, ft as at, kt as ot, nt as H, qt as st, rt as ct, st as U, tn as lt, vt as ut, wt as dt, xt as ft } from "./PopperRoot-B1MCp0uD.js";
// packages/ui-vue/node_modules/vccs/dist/es/utils/theme.mjs
var pt = [
	"#2563eb",
	"#f97316",
	"#14b8a6",
	"#a855f7",
	"#f59e0b",
	"#ec4899",
	"#06b6d4",
	"#84cc16"
];
function mt(e) {
	let t = Math.max(0, e) % pt.length;
	return `var(--v-charts-series-${t + 1}, var(--v-charts-series, ${pt[t]}))`;
}
// packages/ui-vue/node_modules/es-toolkit/dist/compat/_internal/toArray.mjs
function ht(e) {
	return Array.isArray(e) ? e : Array.from(e);
}
// packages/ui-vue/node_modules/es-toolkit/dist/array/last.mjs
function gt(e) {
	return e[e.length - 1];
}
// packages/ui-vue/node_modules/es-toolkit/dist/compat/array/last.mjs
function _t(e) {
	if (C(e) && e.length !== 0) return gt(ht(e));
}
// packages/ui-vue/node_modules/es-toolkit/dist/function/noop.mjs
function vt() {}
// packages/ui-vue/node_modules/es-toolkit/dist/predicate/isPlainObject.mjs
function yt(e) {
	if (!e || typeof e != "object") return !1;
	let t = Object.getPrototypeOf(e);
	return t !== null && t !== Object.prototype && Object.getPrototypeOf(t) !== null ? !1 : Object.prototype.toString.call(e) === "[object Object]";
}
// packages/ui-vue/node_modules/vccs/dist/es/utils/env.mjs
function bt() {
	return typeof document > "u";
}
// packages/ui-vue/node_modules/vccs/dist/es/utils/attrs.mjs
var xt = 2e4, W = /* @__PURE__ */ new Map(), St = /* @__PURE__ */ new WeakMap(), Ct, wt = {
	position: "absolute",
	top: "-20000px",
	left: "0px",
	padding: "0px",
	margin: "0px",
	border: "none",
	whiteSpace: "pre"
}, Tt = "v-charts_measurement_span";
function Et(e) {
	let t = { ...e };
	return Object.keys(t).forEach((e) => {
		t[e] || delete t[e];
	}), t;
}
function Dt(e) {
	let t = St.get(e);
	return t === void 0 && (t = JSON.stringify(Et(e)), St.set(e, t)), t;
}
function G(e, t = {}, n = !bt()) {
	if (e == null || !n) return {
		width: 0,
		height: 0
	};
	let r = Dt(t), i = `${r}\u0000${e}`, a = W.get(i);
	if (a) return a;
	try {
		let n = document.getElementById(Tt);
		n || (n = document.createElement("span"), n.setAttribute("id", Tt), n.setAttribute("aria-hidden", "true"), document.body.appendChild(n), Ct = void 0), Ct !== r && (n.removeAttribute("style"), Object.assign(n.style, {
			...wt,
			...Et(t)
		}), Ct = r), n.textContent = `${e}`;
		let a = n.getBoundingClientRect(), o = {
			width: a.width,
			height: a.height
		};
		if (W.size >= xt) {
			let e = xt / 4;
			for (let t of W.keys()) if (W.delete(t), --e <= 0) break;
		}
		return W.set(i, o), o;
	} catch {
		return {
			width: 0,
			height: 0
		};
	}
}
// packages/ui-vue/node_modules/vccs/dist/es/utils/ReduceCSSCalc.mjs
var Ot = /(-?\d+(?:\.\d+)?[a-z%]*)([*/])(-?\d+(?:\.\d+)?[a-z%]*)/i, kt = /(-?\d+(?:\.\d+)?[a-z%]*)([+-])(-?\d+(?:\.\d+)?[a-z%]*)/i, At = /^px|cm|vh|vw|em|rem|%|mm|in|pt|pc|ex|ch|vmin|vmax|Q$/, jt = /(-?\d+(?:\.\d+)?)([a-z%]+)?/i, Mt = {
	cm: 96 / 2.54,
	mm: 96 / 25.4,
	pt: 96 / 72,
	pc: 16,
	in: 96,
	Q: 96 / 101.6,
	px: 1
}, Nt = Object.keys(Mt), K = "NaN";
function Pt(e, t) {
	return e * Mt[t];
}
var Ft = class e {
	static parse(t) {
		let [, n, r] = jt.exec(t) ?? [];
		return new e(parseFloat(n), r ?? "");
	}
	constructor(e, t) {
		this.num = e, this.unit = t, this.num = e, this.unit = t, x(e) && (this.unit = ""), t !== "" && !At.test(t) && (this.num = NaN, this.unit = ""), Nt.includes(t) && (this.num = Pt(e, t), this.unit = "px");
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
		return x(this.num);
	}
};
function It(e) {
	if (e.includes(K)) return K;
	let t = e;
	for (; t.includes("*") || t.includes("/");) {
		let [, e, n, r] = Ot.exec(t) ?? [], i = Ft.parse(e ?? ""), a = Ft.parse(r ?? ""), o = n === "*" ? i.multiply(a) : i.divide(a);
		if (o.isNaN()) return K;
		t = t.replace(Ot, o.toString());
	}
	for (; t.includes("+") || /.-\d+(?:\.\d+)?/.test(t);) {
		let [, e, n, r] = kt.exec(t) ?? [], i = Ft.parse(e ?? ""), a = Ft.parse(r ?? ""), o = n === "+" ? i.add(a) : i.subtract(a);
		if (o.isNaN()) return K;
		t = t.replace(kt, o.toString());
	}
	return t;
}
var Lt = /\(([^()]*)\)/;
function Rt(e) {
	let t = e, n;
	for (; (n = Lt.exec(t)) != null;) {
		let [, e] = n;
		t = t.replace(Lt, It(e));
	}
	return t;
}
function zt(e) {
	let t = e.replace(/\s+/g, "");
	return t = Rt(t), t = It(t), t;
}
function Bt(e) {
	try {
		return zt(e);
	} catch {
		return K;
	}
}
function Vt(e) {
	let t = Bt(e.slice(5, -1));
	return t === K ? "" : t;
}
// packages/ui-vue/node_modules/vccs/dist/es/components/Text.vue_vue_type_script_setup_true_lang.mjs
var Ht = [
	"x",
	"y",
	"transform",
	"text-anchor",
	"fill"
], Ut = ["x", "dy"], Wt = /* @__PURE__ */ H({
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
		let t = e, n = Xe(), r = z(() => be(n)), i = N(), a = /[ \f\n\r\t\v\u2028\u2029]+/;
		function o(e, t, n) {
			let r = [];
			return e != null && (r = t ? e.toString().split("") : e.toString().split(a)), {
				wordsWithComputedWidth: r.map((e) => ({
					word: e,
					width: G(e, n, i.value).width
				})),
				spaceWidth: t ? 0 : G("\xA0", n, i.value).width
			};
		}
		function s(e, t, n, r, i, a, s, c) {
			let l = typeof e == "number", u = t, d = (e = []) => e.reduce((e, { word: t, width: n }) => {
				let r = e[e.length - 1];
				return r && (s == null || c || r.width + n + a < Number(s)) ? (r.words.push(t), r.width += n + a) : e.push({
					words: [t],
					width: n
				}), e;
			}, []), f = d(i), p = (e) => e.reduce((e, t) => e.width > t.width ? e : t);
			if (!l || c || !(f.length > e || p(f).width > Number(s))) return f;
			let m = (t) => {
				let { wordsWithComputedWidth: i } = o(u.slice(0, t) + "…", r, n), a = d(i);
				return [a.length > e || p(a).width > Number(s), a];
			}, h = 0, g = u.length - 1, _ = 0, v;
			for (; h <= g && _ <= u.length - 1;) {
				let e = Math.floor((h + g) / 2), [t, n] = m(e - 1), [r] = m(e);
				if (!t && !r && (h = e + 1), t && r && (g = e - 1), !t && r) {
					v = n;
					break;
				}
				_++;
			}
			return v || f;
		}
		function c({ width: e, scaleToFit: t, value: n, style: r, breakAll: i, maxLines: c }) {
			if (e || t) {
				let a = o(n, i, r);
				return s(c, n, r, i, a.wordsWithComputedWidth, a.spaceWidth, e, t);
			}
			return [{ words: n == null ? [] : n.toString().split(a) }];
		}
		let l = z(() => c({
			width: t.width,
			scaleToFit: t.scaleToFit,
			value: t.value,
			style: t.style,
			breakAll: t.breakAll,
			maxLines: t.maxLines
		})), u = z(() => Number(t.x) + (typeof t.dx == "number" ? t.dx : 0)), d = z(() => Number(t.y) + (typeof t.dy == "number" ? t.dy : 0)), f = z(() => {
			switch (t.verticalAnchor) {
				case "start": return Vt(`calc(${t.capHeight})`);
				case "middle": return Vt(`calc(${(l.value.length - 1) / 2} * -${t.lineHeight} + (${t.capHeight} / 2))`);
				default: return Vt(`calc(${l.value.length - 1} * -${t.lineHeight})`);
			}
		}), p = z(() => {
			let e = [];
			return t.scaleToFit && l.value[0]?.width && t.width && e.push(`scale(${Number(t.width) / l.value[0].width})`), t.angle && e.push(`rotate(${t.angle}, ${u.value}, ${d.value})`), e.join(" ");
		});
		return (e, n) => (ft(), tt("text", B(r.value, {
			x: u.value,
			y: d.value,
			transform: p.value || void 0,
			"text-anchor": t.textAnchor,
			fill: t.fill && t.fill.includes("url") ? "var(--v-charts-text, #808080)" : t.fill,
			class: "v-charts-text",
			style: t.style
		}), [dt(e.$slots, "default", {}, () => [(ft(!0), tt($e, null, Je(l.value, (e, n) => (ft(), tt("tspan", {
			key: n,
			x: u.value,
			dy: n === 0 ? f.value : t.lineHeight
		}, qe(e.words.join(t.breakAll ? "" : " ")), 9, Ut))), 128))])], 16, Ht));
	}
});
// packages/ui-vue/node_modules/vccs/dist/es/utils/attributes.mjs
/* @__NO_SIDE_EFFECTS__ */
function q(e) {
	return e;
}
var Gt = {
	id: { type: String },
	data: { type: Array },
	valueAccessor: {
		type: Function,
		default: (e) => Array.isArray(e.value) ? _t(e.value) : e.value
	},
	clockWise: { type: Boolean },
	dataKey: { type: [String, Function] },
	textBreakAll: { type: Boolean },
	position: { type: [String, Object] },
	offset: { type: Number },
	angle: { type: Number },
	formatter: { type: Function }
}, Kt = {
	id: { type: String },
	class: {
		...y,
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
}, qt = {
	...Kt,
	parentViewBox: { type: Object },
	index: { type: Number }
}, Jt = /* @__PURE__ */ H({
	name: "VChartsLayer",
	inheritAttrs: !1,
	setup(e, { attrs: t, slots: n }) {
		return () => V("g", B(be(t), { class: "v-charts-layer" }), [n.default?.()]);
	}
});
// packages/ui-vue/node_modules/vccs/dist/es/utils/chart.mjs
function Yt(e, t, n) {
	return xe(typeof t == "function" ? e : Ze(e), t, n);
}
// packages/ui-vue/node_modules/vccs/dist/es/components/label/utils.mjs
function Xt(e) {
	let { cx: t, cy: n, angle: r, startAngle: i, endAngle: a, r: o, radius: s, innerRadius: c, outerRadius: l, x: u, y: d, top: f, left: p, width: h, height: g, clockWise: _, labelViewBox: v } = e;
	if (v) return v;
	if (m(h) && m(g)) {
		if (m(u) && m(d)) return {
			x: u,
			y: d,
			width: h,
			height: g
		};
		if (m(f) && m(p)) return {
			x: f,
			y: p,
			width: h,
			height: g
		};
	}
	if (m(u) && m(d)) return {
		x: u,
		y: d,
		width: 0,
		height: 0
	};
	if (m(t) && m(n)) return {
		cx: t,
		cy: n,
		startAngle: i || r || 0,
		endAngle: a || r || 0,
		innerRadius: c || 0,
		outerRadius: l || s || o || 0,
		clockWise: _
	};
	if (e.viewBox) return e.viewBox;
}
function Zt(e) {
	if ("cx" in e && m(e.cx)) return {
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
function Qt(e) {
	return "cx" in e;
}
function $t(e, t) {
	return n(t - e) * Math.min(Math.abs(t - e), 360);
}
function en(e, t, n, r, i, a) {
	let { offset: o = 5, class: s, id: c } = e, { cx: l, cy: d, innerRadius: f, outerRadius: p, startAngle: m, endAngle: h, clockWise: g } = i, _ = (f + p) / 2, v = $t(m, h), y = v >= 0 ? 1 : -1, b, x;
	switch (t) {
		case "insideStart":
			b = m + y * o, x = g;
			break;
		case "insideEnd":
			b = h - y * o, x = !g;
			break;
		case "end":
			b = h + y * o, x = g;
			break;
		default: throw Error(`Unsupported position ${t}`);
	}
	x = v <= 0 ? x : !x;
	let S = u(l, d, _, b), C = u(l, d, _, b + (x ? 1 : -1) * 359), ee = `M${S.x},${S.y} A${_},${_},0,1,${+!x},${C.x},${C.y}`, w = c ?? a;
	return V("text", B({ "data-slot": "label" }, r, {
		"dominant-baseline": "central",
		class: ["v-charts-radial-bar-label", s]
	}), [V("defs", null, [V("path", {
		id: w,
		d: ee
	}, null)]), V("textPath", { "xlink:href": `#${w}` }, [n])]);
}
function tn(e, t) {
	let { offset: n = 5, position: r } = e, { cx: i, cy: a, innerRadius: o, outerRadius: s, startAngle: c, endAngle: l } = t, d = (c + l) / 2;
	if (r === "outside") {
		let { x: e, y: t } = u(i, a, s + n, d);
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
	let f = (o + s) / 2, { x: p, y: m } = u(i, a, f, d);
	return {
		x: p,
		y: m,
		textAnchor: "middle",
		verticalAnchor: "middle"
	};
}
function nn(e, t) {
	let { offset: n = 5, position: r } = e, i = e.parentViewBox && Zt(e.parentViewBox), a = i && !Qt(i) ? i : void 0, { x: o, y: s, width: c, height: l } = t, u = l >= 0 ? 1 : -1, d = u * n, f = u > 0 ? "end" : "start", p = u > 0 ? "start" : "end", h = c >= 0 ? 1 : -1, g = h * n, v = h > 0 ? "end" : "start", y = h > 0 ? "start" : "end";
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
			x: o - g,
			y: s + l / 2,
			textAnchor: v,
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
			x: o + c + g,
			y: s + l / 2,
			textAnchor: y,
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
	let b = a ? {
		width: c,
		height: l
	} : {};
	if (r === "insideLeft") return {
		x: o + g,
		y: s + l / 2,
		textAnchor: y,
		verticalAnchor: "middle",
		...b
	};
	if (r === "insideRight") return {
		x: o + c - g,
		y: s + l / 2,
		textAnchor: v,
		verticalAnchor: "middle",
		...b
	};
	if (r === "insideTop") return {
		x: o + c / 2,
		y: s + d,
		textAnchor: "middle",
		verticalAnchor: p,
		...b
	};
	if (r === "insideBottom") return {
		x: o + c / 2,
		y: s + l - d,
		textAnchor: "middle",
		verticalAnchor: f,
		...b
	};
	if (r === "insideTopLeft") return {
		x: o + g,
		y: s + d,
		textAnchor: y,
		verticalAnchor: p,
		...b
	};
	if (r === "insideTopRight") return {
		x: o + c - g,
		y: s + d,
		textAnchor: v,
		verticalAnchor: p,
		...b
	};
	if (r === "insideBottomLeft") return {
		x: o + g,
		y: s + l - d,
		textAnchor: y,
		verticalAnchor: f,
		...b
	};
	if (r === "insideBottomRight") return {
		x: o + c - g,
		y: s + l - d,
		textAnchor: v,
		verticalAnchor: f,
		...b
	};
	let x = typeof r == "object" ? r : void 0;
	return x?.x != null && x.y != null && (m(x.x) || _(x.x)) && (m(x.y) || _(x.y)) ? {
		x: o + Ce(x.x, c),
		y: s + Ce(x.y, l),
		textAnchor: "end",
		verticalAnchor: "end",
		...b
	} : {
		x: o + c / 2,
		y: s + l / 2,
		textAnchor: "middle",
		verticalAnchor: "middle",
		...b
	};
}
// packages/ui-vue/node_modules/vccs/dist/es/context/polarLabelViewBoxContext.mjs
var rn = Symbol("polar-label-view-box");
function an() {
	return U(rn, z(() => void 0));
}
// packages/ui-vue/node_modules/vccs/dist/es/components/label/LabelView.mjs
var on = /* @__PURE__ */ H({
	name: "LabelView",
	props: qt,
	slots: Object,
	setup(e, { slots: t, attrs: n }) {
		let r = re("v-charts-radial-line"), i = o().viewBox, a = an();
		return () => {
			let { viewBox: o, value: s, position: c, textBreakAll: l, formatter: u } = e, d = o || a.value || i.value;
			if (!d || w(s) && !t.content) return null;
			let f = Zt(d);
			if (t.content) return t.content({
				...e,
				viewBox: f
			});
			let p = s;
			if (typeof u == "function" && (p = u(p)), Qt(f) && (c === "insideStart" || c === "insideEnd" || c === "end")) return en(e, c, p, n, f, r);
			let m = Qt(f) ? tn(e, f) : nn(e, f), h = n.textAnchor != null && (n.textAnchor === "start" || n.textAnchor === "middle" || n.textAnchor === "end") ? n.textAnchor : m.textAnchor;
			return V(Wt, B({
				"data-slot": "label",
				class: ["v-charts-label", e.class]
			}, n, m, {
				textAnchor: h,
				angle: e.angle,
				breakAll: l,
				value: p
			}), null);
		};
	}
}), sn = Symbol("v-charts-cartesian-label-list");
function cn(e) {
	return Qe(sn, e), e;
}
function ln(e) {
	let t = U(sn, e);
	if (t === void 0) throw Error("vccs: useCartesianLabelListData requires its provider.");
	return t;
}
// packages/ui-vue/node_modules/vccs/dist/es/components/label/LabelListView.mjs
function un(e) {
	return typeof e == "function" || Object.prototype.toString.call(e) === "[object Object]" && !it(e);
}
var dn = /* @__PURE__ */ H({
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
	setup(e, { slots: t }) {
		let n = b(), r = ne("label"), i = ln(null);
		return () => {
			let a, o = e.item, s = e.svgAttrs, { dataKey: c, valueAccessor: l, clockWise: u, id: d, formatter: f, ...p } = o, m = o.data ?? i?.value;
			if (!m || !m.length) return null;
			let h = V(Jt, { class: "v-charts-label-list" }, un(a = m.map((e, n) => {
				let r = w(c) ? l(e, n) : Yt(e && e.payload, c), i = typeof r == "number" || typeof r == "string" ? r : void 0, a = w(d) ? void 0 : `${d}-${n}`, o = Xt(w(u) ? e : {
					...e,
					clockWise: u
				}), m = typeof e.opacity == "number" ? { opacity: e.opacity } : void 0, h = t.content ?? t.label;
				if (h) return h({
					...p,
					formatter: f,
					...s,
					...m,
					...o,
					value: f ? r : i,
					index: n,
					key: `label-${String(e.key ?? n)}`
				});
				let g = e.fill != null && !("fill" in p) && !("fill" in s) ? e.fill : void 0;
				return V(on, B(p, s, g == null ? {} : { fill: g }, m, {
					id: a,
					parentViewBox: e.parentViewBox,
					value: f ? f(r) : i,
					viewBox: o,
					key: `label-${String(e.key ?? n)}`,
					index: n
				}), null);
			})) ? a : { default: () => [a] });
			return n(h, r);
		};
	}
}), fn = /* @__PURE__ */ q(/* @__PURE__ */ H({
	name: "LabelList",
	props: Gt,
	slots: Object,
	setup(e, { attrs: t, slots: n }) {
		let r = S(dn);
		return () => rt(r, {
			item: e,
			svgAttrs: t
		}, n);
	}
})), pn = Symbol("vccs-chart-animation");
function mn(e) {
	Qe(pn, e);
}
function hn() {
	return U(pn, {});
}
// packages/ui-vue/node_modules/vccs/dist/es/hooks/useSeriesProps.mjs
var gn = /* @__PURE__ */ new WeakMap();
function _n(e) {
	return gn.get(e);
}
function vn(e, t = []) {
	let n = L(), r = n.legend, i = Symbol("series-color"), a = z(() => mt((n.items.cartesian.entries.value.length ? n.items.cartesian.entries.value : n.items.polar.entries.value.filter((e) => e.type === "radar")).findIndex((e) => e.seriesId === i))), o = hn(), s = z(() => e.hide || e.dataKey !== void 0 && r.state.value.hidden.has(String(e.dataKey))), c = new Proxy(e, { get(n, r, i) {
		return (r === "fill" || r === "stroke") && t.includes(r) ? Reflect.get(n, r, i) ?? a.value : r === "hide" ? s.value : r === "isAnimationActive" ? e.isAnimationActive ?? o.isAnimationActive ?? !0 : r === "transition" ? e.transition ?? o.transition : Reflect.get(n, r, i);
	} });
	return t.length && gn.set(c, i), c;
}
// packages/ui-vue/node_modules/vccs/dist/es/events/itemEvents.mjs
function J(e) {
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
		provide: (e) => Qe(r, e),
		use: () => {
			let e = U(r);
			if (!e) throw Error("Item events require a graphical item owner");
			return e;
		}
	};
}
var yn = { "update:activeIndex": (e) => !0 }, bn = J(yn), xn = J({}), Sn = J({}), Cn = J({});
J(yn), J({}), J({}), J({});
// packages/ui-vue/node_modules/vccs/dist/es/core/coordinates.mjs
function wn(e, t) {
	if (!t || t.length !== 2 || !m(t[0]) || !m(t[1])) return e;
	let n = Math.min(t[0], t[1]), r = Math.max(t[0], t[1]), i = [e[0], e[1]];
	return (!m(e[0]) || e[0] < n) && (i[0] = n), (!m(e[1]) || e[1] > r) && (i[1] = r), i[0] > r && (i[0] = r), i[1] < n && (i[1] = n), i;
}
function Tn(e) {
	return e == null ? void 0 : String(e);
}
function En({ axis: e, ticks: t, bandSize: n, entry: i, index: a, dataKey: o }) {
	if (e.type === "category") {
		if (!e.allowDuplicatedCategory && e.dataKey && !w(i[e.dataKey])) {
			let r = ee(t, "value", i[e.dataKey]);
			if (r) return r.coordinate + n / 2;
		}
		return t[a] ? t[a].coordinate + n / 2 : null;
	}
	let s = xe(i, w(o) ? e.dataKey : o), c = r(s instanceof Date ? Number(s) : s);
	return c == null ? null : e.scale(c);
}
function Dn({ numericAxis: e }) {
	let t = e.scale.domain();
	if (e.type === "number") {
		let e = Math.min(t[0], t[1]), n = Math.max(t[0], t[1]);
		return e <= 0 && n >= 0 ? 0 : n < 0 ? n : e;
	}
	return t[0];
}
function On({ axis: e, ticks: t, offset: n, bandSize: i, entry: a, index: o }) {
	if (e.type === "category") return t[o] ? t[o].coordinate + n : null;
	let s = xe(a, e.dataKey, e.scale.domain()[o]), c = r(s instanceof Date ? Number(s) : s);
	return c == null ? null : e.scale(c) - i / 2 + n;
}
function kn(e, t) {
	return e != null && e.length > 0 && (!!t || e.length === 1);
}
function An(e) {
	return e && typeof e == "object" && "clipDot" in e ? !!e.clipDot : !0;
}
// packages/ui-vue/node_modules/vccs/dist/es/cartesian/useNeedsClip.mjs
function jn(e, t) {
	let n = L(), r = z(() => n.axis("xAxis", lt(e)).settings.value.allowDataOverflow), i = z(() => n.axis("yAxis", lt(t)).settings.value.allowDataOverflow);
	return {
		needClip: z(() => r.value || i.value),
		needClipX: r,
		needClipY: i
	};
}
// packages/ui-vue/node_modules/vccs/dist/es/animation/useAnimationCallbacks.mjs
function Mn(e, t) {
	let n = !0;
	return et(() => {
		n = !1;
	}), {
		onStart: () => {
			at(() => {
				n && e();
			});
		},
		onEnd: () => {
			at(() => {
				n && t();
			});
		}
	};
}
// packages/ui-vue/node_modules/es-toolkit/dist/predicate/isEqualWith.mjs
function Nn(e, t, n) {
	return Y(e, t, void 0, void 0, void 0, void 0, n);
}
function Y(e, t, n, r, i, a, o) {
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
		case "object": return X(e, t, a, o);
	}
	return X(e, t, a, o);
}
function X(t, n, r, i) {
	if (Object.is(t, n)) return !0;
	let o = l(t), s = l(n);
	if (o === "[object Arguments]" && (o = P), s === "[object Arguments]" && (s = P), o !== s) return !1;
	switch (o) {
		case ae: return t.toString() === n.toString();
		case he: {
			let e = t.valueOf(), r = n.valueOf();
			return Se(e, r);
		}
		case ie:
		case Fe:
		case He: return Object.is(t.valueOf(), n.valueOf());
		case ze: return t.source === n.source && t.flags === n.flags;
		case le: return t === n;
	}
	r ??= /* @__PURE__ */ new Map();
	let c = r.get(t), u = r.get(n);
	if (c != null && u != null) return c === n;
	r.set(t, n), r.set(n, t);
	try {
		switch (o) {
			case _e:
				if (t.size !== n.size) return !1;
				for (let [e, a] of t.entries()) if (!n.has(e) || !Y(a, n.get(e), e, t, n, r, i)) return !1;
				return !0;
			case We: {
				if (t.size !== n.size) return !1;
				let e = Array.from(t.values()), a = Array.from(n.values());
				for (let o = 0; o < e.length; o++) {
					let s = e[o], c = a.findIndex((e) => Y(s, e, void 0, t, n, r, i));
					if (c === -1) return !1;
					a.splice(c, 1);
				}
				return !0;
			}
			case De:
			case Be:
			case A:
			case k:
			case a:
			case ye:
			case Ee:
			case pe:
			case Ae:
			case Ne:
			case we:
			case Re:
				if (de(t) !== de(n) || t.length !== n.length) return !1;
				for (let e = 0; e < t.length; e++) if (!Y(t[e], n[e], e, t, n, r, i)) return !1;
				return !0;
			case Le: return t.byteLength === n.byteLength && X(new Uint8Array(t), new Uint8Array(n), r, i);
			case Oe: return t.byteLength !== n.byteLength || t.byteOffset !== n.byteOffset ? !1 : X(new Uint8Array(t), new Uint8Array(n), r, i);
			case se: return t.name === n.name && t.message === n.message;
			case P: {
				if (!(X(t.constructor, n.constructor, r, i) || yt(t) && yt(n))) return !1;
				let a = [...Object.keys(t), ...e(t)], o = [...Object.keys(n), ...e(n)];
				if (a.length !== o.length) return !1;
				for (let e = 0; e < a.length; e++) {
					let o = a[e], s = t[o];
					if (!Object.hasOwn(n, o) || !Y(s, n[o], o, t, n, r, i)) return !1;
				}
				return !0;
			}
			default: return !1;
		}
	} finally {
		r.delete(t), r.delete(n);
	}
}
// packages/ui-vue/node_modules/es-toolkit/dist/predicate/isEqual.mjs
function Pn(e, t) {
	return Nn(e, t, vt);
}
// packages/ui-vue/node_modules/vccs/dist/es/animation/useKeyedTransition.mjs
var Z = (e) => e < 0 ? 0 : e > 1 ? 1 : e;
function Fn(e, t) {
	let n = nt([]), r = nt(!1), a = Pe(), o = ct(), s = o == null, c = i(), l = T(), u = !1, d = f(), m = p(), h = j(), g, _ = !1, v = !1, y, b = /* @__PURE__ */ new Map(), x;
	t.followsSeries || Me().register(t.isActive);
	let S;
	function C() {
		S?.stop(), S = void 0;
	}
	function ee(e) {
		n.value = e.filter((e) => e.phase !== "exit").map(({ key: e, to: t }) => ({
			key: e,
			value: t,
			phase: "update"
		}));
	}
	function w(e) {
		let n = /* @__PURE__ */ new Map();
		return e.map((e, r) => {
			let i = t.key(e, r), a = n.get(i) ?? 0;
			return n.set(i, a + 1), {
				key: a === 0 ? i : `${String(i)}\u0000${a}`,
				value: e
			};
		});
	}
	function E(e) {
		x = e, C(), v = !1, n.value = w(e).map(({ key: e, value: t }) => ({
			key: e,
			value: t,
			phase: "update"
		})), r.value = !1;
	}
	function D(e, r) {
		let i = n.value, a = new Map(i.map((e) => [e.key, e.value])), o = w(e), s = new Set(o.map((e) => e.key)), c = (e, t) => {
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
	function O() {
		return {
			next: e(),
			active: t.isActive(),
			reduced: a.value,
			size: d(),
			dragging: m.value,
			seen: h.value
		};
	}
	function k(e) {
		if (!e) return;
		let { next: i, active: a, reduced: o, size: d, dragging: f, seen: p } = e, m = i ?? [];
		if (!s && !l && a) {
			n.value = D(m, t.reveal?.()).map(({ key: e, from: t }) => ({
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
			let e = D(m, t.reveal?.()).map(({ key: e, from: t }) => ({
				key: e,
				value: t,
				phase: "enter",
				progress: 0
			}));
			if (l) {
				n.value = e, c = !1;
				return;
			}
			if (o === "reduce") {
				n.value = e, c = !1, at(() => E(m)), u = !0;
				return;
			}
			if (d === null || !p) {
				n.value = e;
				return;
			}
			n.value = [], h = !1;
		}
		if ((d === null || !p) && !h && !u && !l && a && o !== "reduce") {
			n.value = [];
			return;
		}
		let T = d != null && d !== g && (g !== void 0 || u && !v);
		g = d ?? g, c = !1, T && (_ = !0, typeof requestAnimationFrame == "function" ? requestAnimationFrame(() => {
			_ = !1;
		}) : _ = !1);
		let O = _ && !T, k = !1;
		if ((T || O) && v && t.keepEntrance && a && o !== "reduce" && !f) {
			let e = new Map(n.value.map((e) => [e.key, e.value]));
			n.value = w(m).map(({ key: n, value: r }) => {
				let i = e.get(n);
				return {
					key: n,
					phase: "update",
					value: i === void 0 ? r : t.keepEntrance(i, r)
				};
			}), k = !0;
		}
		if (h || !a || o === "reduce" || (T || O) && !k || f) {
			u = !0, E(m);
			return;
		}
		let A = !u;
		if (!A && Pn(m, x)) return;
		x = m;
		let te = A ? t.reveal?.() : void 0, j = D(m, te);
		if (!A && j.every((e) => e.phase === "update" && Pn(e.from, e.to))) {
			C(), v = !1, r.value = !1, ee(j);
			return;
		}
		let M = A ? te?.order && !t.entrance : v && b.size > 0;
		A && (b = new Map(M ? j.map((e) => [e.key, Z(te.order(e.to)) * I.spread * I.duration]) : []));
		let N = v ? y?.elapsed ?? 0 : 0, ne = A ? t.entrance?.() ?? (M ? I : ke.enter) : void 0;
		if (A) y = {
			elapsed: 0,
			timing: ne
		};
		else if (v && y) {
			let e = In(y.timing, N);
			e.duration >= ke.update.duration && (ne = e);
		}
		let re = (e) => ne ?? ke[t.connected ? "update" : e];
		u = !0, C(), v ||= A, r.value = !0, t.onStart?.();
		let P = (e) => {
			n.value = j.map((n) => {
				let { key: r, from: i, to: a, phase: o } = n, s = e(n);
				return {
					key: r,
					phase: o,
					progress: Z(s),
					value: s === 1 ? a : t.interpolate(i, a, s)
				};
			});
		}, F = () => {
			S = void 0, v = !1, ee(j), r.value = !1, t.onEnd?.();
		}, ie = t.transition?.();
		if (ie) {
			P(() => 0), S = Ie(0, 1, {
				...ie,
				onUpdate: (e) => P(() => e),
				onComplete: F
			});
			return;
		}
		let ae = Math.max(...j.map((e) => re(e.phase).duration), 0), oe = I.duration * (1 - I.spread);
		P(() => 0), S = Ie(0, ae, {
			duration: ae,
			ease: "linear",
			onUpdate: (e) => {
				v && y && (y.elapsed = N + e), P((t) => {
					let n = ne && M ? b.get(t.key) : void 0;
					if (n !== void 0) {
						let t = I.ease(Z((N - n) / oe)), r = I.ease(Z((N + e - n) / oe));
						return t >= 1 ? 1 : (r - t) / (1 - t);
					}
					let { duration: r, ease: i } = re(t.phase);
					return i(Z(e / r));
				});
			},
			onComplete: F
		});
	}
	return Ye(O, k, { immediate: !0 }), o && ut(() => {
		s = !0, t.isActive() && a.value !== "reduce" && (n.value = [], k(O()));
	}), et(C), {
		items: n,
		isAnimating: r
	};
}
function In({ duration: e, ease: t }, n) {
	let r = Math.min(1, Math.max(0, n / e)), i = t(r);
	return r >= 1 || i >= 1 ? {
		duration: .001,
		ease: () => 1
	} : {
		duration: e * (1 - r),
		ease: (e) => (t(r + e * (1 - r)) - i) / (1 - i)
	};
}
// packages/ui-vue/node_modules/vccs/dist/es/animation/ridingLabels.mjs
function Ln(e) {
	if (e.progress != null && e.phase !== "update") return e.phase === "enter" ? e.progress : 1 - e.progress;
}
var Rn = .3;
function zn(e, t, n) {
	if (t >= 1) return e;
	let r = [];
	return e.forEach((e, i) => {
		let a = n(e, i);
		if (a == null) return;
		let o = Math.max(Math.min(Rn, 1 - a), 1e-6), s = Math.min(1, (t - a) / o);
		s > 0 && r.push(s < 1 ? {
			...e,
			opacity: Math.min(s, e.opacity ?? 1)
		} : e);
	}), r;
}
function Bn(e, t, n) {
	return e == null ? void 0 : Math.min(1, Math.max(0, (e - t) / n));
}
function Vn(e) {
	let { shares: t, total: n } = Un(e);
	return t.map((e) => e == null ? void 0 : n > 0 ? e / n : 0);
}
function Hn(e) {
	return Un(e).total;
}
function Un(e) {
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
// packages/ui-vue/node_modules/vccs/dist/es/core/color.mjs
function Wn(e, { stroke: t, fill: n }) {
	return (e === "area" || e === "line" || e === "radar") && t && t !== "none" ? t : n;
}
function Gn(e) {
	return typeof e == "object" && e && "fill" in e && typeof e.fill == "string" ? e.fill : void 0;
}
function Kn({ cell: e, row: t, seriesFill: n, index: r }) {
	return Gn(e) ?? Gn(t) ?? n ?? mt(r);
}
// packages/ui-vue/node_modules/vccs/dist/es/hooks/useSetupGraphicalItem.mjs
function qn(e, t, n) {
	let r = ue(() => e.data), i = z(() => [{
		inactive: e.hide,
		dataKey: e.dataKey,
		type: e.legendType,
		color: Wn(t, e),
		value: Ge(e.name, e.dataKey),
		payload: {
			...e,
			data: r.value
		}
	}]), a = z(() => ({
		seriesId: _n(e),
		data: r.value,
		dataKey: e.dataKey,
		stackId: Tn(e.stackId),
		hide: e.hide ?? !1,
		xAxisId: e.xAxisId ?? 0,
		yAxisId: e.yAxisId ?? 0,
		zAxisId: e.zAxisId,
		barSize: e.barSize,
		minPointSize: e.minPointSize,
		type: t,
		errorBars: n?.errorBars?.value
	}));
	return L().items.cartesian.register(a), L().legend.entries.register(i), n?.skipTooltip || Jn(e, t, r), {
		data: r,
		settings: a
	};
}
function Jn(e, t, n, r, i) {
	let a = z(() => ({
		dataDefinedOnItem: n.value,
		positions: r?.(),
		model: i,
		settings: {
			stroke: e.stroke,
			strokeWidth: e.strokeWidth,
			fill: e.fill,
			dataKey: e.dataKey,
			nameKey: void 0,
			name: Ge(e.name, e.dataKey),
			hide: e.hide,
			type: e.tooltipType,
			color: Wn(t, e),
			unit: e.unit
		}
	}));
	return L().tooltip.entries.register(a), ge(a), a;
}
// packages/ui-vue/node_modules/vccs/dist/es/cartesian/GraphicalItemClipPath.mjs
var Yn = /* @__PURE__ */ H({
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
	setup(e) {
		let t = o().offset, { needClipX: n, needClipY: r, needClip: i } = jn(() => e.xAxisId, () => e.yAxisId);
		return () => {
			if (!i.value) return null;
			let a = n.value, o = r.value, { left: s, top: c, width: l, height: u } = t.value;
			return V("clipPath", { id: `clipPath-${e.clipPathId}` }, [V("rect", {
				x: a ? s : s - l / 2,
				y: o ? c : c - u / 2,
				width: a ? l : l * 2,
				height: o ? u : u * 2
			}, null)]);
		};
	}
}), Xn = /* @__PURE__ */ H({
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
	setup(e) {
		let t = o().offset;
		return () => {
			if (An(e.dot)) return null;
			let n = typeof e.dot == "object" && e.dot !== null ? e.dot : {}, r = "r" in n ? Number(n.r) : 3, i = "strokeWidth" in n ? Number(n.strokeWidth) : 2, a = r * 2 + i, { left: o, top: s, width: c, height: l } = t.value;
			return V("clipPath", { id: `clipPath-dots-${e.clipPathId}` }, [V("rect", {
				x: o - a / 2,
				y: s - a / 2,
				width: c + a,
				height: l + a
			}, null)]);
		};
	}
}), Zn = /* @__PURE__ */ q(/* @__PURE__ */ H({
	name: "Label",
	props: Kt,
	inheritAttrs: !1,
	slots: Object,
	setup(e, { attrs: t, slots: n }) {
		return () => {
			let { parentViewBox: r, "parent-view-box": i, index: a, ...o } = t;
			return rt(on, {
				...o,
				...e
			}, n);
		};
	}
}));
// packages/ui-vue/node_modules/vccs/dist/es/animation/useTickMotion.mjs
function Qn(e, t, n) {
	let r = Me(), i = !1;
	ut(() => {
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
	return Fn(() => e().map((e) => ({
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
// packages/ui-vue/node_modules/vccs/dist/es/core/rectangle.mjs
function $n(e) {
	return (e % 180 + 180) % 180;
}
function er({ width: e, height: t }, n = 0) {
	let r = $n(n) * Math.PI / 180, i = Math.atan(t / e), a = r > i && r < Math.PI - i ? t / Math.sin(r) : e / Math.cos(r);
	return Math.abs(a);
}
// packages/ui-vue/node_modules/vccs/dist/es/utils/tick.mjs
function tr(e, t) {
	return nr(e, t + 1);
}
function nr(e, t, n) {
	if (t < 1) return [];
	if (t === 1 && n === void 0) return e;
	let r = [];
	for (let i = 0; i < e.length; i += t) if (n === void 0 || n(e[i]) === !0) r.push(e[i]);
	else return;
	return r;
}
function rr(e, t, n) {
	return er({
		width: e.width + t.width,
		height: e.height + t.height
	}, n);
}
function ir(e, t, n) {
	let r = n === "width", { x: i, y: a, width: o, height: s } = e;
	return t === 1 ? {
		start: r ? i : a,
		end: r ? i + o : a + s
	} : {
		start: r ? i + o : a + s,
		end: r ? i : a
	};
}
// packages/ui-vue/node_modules/vccs/dist/es/utils/cartesian.mjs
function ar(e, t, n, r, i) {
	let a = (r || []).slice(), { start: o, end: s } = t, c = 0, l = 1, u = o;
	for (; l <= a.length;) {
		let t = r?.[c];
		if (t === void 0) return nr(r, l) ?? [];
		let a = c, d, f = () => (d === void 0 && (d = n(t, a)), d), p = t.coordinate, m = c === 0 || D(e, p, f, u, s);
		m || (c = 0, u = o, l += 1), m && (u = p + e * (f() / 2 + i), c += l);
	}
	return [];
}
// packages/ui-vue/node_modules/vccs/dist/es/cartesian/utils/get-ticks.mjs
function or(e, t, n, r, i) {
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
		D(e, r.tickCoord, u, s, c) && (c = r.tickCoord - e * (u() / 2 + i), a[t] = {
			...r,
			isShow: !0
		});
	}
	return a;
}
function sr(e, t, n, r, i, a) {
	let o = (r || []).slice(), s = o.length, { start: c, end: l } = t;
	if (a) {
		let t = r[s - 1], a = n(t, s - 1), u = e * (t.coordinate + e * a / 2 - l);
		o[s - 1] = t = {
			...t,
			tickCoord: u > 0 ? t.coordinate - u * e : t.coordinate
		}, D(e, t.tickCoord, () => a, c, l) && (l = t.tickCoord - e * (a / 2 + i), o[s - 1] = {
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
		D(e, r.tickCoord, s, c, l) && (c = r.tickCoord + e * (s() / 2 + i), o[t] = {
			...r,
			isShow: !0
		});
	}
	return o;
}
function cr(e, t, r, i = !bt()) {
	let { tick: a, ticks: o, viewBox: s, minTickGap: c, orientation: l, interval: u, tickFormatter: d, unit: f, angle: p } = e;
	if (!o || !o.length || !a) return [];
	if (m(u) || !i) return tr(o, m(u) ? u : 0) ?? [];
	let h = [], g = l === "top" || l === "bottom" ? "width" : "height", _ = f && g === "width" ? G(f, {
		fontSize: t,
		letterSpacing: r
	}, i) : {
		width: 0,
		height: 0
	}, v = (e, n) => {
		let a = typeof d == "function" ? d(e.value, n) : e.value;
		return g === "width" ? rr(G(a, {
			fontSize: t,
			letterSpacing: r
		}, i), _, p) : G(a, {
			fontSize: t,
			letterSpacing: r
		}, i)[g];
	}, y = o.length >= 2 ? n(o[1].coordinate - o[0].coordinate) : 1, b = ir(s, y, g);
	return u === "equidistantPreserveStart" ? ar(y, b, v, o, c) : (h = u === "preserveStart" || u === "preserveStartEnd" ? sr(y, b, v, o, c, u === "preserveStartEnd") : or(y, b, v, o, c), h.filter((e) => e.isShow));
}
// packages/ui-vue/node_modules/vccs/dist/es/cartesian/cartesian-axis/CartesianAxis.mjs
var lr = /* @__PURE__ */ q(/* @__PURE__ */ H({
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
	setup(e, { slots: n }) {
		let r = N(), i = st({
			fontSize: "",
			letterSpacing: ""
		}), a = (t) => {
			let { x: n, y: r, width: i, height: a, orientation: o, tickSize: s, mirror: c, tickMargin: l } = e, u, d, f, p, h, g, _ = c ? -1 : 1, v = t.tickSize || s, y = m(t.tickCoord) ? t.tickCoord : t.coordinate;
			switch (o) {
				case "top":
					u = d = t.coordinate, p = r + +!c * a, f = p - _ * v, g = f - _ * l, h = y;
					break;
				case "left":
					f = p = t.coordinate, d = n + +!c * i, u = d - _ * v, h = u - _ * l, g = y;
					break;
				case "right":
					f = p = t.coordinate, d = n + +c * i, u = d + _ * v, h = u + _ * l, g = y;
					break;
				default: u = d = t.coordinate, p = r + +c * a, f = p + _ * v, g = f + _ * l, h = y;
			}
			return {
				line: {
					x1: u,
					y1: f,
					x2: d,
					y2: p
				},
				tick: {
					x: h,
					y: g
				}
			};
		}, o = () => {
			let { orientation: t, mirror: n } = e, r;
			switch (t) {
				case "left":
					r = n ? "start" : "end";
					break;
				case "right":
					r = n ? "end" : "start";
					break;
				default: r = "middle";
			}
			return r;
		}, c = () => {
			let { orientation: t, mirror: n } = e;
			switch (t) {
				case "left":
				case "right": return "middle";
				case "top": return n ? "start" : "end";
				default: return n ? "end" : "start";
			}
		}, l = () => {
			let { x: n, y: r, width: i, height: a, orientation: o, mirror: c, axisLine: l } = e, u = {
				...t(e, !1),
				...t(l, !1),
				fill: "none",
				x1: 0,
				y1: 0,
				x2: 0,
				y2: 0
			};
			if (o === "top" || o === "bottom") {
				let e = +(o === "top" && !c || o === "bottom" && c);
				u = {
					...u,
					x1: n,
					y1: r + e * a,
					x2: n + i,
					y2: r + e * a
				};
			} else {
				let e = +(o === "left" && !c || o === "right" && c);
				u = {
					...u,
					x1: n + e * i,
					y1: r,
					x2: n + e * i,
					y2: r + a
				};
			}
			return V("line", B(u, { class: ["v-charts-cartesian-axis-line", s(l, "class")] }), null);
		};
		function u(e, t) {
			let n = ["v-charts-cartesian-axis-tick-value", e.class];
			return V(Wt, B(e, {
				class: n,
				value: t
			}), null);
		}
		let d = z(() => cr({
			...e,
			angle: e.angle ?? 0
		}, i.fontSize, i.letterSpacing, r.value)), { items: f } = Qn(() => e.hide ? [] : d.value, () => e.scale, () => e.orientation === "left" || e.orientation === "right" ? [e.y, e.y + e.height] : [e.x, e.x + e.width]);
		function p() {
			let { tickLine: r, stroke: i, tick: l, tickFormatter: d, unit: p } = e, m = f.value, h = o(), g = c(), _ = t(e, !1), v = t(l, !1), y = {
				..._,
				fill: "none",
				...t(r, !1)
			}, b = m.map(({ key: t, value: i }, o) => {
				let { line: c, tick: f } = a(i), b = {
					textAnchor: h,
					verticalAnchor: g,
					..._,
					stroke: "none",
					fill: "var(--v-charts-text, #666)",
					...v,
					...f,
					index: o,
					payload: i,
					visibleTicksCount: m.length,
					tickFormatter: d,
					...e.tickTextProps
				};
				return V(Jt, {
					class: "v-charts-cartesian-axis-tick",
					key: t,
					opacity: i.opacity < 1 ? i.opacity : void 0
				}, { default: () => [r && V("line", B(y, c, { class: ["v-charts-cartesian-axis-tick-line", s(r, "class")] }), null), l && (n.tick ? n.tick({
					...b,
					value: i.value
				}) : u(b, `${typeof d == "function" ? d(i.value, o) : i.value}${p || ""}`))] });
			});
			return b.length > 0 ? V("g", { class: "v-charts-cartesian-axis-ticks" }, [b]) : null;
		}
		let h = () => {
			let { label: t, x: n, y: r, width: i, height: a } = e;
			if (!t) return null;
			let o = {
				x: n,
				y: r,
				width: i,
				height: a
			};
			return typeof t == "string" || typeof t == "number" ? V(Zn, {
				value: t,
				viewBox: o
			}, null) : typeof t == "object" ? V(Zn, B(t, { viewBox: o }), null) : null;
		};
		return () => {
			let { axisLine: t, width: n, height: r, hide: a } = e;
			return a || n != null && n <= 0 || r != null && r <= 0 ? null : V(Jt, {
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
				t && l(),
				p(),
				h()
			] });
		};
	}
})), ur = {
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
}, dr = /* @__PURE__ */ H({
	props: {
		xAxisId: {
			type: [String, Number],
			default: 0
		},
		ticks: Array
	},
	inheritAttrs: !1,
	setup(e, { attrs: t, slots: n }) {
		let r = L(), i = "xAxis", a = z(() => r.axis(i, e.xAxisId).scale.value), o = z(() => r.axis("xAxis", e.xAxisId).size.value), s = z(() => r.axis("xAxis", e.xAxisId).position.value), c = z(() => r.axis(i, e.xAxisId).ticks.value), l = z(() => r.axisViewBox.value);
		return () => {
			let { ticks: r, ...i } = e;
			return o.value == null || s.value == null ? null : V(lr, B(i, t, {
				viewBox: l.value,
				scale: a.value,
				x: s.value?.x,
				y: s.value?.y,
				width: o.value?.width,
				height: o.value?.height,
				ticks: c.value,
				"data-slot": "x-axis",
				class: "v-charts-x-axis"
			}), n.tick ? { tick: n.tick } : void 0);
		};
	}
}), fr = /* @__PURE__ */ q(/* @__PURE__ */ H({
	name: "XAxis",
	props: {
		...ur,
		xAxisId: {
			type: [String, Number],
			default: 0
		},
		height: {
			type: Number,
			default: me.height
		},
		orientation: {
			type: String,
			default: me.orientation
		},
		padding: {
			type: [String, Object],
			default: () => ({
				left: 0,
				right: 0
			})
		},
		type: {
			...ur.type,
			default: me.type
		}
	},
	inheritAttrs: !1,
	slots: Object,
	setup(e, { attrs: t, slots: n }) {
		let r = z(() => ({
			...e,
			id: e.xAxisId
		}));
		L().axes.xAxis.register(r);
		let i = S(dr);
		return () => V(i, B(e, t), n);
	}
}));
// packages/ui-vue/node_modules/vccs/dist/es/utils/YAxisUtils.mjs
function pr({ ticks: e, label: t, labelGapWithTick: n = 5, tickSize: r = 0, tickMargin: i = 0 }) {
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
// packages/ui-vue/node_modules/vccs/dist/es/cartesian/axis/YAxis.mjs
var mr = /* @__PURE__ */ H({
	props: { yAxisId: {
		type: [String, Number],
		default: 0
	} },
	inheritAttrs: !1,
	emits: ["measure-width"],
	setup(e, { attrs: t, slots: n, emit: r }) {
		let i = L(), a = N(), o = "yAxis", s = z(() => i.axis(o, e.yAxisId).scale.value), c = z(() => i.axis("yAxis", e.yAxisId).size.value), l = z(() => i.axis("yAxis", e.yAxisId).position.value), u = z(() => i.axis(o, e.yAxisId).ticks.value), d = z(() => i.axisViewBox.value), f = z(() => !i.dataRange.state.value.chartData?.length), p = R(null), m = () => t.width === "auto", h = () => {
			let e = p.value?.$el;
			return e instanceof Element ? pr({
				ticks: e.getElementsByClassName("v-charts-cartesian-axis-tick-value"),
				label: e.getElementsByClassName("v-charts-label")[0],
				labelGapWithTick: 5,
				tickSize: typeof t.tickSize == "number" ? t.tickSize : 6,
				tickMargin: typeof t.tickMargin == "number" ? t.tickMargin : 2
			}) : void 0;
		};
		Ye(f, (e) => {
			e === !1 && m() && r("measure-width", 60);
		});
		let g = () => {
			if (!a.value || !m() || c.value == null) return;
			let e = t.label;
			if (typeof e == "function" || it(e)) return;
			let n = h();
			n != null && Math.round(c.value.width) !== Math.round(n) && r("measure-width", n);
		};
		return Ye([
			a,
			c,
			u,
			() => t.label
		], () => {
			at(g);
		}, {
			flush: "post",
			immediate: !0
		}), () => {
			let { ...r } = e;
			return c.value == null || l.value == null ? null : V(lr, B(r, t, {
				viewBox: d.value,
				scale: s.value,
				x: l.value?.x,
				y: l.value?.y,
				width: c.value?.width,
				height: c.value?.height,
				ticks: u.value,
				tickTextProps: m() ? { width: void 0 } : { width: c.value?.width },
				"data-slot": "y-axis",
				class: "v-charts-y-axis",
				ref: p
			}), { tick: n.tick });
		};
	}
}), hr = /* @__PURE__ */ q(/* @__PURE__ */ H({
	name: "YAxis",
	props: {
		...ur,
		yAxisId: {
			type: [String, Number],
			default: 0
		},
		width: {
			type: [Number, String],
			default: je.width
		},
		orientation: {
			type: String,
			default: je.orientation
		},
		padding: {
			type: [String, Object],
			default: () => ({
				top: 0,
				bottom: 0
			})
		},
		type: {
			...ur.type,
			default: je.type
		}
	},
	inheritAttrs: !1,
	slots: Object,
	setup(e, { attrs: t, slots: n }) {
		let r = nt();
		function i(t) {
			let n = r.value?.id === Ue(e.yAxisId) ? r.value : void 0;
			if (n?.width === t) return;
			let i = n?.history ?? [];
			i.length === 3 && i[0] === i[2] && t === i[1] && Math.abs(t - i[0]) <= 1 || (r.value = {
				id: Ue(e.yAxisId),
				width: t,
				history: [...i, t].slice(-3)
			});
		}
		let a = z(() => ({
			...e,
			id: e.yAxisId,
			width: e.width === "auto" && r.value?.id === Ue(e.yAxisId) ? r.value.width : e.width
		}));
		L().axes.yAxis.register(a);
		let o = S(mr);
		return () => V(o, B(e, t, { "onMeasure-width": i }), n);
	}
}));
// packages/ui-vue/node_modules/vccs/dist/es/utils/grid.mjs
function gr(e, t, n, r) {
	if (r) return e.map((e) => e.coordinate);
	let i, a, o = e.map((e) => (e.coordinate === t && (i = !0), e.coordinate === n && (a = !0), e.coordinate));
	return i || o.push(t), a || o.push(n), o;
}
// packages/ui-vue/node_modules/vccs/dist/es/cartesian/cartesian-grid/const.mjs
var _r = {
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
}, vr = /* @__PURE__ */ H({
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
	setup(e) {
		return () => !e.fill || e.fill === "none" ? null : V("rect", {
			x: e.x,
			y: e.y,
			ry: e.ry,
			width: e.width,
			height: e.height,
			stroke: "none",
			fill: e.fill,
			"fill-opacity": e.fillOpacity,
			class: "v-charts-cartesian-grid-bg"
		}, null);
	}
}), yr = /* @__PURE__ */ H({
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
	setup(e) {
		return () => {
			let { horizontalFill: t, fillOpacity: n, x: r, y: i, width: a, height: o, horizontalPoints: s, horizontal: c = !0 } = e;
			if (!c || !t || !t.length) return null;
			let l = s?.map((e) => Math.round(e + i - i)).sort((e, t) => e - t);
			i !== l?.[0] && l?.unshift(0);
			let u = l?.map((e, s) => {
				let c = l[s + 1] ? l[s + 1] - e : i + o - e;
				if (c <= 0) return null;
				let u = s % t.length;
				return V("rect", {
					key: `react-${s}`,
					y: e,
					x: r,
					height: c,
					width: a,
					stroke: "none",
					fill: t[u],
					"fill-opacity": n,
					class: "v-charts-cartesian-grid-bg"
				}, null);
			});
			return V("g", { class: "v-charts-cartesian-gridstripes-horizontal" }, [u]);
		};
	}
}), br = /* @__PURE__ */ H({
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
	setup(e) {
		return () => {
			let { verticalFill: t, fillOpacity: n, x: r, y: i, width: a, height: o, verticalPoints: s, vertical: c = !0 } = e;
			if (!c || !t || !t.length) return null;
			let l = s?.map((e) => Math.round(e + r - r)).sort((e, t) => e - t);
			r !== l?.[0] && l?.unshift(0);
			let u = l?.map((e, s) => {
				let c = l[s + 1] ? l[s + 1] - e : r + a - e;
				if (c <= 0) return null;
				let u = s % t.length;
				return V("rect", {
					key: `react-${s}`,
					x: e,
					y: i,
					width: c,
					height: o,
					stroke: "none",
					fill: t[u],
					"fill-opacity": n,
					class: "v-charts-cartesian-grid-bg"
				}, null);
			});
			return V("g", { class: "v-charts-cartesian-gridstripes-vertical" }, [u]);
		};
	}
});
// packages/ui-vue/node_modules/vccs/dist/es/cartesian/cartesian-grid/utils.mjs
function xr(e, n, r) {
	if (e) return e(r);
	let { x1: i, y1: a, x2: o, y2: s, key: c, ...l } = { ...r }, { x: u, y: d, width: f, height: p, offset: m, ...h } = t(l, !1);
	return V("line", B(h, {
		x1: i,
		y1: a,
		x2: o,
		y2: s,
		fill: "none",
		key: c
	}), null);
}
// packages/ui-vue/node_modules/vccs/dist/es/cartesian/cartesian-grid/HorizontalGridLines.mjs
var Sr = /* @__PURE__ */ H({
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
	setup(e, { attrs: t, slots: n }) {
		return () => {
			let { x: r, width: i, horizontal: a = !0, horizontalPoints: o } = e;
			if (!a || !o || !o.length) return null;
			let { xAxisId: s, yAxisId: c, ...l } = {
				...e,
				...t
			}, u = o.map((o, s) => {
				let c = {
					...l,
					...t,
					x1: r,
					y1: o,
					x2: r + i,
					y2: o,
					key: `line-${s}`,
					index: s,
					...e.pointOpacity?.[s] != null && e.pointOpacity[s] < 1 ? { opacity: e.pointOpacity[s] } : {}
				};
				return xr(n.horizontal, a, c);
			});
			return V("g", { class: "v-charts-cartesian-grid-horizontal" }, [u]);
		};
	}
}), Cr = /* @__PURE__ */ H({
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
	setup(e, { attrs: t, slots: n }) {
		return () => {
			let { y: r, height: i, vertical: a = !0, verticalPoints: o } = e;
			if (!a || !o || !o.length) return null;
			let { xAxisId: s, yAxisId: c, ...l } = {
				...e,
				...t
			}, u = o.map((t, o) => {
				let s = {
					...l,
					x1: t,
					y1: r,
					x2: t,
					y2: r + i,
					key: `line-${o}`,
					index: o,
					...e.pointOpacity?.[o] != null && e.pointOpacity[o] < 1 ? { opacity: e.pointOpacity[o] } : {}
				};
				return xr(n.vertical, a, s);
			});
			return V("g", { class: "v-charts-cartesian-grid-vertical" }, [u]);
		};
	}
}), wr = ({ yAxis: e, width: t, height: n, offset: r }, i) => gr(cr({
	..._r,
	...e,
	ticks: ve(e, !0),
	viewBox: {
		x: 0,
		y: 0,
		width: t,
		height: n
	}
}), r.top, r.top + r.height, i), Tr = ({ xAxis: e, width: t, height: n, offset: r }, i) => gr(cr({
	...lr.defaultProps,
	...e,
	ticks: ve(e, !0),
	viewBox: {
		x: 0,
		y: 0,
		width: t,
		height: n
	}
}), r.left, r.left + r.width, i), Er = {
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
}, Dr = /* @__PURE__ */ H({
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
	setup(e, { slots: t }) {
		let n = L(), r = e.item, i = e.svgAttrs, a = o().width, s = o().height, c = o().offset, l = N(), u = z(() => n.axis("xAxis", r.xAxisId).grid.value), d = z(() => n.axis("yAxis", r.yAxisId).grid.value), f = (e, t, n, r) => {
			if (!e.value) return [];
			let i = cr({
				..._r,
				...e.value,
				ticks: ve(e.value, !0),
				viewBox: {
					x: 0,
					y: 0,
					width: a.value,
					height: s.value
				}
			}, void 0, void 0, l.value).map((e) => ({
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
		}, p = (e, t, n) => (!e || !e.length) && !t && !(n && n.length), h = Qn(() => p(r.horizontalPoints, r.horizontalCoordinatesGenerator, r.horizontalValues) ? f(d, c.value.top, c.value.top + c.value.height, r.syncWithTicks) : [], () => d.value?.scale, () => [c.value.top, c.value.top + c.value.height]), g = Qn(() => p(r.verticalPoints, r.verticalCoordinatesGenerator, r.verticalValues) ? f(u, c.value.left, c.value.left + c.value.width, r.syncWithTicks) : [], () => u.value?.scale, () => [c.value.left, c.value.left + c.value.width]), _ = z(() => ({
			horizontal: h.items.value.map((e) => e.value),
			vertical: g.items.value.map((e) => e.value)
		}));
		return () => {
			let e = {
				...r,
				...i,
				x: m(r.x) ? r.x : c.value.left,
				y: m(r.y) ? r.y : c.value.top,
				width: m(r.width) ? r.width : c.value.width,
				height: m(r.height) ? r.height : c.value.height
			}, { x: n, y: o, width: l, height: f, syncWithTicks: p, horizontalValues: h, verticalValues: g } = e, v = e.verticalCoordinatesGenerator || Tr, y = e.horizontalCoordinatesGenerator || wr, { horizontalPoints: b, verticalPoints: x } = e, S, C;
			if (_.value.horizontal.length && (b = _.value.horizontal.map((e) => e.coordinate), S = _.value.horizontal.map((e) => e.opacity)), _.value.vertical.length && (x = _.value.vertical.map((e) => e.coordinate), C = _.value.vertical.map((e) => e.opacity)), (!b || !b.length) && typeof y == "function") {
				let e = h && h.length, t = y({
					yAxis: d.value ? {
						...d.value,
						ticks: e ? h : d.value?.ticks
					} : void 0,
					width: a.value,
					height: s.value,
					offset: c.value
				}, e ? !0 : p);
				oe(Array.isArray(t), `horizontalCoordinatesGenerator should return Array but instead it returned [${typeof t}]`), Array.isArray(t) && (b = t);
			}
			if ((!x || !x.length) && typeof v == "function") {
				let e = g && g.length, t = v({
					xAxis: u.value ? {
						...u.value,
						ticks: e ? g : u.value?.ticks
					} : void 0,
					width: a.value,
					height: s.value,
					offset: c.value
				}, e ? !0 : p);
				oe(Array.isArray(t), `verticalCoordinatesGenerator should return Array but instead it returned [${typeof t}]`), Array.isArray(t) && (x = t);
			}
			return !m(l) || l <= 0 || !m(f) || f <= 0 || !m(n) || n !== +n || !m(o) || o !== +o ? null : V("g", {
				"data-slot": "grid",
				class: "v-charts-cartesian-grid"
			}, [
				V(vr, {
					fill: e.fill,
					fillOpacity: e.fillOpacity,
					x: e.x,
					y: e.y,
					width: e.width,
					height: e.height,
					ry: e.ry
				}, null),
				V(yr, B(e, { horizontalPoints: b }), null),
				V(br, B(e, { verticalPoints: x }), null),
				V(Sr, B(e, {
					offset: c.value,
					horizontalPoints: b,
					pointOpacity: S,
					xAxis: u.value,
					yAxis: d.value
				}), t.horizontal ? { horizontal: t.horizontal } : void 0),
				V(Cr, B(e, {
					offset: c.value,
					verticalPoints: x,
					pointOpacity: C,
					xAxis: u.value,
					yAxis: d.value
				}), t.vertical ? { vertical: t.vertical } : void 0)
			]);
		};
	}
}), Or = /* @__PURE__ */ q(/* @__PURE__ */ H({
	slots: Object,
	name: "CartesianGrid",
	inheritAttrs: !1,
	props: Er,
	setup(e, { attrs: t, slots: n }) {
		let r = S(Dr);
		return () => rt(r, {
			item: e,
			svgAttrs: t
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
// packages/ui-vue/node_modules/vccs/dist/es/hooks/useRoundedSize.mjs
function kr(e = {
	width: 0,
	height: 0
}) {
	let t = R(e);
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
// packages/ui-vue/node_modules/vccs/dist/es/container/useSizeContext.mjs
var Ar = Symbol("v-charts-initial-dimension");
function jr(e) {
	let t = U(Ar, e);
	if (t === void 0) throw Error("vccs: useInitialDimension requires its provider.");
	return t;
}
// packages/ui-vue/node_modules/vccs/dist/es/hooks/useResponsiveSize.mjs
var Mr = {
	width: { type: Number },
	height: { type: Number },
	aspect: { type: Number },
	initialDimension: { type: Object }
};
function Nr(e) {
	let t = jr(null), { size: n, setSize: r } = kr(), i = R(!1), a = R(!1), o = z(() => typeof e.width == "number" && Number.isFinite(e.width) && e.width >= 0 ? e.width : void 0), s = z(() => typeof e.height == "number" && Number.isFinite(e.height) && e.height >= 0 ? e.height : void 0), c = z(() => o.value === void 0 || s.value === void 0), l = z(() => {
		let n = e.initialDimension ?? t?.value, r = o.value ?? n?.width ?? 640;
		return {
			width: r,
			height: s.value ?? n?.height ?? (e.aspect && e.aspect > 0 ? r / e.aspect : 360)
		};
	}), u = z(() => o.value ?? (i.value ? n.value.width : l.value.width)), d = z(() => s.value ?? (i.value ? n.value.height : l.value.height)), f = z(() => M({
		width: u.value,
		height: d.value
	}));
	v(() => !c.value || i.value ? `${u.value}x${d.value}` : null);
	let p = z(() => ({
		position: "relative",
		cursor: "default",
		...c.value && !a.value ? {
			visibility: "hidden",
			overflow: "hidden"
		} : {},
		width: o.value === void 0 ? "100%" : `${o.value}px`,
		height: s.value === void 0 ? e.aspect ? "auto" : "100%" : `${s.value}px`,
		aspectRatio: s.value === void 0 ? e.aspect : void 0
	}));
	function m(e, t) {
		let n = {
			width: o.value ?? e,
			height: s.value ?? t
		};
		c.value && M(n) && (r(n.width, n.height), i.value || (i.value = !0, typeof requestAnimationFrame == "function" ? requestAnimationFrame(() => {
			a.value = !0;
		}) : a.value = !0));
	}
	return {
		effectiveWidth: u,
		effectiveHeight: d,
		hasValidSize: f,
		handleResize: m,
		isResponsive: c,
		measured: i,
		boxStyle: p
	};
}
// packages/ui-vue/node_modules/vccs/dist/es/chart/chartProps.mjs
var Pr = {
	accessibilityLayer: {
		type: Boolean,
		default: Q.accessibilityLayer
	},
	class: y,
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
	...Mr,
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
}, Fr = {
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
}, Ir = {
	cx: { type: [Number, String] },
	cy: { type: [Number, String] },
	endAngle: { type: Number },
	innerRadius: { type: [Number, String] },
	outerRadius: { type: [Number, String] },
	startAngle: { type: Number }
}, Lr = {
	...Pr,
	...Fr
};
({
	...Pr,
	...Fr,
	...Ir
});
// packages/ui-vue/node_modules/vccs/dist/es/model/options.mjs
var Rr = {
	categoryScale: "band",
	cursor: "line",
	series: []
}, $ = (e, t) => !0, zr = {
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
function Br(e) {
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
// packages/ui-vue/node_modules/vccs/dist/es/container/ClipPath.mjs
var Vr = /* @__PURE__ */ H({
	name: "ClipPath",
	props: { clipPathId: {
		type: String,
		required: !0
	} },
	setup(e) {
		let t = o().offset;
		return () => {
			if (!t.value) return null;
			let { left: n, top: r, height: i, width: a } = t.value;
			return V("defs", null, [V("clipPath", { id: e.clipPathId }, [V("rect", {
				x: n,
				y: r,
				height: i,
				width: a
			}, null)])]);
		};
	}
}), Hr = "data-v-charts-item-index";
// packages/ui-vue/node_modules/vccs/dist/es/core/interaction.mjs
function Ur(e, t, n, r, i, a, o, s) {
	if (!e || !t || !r || !i || !a) return;
	let c = Kr(e.chartX, e.chartY, t, n, s);
	if (!c) return;
	let l = Wr(c, t);
	if (l == null) return;
	let u = qr(l, o, a, r, i);
	return {
		activeIndex: u,
		activeCoordinate: Jr(t, a, u, c)
	};
}
function Wr(e, t) {
	return t === "horizontal" ? e.x : t === "vertical" ? e.y : t === "centric" ? e.angle : e.radius;
}
function Gr({ x: e, y: t }, n) {
	let { radius: r, angle: i } = te({
		x: e,
		y: t
	}, n), { innerRadius: a, outerRadius: o } = n;
	if (r < a || r > o || r === 0) return null;
	let { startAngle: s, endAngle: l } = Ve(n), u = i, d;
	if (s <= l) {
		for (; u > l;) u -= 360;
		for (; u < s;) u += 360;
		d = u >= s && u <= l;
	} else {
		for (; u > s;) u -= 360;
		for (; u < l;) u += 360;
		d = u >= l && u <= s;
	}
	return d ? {
		...n,
		radius: r,
		angle: c(u, n)
	} : null;
}
function Kr(e, t, n, r, i) {
	return n === "horizontal" || n === "vertical" ? e >= i.left && e <= i.left + i.width && t >= i.top && t <= i.top + i.height ? {
		x: e,
		y: t
	} : null : r ? Gr({
		x: e,
		y: t
	}, r) : null;
}
function qr(e, t, r, i, a) {
	let o = -1, s = t?.length ?? 0;
	if (s <= 1) return 0;
	if (i === "angleAxis" && a != null && Math.abs(Math.abs(a[1] - a[0]) - 360) <= 1e-6) for (let t = 0; t < s; t++) {
		let i = t > 0 ? r[t - 1].coordinate : r[s - 1].coordinate, c = r[t].coordinate, l = t >= s - 1 ? r[0].coordinate : r[t + 1].coordinate, u;
		if (n(c - i) !== n(l - c)) {
			let s = [];
			if (n(l - c) === n(a[1] - a[0])) {
				u = l;
				let e = c + a[1] - a[0];
				s[0] = Math.min(e, (e + i) / 2), s[1] = Math.max(e, (e + i) / 2);
			} else {
				u = i;
				let e = l + a[1] - a[0];
				s[0] = Math.min(c, (e + c) / 2), s[1] = Math.max(c, (e + c) / 2);
			}
			let d = [Math.min(c, (u + c) / 2), Math.max(c, (u + c) / 2)];
			if (e > d[0] && e <= d[1] || e >= s[0] && e <= s[1]) {
				o = r[t].index;
				break;
			}
		} else {
			let n = Math.min(i, l), a = Math.max(i, l);
			if (e > (n + c) / 2 && e <= (a + c) / 2) {
				o = r[t].index;
				break;
			}
		}
	}
	else for (let n = 0; n < s; n++) if (n === 0 && e <= (t[n].coordinate + t[n + 1].coordinate) / 2 || n > 0 && n < s - 1 && e > (t[n].coordinate + t[n - 1].coordinate) / 2 && e <= (t[n].coordinate + t[n + 1].coordinate) / 2 || n === s - 1 && e > (t[n].coordinate + t[n - 1].coordinate) / 2) {
		o = t[n].index;
		break;
	}
	return o;
}
function Jr(e, t, n, r) {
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
				...u(t, n, a, e),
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
			...u(n, a, t, o),
			angle: o,
			radius: t
		};
	}
	return {
		x: 0,
		y: 0
	};
}
// packages/ui-vue/node_modules/vccs/dist/es/events/useItemInteractions.mjs
function Yr() {
	let e = F();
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
		let i = r.getAttribute(Hr), a = i === null ? null : Number(i), o = a === null ? void 0 : e.targets.value.find((e) => e.index === a);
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
// packages/ui-vue/node_modules/vccs/dist/es/utils/pointer.mjs
function Xr(e) {
	let t = e.currentTarget, n = t.getBoundingClientRect(), r = n.width / t.offsetWidth, i = n.height / t.offsetHeight;
	return {
		chartX: Math.round((e.clientX - n.left) / r),
		chartY: Math.round((e.clientY - n.top) / i)
	};
}
// packages/ui-vue/node_modules/vccs/dist/es/events/useChartInteractions.mjs
function Zr() {
	let e = L(), t = e.tooltip;
	function n(n, r) {
		let i = Ur(n, e.inputs.layout(), e.polarLayout.viewBox.value, t.axisType.value, t.axis.value?.reversedRange.value, t.ticks.value, t.orderedTicks.value, e.offset.value);
		if (i || !n || !(r instanceof Element)) return i;
		let a = r.closest(".v-charts-radial-bar .v-charts-sector")?.getAttribute(Hr);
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
	let { keyDown: o } = Yr();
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
			let i = n(Xr({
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
			let n = e.getAttribute(Hr), i = n === null ? null : Number(n), a = i === null ? void 0 : t.targets.value.find((e) => e.index === i);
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
// packages/ui-vue/node_modules/vccs/dist/es/events/useChartCallbacks.mjs
function Qr() {
	let e = F(), t = e.source, n = z(() => {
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
// packages/ui-vue/node_modules/vccs/dist/es/chart/ChartWrapper.mjs
var $r = {
	accessibilityLayer: {
		type: Boolean,
		default: !1
	},
	title: String,
	desc: String,
	descriptionId: String,
	role: String,
	tabIndex: Number,
	class: y,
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
}, ei = /* @__PURE__ */ H({
	name: "ChartWrapper",
	props: {
		...$r,
		interactions: {
			type: Object,
			required: !0
		}
	},
	inheritAttrs: !1,
	emits: {
		...zr,
		resize: (e, t) => !0
	},
	setup(e, { slots: t, emit: n, attrs: r }) {
		let i = ot(), a = F(), o = Qr(), s = e.interactions, c = R(null);
		h({ portal: c });
		let l = (e) => {
			c.value = e instanceof HTMLDivElement ? e : null;
		};
		d(c), Ye(() => e.isResponsive ? c.value : null, (e, t, r) => {
			e && r(g(e, (e) => {
				let t = e[0]?.contentRect;
				t && n("resize", t.width, t.height);
			}).stop);
		}, {
			immediate: !0,
			flush: "post"
		});
		let u = (e) => {
			let t = Xr(e);
			t && s.click(t, e.target), o((e, t) => n("click", e, t), e);
		}, f = (e) => {
			let t = Xr(e);
			t && s.move(t, e.target), o((e, t) => n("mouseenter", e, t), e);
		}, p = (e) => {
			a.clear("hover"), o((e, t) => n("mouseleave", e, t), e);
		}, m = (e) => {
			let t = Xr(e);
			t && s.move(t, e.target), o((e, t) => n("mousemove", e, t), e);
		}, _ = R(!1), v = !1, y = (t) => {
			t.target === c.value && e.accessibilityLayer && (_.value = !v && c.value.matches(":focus-visible"), _.value && s.focus());
		}, b = () => {
			_.value = !1, v = !1;
		}, x = () => {
			v = !0, _.value = !1;
		}, S = (t) => {
			t.target === c.value && e.accessibilityLayer && (v = !1, _.value = !0, [
				"ArrowRight",
				"ArrowDown",
				"ArrowLeft",
				"ArrowUp",
				"Home",
				"End",
				"Escape",
				"Enter"
			].includes(t.key) && t.preventDefault(), s.keyDown(t));
		}, C = (e) => {
			o((e, t) => n("contextmenu", e, t), e);
		}, ee = (e) => {
			o((e, t) => n("dblclick", e, t), e);
		}, w = (e) => {
			x(), o((e, t) => n("mousedown", e, t), e);
		}, T = (e) => {
			o((e, t) => n("mouseup", e, t), e);
		}, E = (e) => {
			o((e, t) => n("touchstart", e, t), e);
		}, D = (e) => {
			s.touchMove(e), o((e, t) => n("touchmove", e, t), e);
		}, O = (e) => {
			o((e, t) => n("touchend", e, t), e);
		};
		return () => V("div", B(r, {
			"data-slot": "chart",
			class: ["v-charts-wrapper", e.class],
			style: [
				e.boxStyle,
				e.style,
				!e.interactive && { pointerEvents: "none" },
				_.value && {
					outline: "2px solid var(--v-charts-focus, Highlight)",
					outlineOffset: "2px"
				}
			],
			role: e.accessibilityLayer ? e.role ?? "application" : void 0,
			tabindex: e.accessibilityLayer ? e.tabIndex ?? 0 : void 0,
			"aria-label": e.accessibilityLayer ? e.title : void 0,
			"aria-describedby": e.accessibilityLayer ? e.descriptionId ?? (e.desc ? i : void 0) : void 0,
			"data-focus-visible": _.value ? "" : void 0,
			onBlur: b,
			onPointerdown: x,
			onClick: u,
			onContextmenu: C,
			onDblclick: ee,
			onFocus: y,
			onKeydown: S,
			onMousedown: w,
			onMouseenter: f,
			onMouseleave: p,
			onMousemove: m,
			onMouseup: T,
			onTouchend: O,
			onTouchmove: D,
			onTouchstart: E,
			ref: l
		}), [
			e.desc && V("span", {
				id: i,
				hidden: !0
			}, [e.desc]),
			t.default?.(),
			e.accessibilityLayer && V("div", {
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
			}, [a.announcement.value])
		]);
	}
});
// packages/ui-vue/node_modules/vccs/dist/es/chart/ChartsWrapper.mjs
function ti(e) {
	return typeof e == "function" || Object.prototype.toString.call(e) === "[object Object]" && !it(e);
}
var ni = /* @__PURE__ */ H({
	name: "ChartsWrapper",
	props: $r,
	inheritAttrs: !1,
	emits: {
		...zr,
		resize: (e, t) => !0
	},
	setup(e, { attrs: t, slots: n, emit: r }) {
		let i = Zr();
		return fe(L()), () => V(ei, B(t, e, Br(r), {
			interactions: i,
			onResize: (e, t) => r("resize", e, t)
		}), ti(n) ? n : { default: () => [n] });
	}
}), ri = {
	width: "100%",
	height: "100%"
};
// packages/ui-vue/node_modules/vccs/dist/es/chart/chartRoot.mjs
function ii({ chartName: e, title: t, defaultTooltipEventType: n = "axis", validateTooltipEventTypes: r = ["axis"], ...i }) {
	let a = {
		...Rr,
		...i
	}, o = t ?? e.replace(/Chart$/, " chart").replace("RadialBar", "Radial bar");
	return function(t, { attrs: i, slots: s, emit: c }) {
		mn(t);
		let { effectiveWidth: l, effectiveHeight: u, hasValidSize: d, handleResize: f, isResponsive: p, measured: m, boxStyle: h } = Nr(t), g = ce({
			data: () => d.value ? t.data : void 0,
			layout: () => t.layout,
			size: () => ({
				width: l.value,
				height: u.value
			}),
			margin: () => t.margin,
			options: () => t.compact ? Q : {
				accessibilityLayer: t.accessibilityLayer,
				barCategoryGap: t.barCategoryGap ?? Q.barCategoryGap,
				barGap: t.barGap ?? Q.barGap,
				barSize: t.barSize,
				class: t.class,
				maxBarSize: t.maxBarSize,
				reverseStackOrder: t.reverseStackOrder,
				stackOffset: t.stackOffset,
				syncId: t.syncId,
				syncMethod: t.syncMethod
			},
			polar: () => t.layout === "centric" || t.layout === "radial" ? {
				cx: t.cx ?? Q.cx,
				cy: t.cy ?? Q.cy,
				startAngle: t.startAngle ?? Q.startAngle,
				endAngle: t.endAngle ?? Q.endAngle,
				innerRadius: t.innerRadius ?? Q.innerRadius,
				outerRadius: t.outerRadius ?? Q.outerRadius
			} : null,
			tooltip: () => ({
				chartName: e,
				capabilities: a,
				defaultTooltipEventType: n,
				validateTooltipEventTypes: r
			})
		});
		Te(g), Ke();
		let _ = O(t), v = re("v-charts-desc");
		return () => {
			let { compact: e, title: n, desc: r } = t, a = { ...i };
			if (e) return d.value ? V($e, null, [V(E, B({ layers: !0 }, i, {
				class: t.class,
				style: t.style
			}, { role: t.accessibilityLayer ? void 0 : t.role ?? "img" }, {
				width: l.value,
				height: u.value,
				title: n,
				desc: r
			}), { default: () => [V(Vr, { clipPathId: _ }, null), s.default?.()] })]) : null;
			if (!p.value && !d.value) return null;
			t.accessibilityLayer && (delete a.tabindex, delete a.role);
			let g = {}, y = {};
			for (let [e, t] of Object.entries(a)) e.startsWith("on") && typeof t == "function" ? g[e] = t : y[e] = t;
			return V($e, null, [V(ni, B({
				accessibilityLayer: t.accessibilityLayer,
				tabIndex: t.tabIndex,
				role: t.role,
				title: n ?? o,
				descriptionId: r ? v : void 0,
				isResponsive: p.value,
				boxStyle: h.value,
				interactive: !p.value || m.value,
				onResize: f,
				style: t.style,
				class: t.class,
				width: l.value,
				height: u.value
			}, g, Br(c)), { default: () => [d.value && V(E, B({ layers: !0 }, {
				...y,
				role: t.accessibilityLayer ? void 0 : t.role ?? "img",
				"aria-label": t.accessibilityLayer ? void 0 : n ?? o,
				"aria-describedby": r ? v : void 0
			}, {
				descriptionId: v,
				width: l.value,
				height: u.value,
				title: n,
				desc: r,
				style: ri
			}), { default: () => [V(Vr, { clipPathId: _ }, null), s.default?.()] }), s.tooltip?.()] })]);
		};
	};
}
function ai(e) {
	return {
		name: e.chartName,
		inheritAttrs: !1,
		emits: zr,
		setup: ii(e)
	};
}
export { xn as A, En as C, wn as D, kn as E, Yt as F, Jt as I, q as L, vn as M, fn as N, Sn as O, cn as P, On as S, An as T, zn as _, fr as a, jn as b, Yn as c, Kn as d, Wn as f, Bn as g, Hn as h, hr as i, Cn as j, bn as k, qn as l, Vn as m, Lr as n, Zn as o, Ln as p, Or as r, Xn as s, ai as t, Jn as u, Fn as v, Tn as w, Dn as x, Mn as y };
