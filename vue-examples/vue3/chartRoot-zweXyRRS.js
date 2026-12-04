import { $s as e, Ac as t, As as n, Bs as r, Cc as i, Cs as a, Dc as o, Ds as s, Ec as c, Es as l, Fc as u, Fs as d, Gs as f, Hs as p, Ic as m, Is as h, Ks as g, Ls as _, Mc as v, Ms as y, Ns as b, Oc as x, Os as S, Pc as C, Ps as w, Qo as T, Qs as E, Rc as D, Rs as O, Sc as k, Ss as A, Tc as j, Ts as ee, Us as M, Vs as te, Xo as N, Zs as P, _c as ne, _s as F, ac as re, as as ie, bc as ae, cc as oe, cs as I, dc as se, ds as ce, ec as le, fc as ue, gc as de, hc as fe, hs as pe, ic as me, is as he, jc as ge, js as _e, kc as ve, ks as ye, lc as be, ls as xe, mc as Se, ms as Ce, nc as we, ns as L, oc as Te, os as Ee, pc as De, ps as Oe, qs as ke, rc as Ae, sc as je, ss as Me, tc as Ne, ts as Pe, uc as Fe, us as Ie, vc as Le, vs as Re, wc as ze, ws as R, xc as Be, xs as z, yc as Ve, ys as He, zc as Ue, zs as We } from "./isolated-C-c7tuuM.js";
import { Cn as Ge, Ct as Ke, Jt as B, K as V, Nt as qe, Ot as Je, Qt as Ye, St as Xe, V as Ze, Wt as Qe, X as $e, Zt as et, at as tt, ct as nt, dt as H, et as U, ft as rt, kt as it, nt as W, qt as at, rt as ot, st as G, tn as st, vt as ct, wt as lt, xt as ut } from "./PopperRoot-B1MCp0uD.js";
// packages/ui-vue/node_modules/vccs/dist/es/utils/theme.mjs
var dt = [
	"#2563eb",
	"#f97316",
	"#14b8a6",
	"#a855f7",
	"#f59e0b",
	"#ec4899",
	"#06b6d4",
	"#84cc16"
];
function ft(e) {
	let t = Math.max(0, e) % dt.length;
	return `var(--v-charts-series-${t + 1}, var(--v-charts-series, ${dt[t]}))`;
}
// packages/ui-vue/node_modules/es-toolkit/dist/compat/_internal/toArray.mjs
function pt(e) {
	return Array.isArray(e) ? e : Array.from(e);
}
// packages/ui-vue/node_modules/es-toolkit/dist/array/last.mjs
function mt(e) {
	return e[e.length - 1];
}
// packages/ui-vue/node_modules/es-toolkit/dist/compat/array/last.mjs
function ht(e) {
	if (c(e) && e.length !== 0) return mt(pt(e));
}
// packages/ui-vue/node_modules/es-toolkit/dist/function/noop.mjs
function gt() {}
// packages/ui-vue/node_modules/es-toolkit/dist/predicate/isPlainObject.mjs
function _t(e) {
	if (!e || typeof e != "object") return !1;
	let t = Object.getPrototypeOf(e);
	return t !== null && t !== Object.prototype && Object.getPrototypeOf(t) !== null ? !1 : Object.prototype.toString.call(e) === "[object Object]";
}
// packages/ui-vue/node_modules/vccs/dist/es/utils/env.mjs
function vt() {
	return typeof document > "u";
}
// packages/ui-vue/node_modules/vccs/dist/es/utils/attrs.mjs
var yt = 2e4, K = /* @__PURE__ */ new Map(), bt = /* @__PURE__ */ new WeakMap(), xt, St = {
	position: "absolute",
	top: "-20000px",
	left: "0px",
	padding: "0px",
	margin: "0px",
	border: "none",
	whiteSpace: "pre"
}, Ct = "v-charts_measurement_span";
function wt(e) {
	let t = { ...e };
	return Object.keys(t).forEach((e) => {
		t[e] || delete t[e];
	}), t;
}
function Tt(e) {
	let t = bt.get(e);
	return t === void 0 && (t = JSON.stringify(wt(e)), bt.set(e, t)), t;
}
function q(e, t = {}, n = !vt()) {
	if (e == null || !n) return {
		width: 0,
		height: 0
	};
	let r = Tt(t), i = `${r}\u0000${e}`, a = K.get(i);
	if (a) return a;
	try {
		let n = document.getElementById(Ct);
		n || (n = document.createElement("span"), n.setAttribute("id", Ct), n.setAttribute("aria-hidden", "true"), document.body.appendChild(n), xt = void 0), xt !== r && (n.removeAttribute("style"), Object.assign(n.style, {
			...St,
			...wt(t)
		}), xt = r), n.textContent = `${e}`;
		let a = n.getBoundingClientRect(), o = {
			width: a.width,
			height: a.height
		};
		if (K.size >= yt) {
			let e = yt / 4;
			for (let t of K.keys()) if (K.delete(t), --e <= 0) break;
		}
		return K.set(i, o), o;
	} catch {
		return {
			width: 0,
			height: 0
		};
	}
}
// packages/ui-vue/node_modules/vccs/dist/es/utils/ReduceCSSCalc.mjs
var Et = /(-?\d+(?:\.\d+)?[a-z%]*)([*/])(-?\d+(?:\.\d+)?[a-z%]*)/i, Dt = /(-?\d+(?:\.\d+)?[a-z%]*)([+-])(-?\d+(?:\.\d+)?[a-z%]*)/i, Ot = /^px|cm|vh|vw|em|rem|%|mm|in|pt|pc|ex|ch|vmin|vmax|Q$/, kt = /(-?\d+(?:\.\d+)?)([a-z%]+)?/i, At = {
	cm: 96 / 2.54,
	mm: 96 / 25.4,
	pt: 96 / 72,
	pc: 16,
	in: 96,
	Q: 96 / 101.6,
	px: 1
}, jt = Object.keys(At), J = "NaN";
function Mt(e, t) {
	return e * At[t];
}
var Nt = class e {
	static parse(t) {
		let [, n, r] = kt.exec(t) ?? [];
		return new e(parseFloat(n), r ?? "");
	}
	constructor(e, t) {
		this.num = e, this.unit = t, this.num = e, this.unit = t, ge(e) && (this.unit = ""), t !== "" && !Ot.test(t) && (this.num = NaN, this.unit = ""), jt.includes(t) && (this.num = Mt(e, t), this.unit = "px");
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
		return ge(this.num);
	}
};
function Pt(e) {
	if (e.includes(J)) return J;
	let t = e;
	for (; t.includes("*") || t.includes("/");) {
		let [, e, n, r] = Et.exec(t) ?? [], i = Nt.parse(e ?? ""), a = Nt.parse(r ?? ""), o = n === "*" ? i.multiply(a) : i.divide(a);
		if (o.isNaN()) return J;
		t = t.replace(Et, o.toString());
	}
	for (; t.includes("+") || /.-\d+(?:\.\d+)?/.test(t);) {
		let [, e, n, r] = Dt.exec(t) ?? [], i = Nt.parse(e ?? ""), a = Nt.parse(r ?? ""), o = n === "+" ? i.add(a) : i.subtract(a);
		if (o.isNaN()) return J;
		t = t.replace(Dt, o.toString());
	}
	return t;
}
var Ft = /\(([^()]*)\)/;
function It(e) {
	let t = e, n;
	for (; (n = Ft.exec(t)) != null;) {
		let [, e] = n;
		t = t.replace(Ft, Pt(e));
	}
	return t;
}
function Lt(e) {
	let t = e.replace(/\s+/g, "");
	return t = It(t), t = Pt(t), t;
}
function Rt(e) {
	try {
		return Lt(e);
	} catch {
		return J;
	}
}
function zt(e) {
	let t = Rt(e.slice(5, -1));
	return t === J ? "" : t;
}
// packages/ui-vue/node_modules/vccs/dist/es/components/Text.vue_vue_type_script_setup_true_lang.mjs
var Bt = [
	"x",
	"y",
	"transform",
	"text-anchor",
	"fill"
], Vt = ["x", "dy"], Ht = /* @__PURE__ */ W({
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
		let t = e, n = Je(), r = V(() => ve(n)), i = We(), a = /[ \f\n\r\t\v\u2028\u2029]+/;
		function o(e, t, n) {
			let r = [];
			return e != null && (r = t ? e.toString().split("") : e.toString().split(a)), {
				wordsWithComputedWidth: r.map((e) => ({
					word: e,
					width: q(e, n, i.value).width
				})),
				spaceWidth: t ? 0 : q("\xA0", n, i.value).width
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
		let l = V(() => c({
			width: t.width,
			scaleToFit: t.scaleToFit,
			value: t.value,
			style: t.style,
			breakAll: t.breakAll,
			maxLines: t.maxLines
		})), u = V(() => Number(t.x) + (typeof t.dx == "number" ? t.dx : 0)), d = V(() => Number(t.y) + (typeof t.dy == "number" ? t.dy : 0)), f = V(() => {
			switch (t.verticalAnchor) {
				case "start": return zt(`calc(${t.capHeight})`);
				case "middle": return zt(`calc(${(l.value.length - 1) / 2} * -${t.lineHeight} + (${t.capHeight} / 2))`);
				default: return zt(`calc(${l.value.length - 1} * -${t.lineHeight})`);
			}
		}), p = V(() => {
			let e = [];
			return t.scaleToFit && l.value[0]?.width && t.width && e.push(`scale(${Number(t.width) / l.value[0].width})`), t.angle && e.push(`rotate(${t.angle}, ${u.value}, ${d.value})`), e.join(" ");
		});
		return (e, n) => (ut(), $e("text", H(r.value, {
			x: u.value,
			y: d.value,
			transform: p.value || void 0,
			"text-anchor": t.textAnchor,
			fill: t.fill && t.fill.includes("url") ? "var(--v-charts-text, #808080)" : t.fill,
			class: "v-charts-text",
			style: t.style
		}), [lt(e.$slots, "default", {}, () => [(ut(!0), $e(Ze, null, Ke(l.value, (e, n) => (ut(), $e("tspan", {
			key: n,
			x: u.value,
			dy: n === 0 ? f.value : t.lineHeight
		}, Ge(e.words.join(t.breakAll ? "" : " ")), 9, Vt))), 128))])], 16, Bt));
	}
});
// packages/ui-vue/node_modules/vccs/dist/es/utils/attributes.mjs
/* @__NO_SIDE_EFFECTS__ */
function Y(e) {
	return e;
}
var Ut = {
	id: { type: String },
	data: { type: Array },
	valueAccessor: {
		type: Function,
		default: (e) => Array.isArray(e.value) ? ht(e.value) : e.value
	},
	clockWise: { type: Boolean },
	dataKey: { type: [String, Function] },
	textBreakAll: { type: Boolean },
	position: { type: [String, Object] },
	offset: { type: Number },
	angle: { type: Number },
	formatter: { type: Function }
}, Wt = {
	id: { type: String },
	class: {
		...t,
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
}, Gt = {
	...Wt,
	parentViewBox: { type: Object },
	index: { type: Number }
}, Kt = /* @__PURE__ */ W({
	name: "VChartsLayer",
	inheritAttrs: !1,
	setup(e, { attrs: t, slots: n }) {
		return () => U("g", H(ve(t), { class: "v-charts-layer" }), [n.default?.()]);
	}
});
// packages/ui-vue/node_modules/vccs/dist/es/utils/chart.mjs
function qt(e, t, n) {
	return ye(typeof t == "function" ? e : Ye(e), t, n);
}
// packages/ui-vue/node_modules/vccs/dist/es/components/label/utils.mjs
function Jt(e) {
	let { cx: t, cy: n, angle: r, startAngle: i, endAngle: a, r: o, radius: s, innerRadius: c, outerRadius: l, x: u, y: d, top: f, left: p, width: m, height: h, clockWise: g, labelViewBox: _ } = e;
	if (_) return _;
	if (C(m) && C(h)) {
		if (C(u) && C(d)) return {
			x: u,
			y: d,
			width: m,
			height: h
		};
		if (C(f) && C(p)) return {
			x: f,
			y: p,
			width: m,
			height: h
		};
	}
	if (C(u) && C(d)) return {
		x: u,
		y: d,
		width: 0,
		height: 0
	};
	if (C(t) && C(n)) return {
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
function Yt(e) {
	if ("cx" in e && C(e.cx)) return {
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
function Xt(e) {
	return "cx" in e;
}
function Zt(e, t) {
	return S(t - e) * Math.min(Math.abs(t - e), 360);
}
function Qt(e, t, n, r, i, a) {
	let { offset: o = 5, class: s, id: c } = e, { cx: l, cy: u, innerRadius: d, outerRadius: f, startAngle: p, endAngle: m, clockWise: h } = i, g = (d + f) / 2, _ = Zt(p, m), v = _ >= 0 ? 1 : -1, y, b;
	switch (t) {
		case "insideStart":
			y = p + v * o, b = h;
			break;
		case "insideEnd":
			y = m - v * o, b = !h;
			break;
		case "end":
			y = m + v * o, b = h;
			break;
		default: throw Error(`Unsupported position ${t}`);
	}
	b = _ <= 0 ? b : !b;
	let x = R(l, u, g, y), S = R(l, u, g, y + (b ? 1 : -1) * 359), C = `M${x.x},${x.y} A${g},${g},0,1,${+!b},${S.x},${S.y}`, w = c ?? a;
	return U("text", H({ "data-slot": "label" }, r, {
		"dominant-baseline": "central",
		class: ["v-charts-radial-bar-label", s]
	}), [U("defs", null, [U("path", {
		id: w,
		d: C
	}, null)]), U("textPath", { "xlink:href": `#${w}` }, [n])]);
}
function $t(e, t) {
	let { offset: n = 5, position: r } = e, { cx: i, cy: a, innerRadius: o, outerRadius: s, startAngle: c, endAngle: l } = t, u = (c + l) / 2;
	if (r === "outside") {
		let { x: e, y: t } = R(i, a, s + n, u);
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
	let d = (o + s) / 2, { x: f, y: p } = R(i, a, d, u);
	return {
		x: f,
		y: p,
		textAnchor: "middle",
		verticalAnchor: "middle"
	};
}
function en(e, t) {
	let { offset: n = 5, position: r } = e, i = e.parentViewBox && Yt(e.parentViewBox), a = i && !Xt(i) ? i : void 0, { x: o, y: c, width: l, height: d } = t, f = d >= 0 ? 1 : -1, p = f * n, m = f > 0 ? "end" : "start", h = f > 0 ? "start" : "end", g = l >= 0 ? 1 : -1, _ = g * n, v = g > 0 ? "end" : "start", y = g > 0 ? "start" : "end";
	if (r === "top") return {
		x: o + l / 2,
		y: c - f * n,
		textAnchor: "middle",
		verticalAnchor: m,
		...a ? {
			height: Math.max(c - a.y, 0),
			width: l
		} : {}
	};
	if (r === "bottom") return {
		x: o + l / 2,
		y: c + d + p,
		textAnchor: "middle",
		verticalAnchor: h,
		...a ? {
			height: Math.max(a.y + a.height - (c + d), 0),
			width: l
		} : {}
	};
	if (r === "left") {
		let e = {
			x: o - _,
			y: c + d / 2,
			textAnchor: v,
			verticalAnchor: "middle"
		};
		return {
			...e,
			...a ? {
				width: Math.max(e.x - a.x, 0),
				height: d
			} : {}
		};
	}
	if (r === "right") {
		let e = {
			x: o + l + _,
			y: c + d / 2,
			textAnchor: y,
			verticalAnchor: "middle"
		};
		return {
			...e,
			...a ? {
				width: Math.max(a.x + a.width - e.x, 0),
				height: d
			} : {}
		};
	}
	let b = a ? {
		width: l,
		height: d
	} : {};
	if (r === "insideLeft") return {
		x: o + _,
		y: c + d / 2,
		textAnchor: y,
		verticalAnchor: "middle",
		...b
	};
	if (r === "insideRight") return {
		x: o + l - _,
		y: c + d / 2,
		textAnchor: v,
		verticalAnchor: "middle",
		...b
	};
	if (r === "insideTop") return {
		x: o + l / 2,
		y: c + p,
		textAnchor: "middle",
		verticalAnchor: h,
		...b
	};
	if (r === "insideBottom") return {
		x: o + l / 2,
		y: c + d - p,
		textAnchor: "middle",
		verticalAnchor: m,
		...b
	};
	if (r === "insideTopLeft") return {
		x: o + _,
		y: c + p,
		textAnchor: y,
		verticalAnchor: h,
		...b
	};
	if (r === "insideTopRight") return {
		x: o + l - _,
		y: c + p,
		textAnchor: v,
		verticalAnchor: h,
		...b
	};
	if (r === "insideBottomLeft") return {
		x: o + _,
		y: c + d - p,
		textAnchor: y,
		verticalAnchor: m,
		...b
	};
	if (r === "insideBottomRight") return {
		x: o + l - _,
		y: c + d - p,
		textAnchor: v,
		verticalAnchor: m,
		...b
	};
	let x = typeof r == "object" ? r : void 0;
	return x?.x != null && x.y != null && (C(x.x) || u(x.x)) && (C(x.y) || u(x.y)) ? {
		x: o + s(x.x, l),
		y: c + s(x.y, d),
		textAnchor: "end",
		verticalAnchor: "end",
		...b
	} : {
		x: o + l / 2,
		y: c + d / 2,
		textAnchor: "middle",
		verticalAnchor: "middle",
		...b
	};
}
// packages/ui-vue/node_modules/vccs/dist/es/context/polarLabelViewBoxContext.mjs
var tn = Symbol("polar-label-view-box");
function nn() {
	return G(tn, V(() => void 0));
}
// packages/ui-vue/node_modules/vccs/dist/es/components/label/LabelView.mjs
var rn = /* @__PURE__ */ W({
	name: "LabelView",
	props: Gt,
	slots: Object,
	setup(e, { slots: t, attrs: n }) {
		let r = ke("v-charts-radial-line"), i = z().viewBox, a = nn();
		return () => {
			let { viewBox: o, value: s, position: c, textBreakAll: l, formatter: u } = e, d = o || a.value || i.value;
			if (!d || v(s) && !t.content) return null;
			let f = Yt(d);
			if (t.content) return t.content({
				...e,
				viewBox: f
			});
			let p = s;
			if (typeof u == "function" && (p = u(p)), Xt(f) && (c === "insideStart" || c === "insideEnd" || c === "end")) return Qt(e, c, p, n, f, r);
			let m = Xt(f) ? $t(e, f) : en(e, f), h = n.textAnchor != null && (n.textAnchor === "start" || n.textAnchor === "middle" || n.textAnchor === "end") ? n.textAnchor : m.textAnchor;
			return U(Ht, H({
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
}), an = Symbol("v-charts-cartesian-label-list");
function on(e) {
	return Xe(an, e), e;
}
function sn(e) {
	let t = G(an, e);
	if (t === void 0) throw Error("vccs: useCartesianLabelListData requires its provider.");
	return t;
}
// packages/ui-vue/node_modules/vccs/dist/es/components/label/LabelListView.mjs
function cn(e) {
	return typeof e == "function" || Object.prototype.toString.call(e) === "[object Object]" && !nt(e);
}
var ln = /* @__PURE__ */ W({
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
		let r = n(), i = p("label"), a = sn(null);
		return () => {
			let n, o = e.item, s = e.svgAttrs, { dataKey: c, valueAccessor: l, clockWise: u, id: d, formatter: f, ...p } = o, m = o.data ?? a?.value;
			if (!m || !m.length) return null;
			let h = U(Kt, { class: "v-charts-label-list" }, cn(n = m.map((e, n) => {
				let r = v(c) ? l(e, n) : qt(e && e.payload, c), i = typeof r == "number" || typeof r == "string" ? r : void 0, a = v(d) ? void 0 : `${d}-${n}`, o = Jt(v(u) ? e : {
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
				return U(rn, H(p, s, g == null ? {} : { fill: g }, m, {
					id: a,
					parentViewBox: e.parentViewBox,
					value: f ? f(r) : i,
					viewBox: o,
					key: `label-${String(e.key ?? n)}`,
					index: n
				}), null);
			})) ? n : { default: () => [n] });
			return r(h, i);
		};
	}
}), un = /* @__PURE__ */ Y(/* @__PURE__ */ W({
	name: "LabelList",
	props: Ut,
	slots: Object,
	setup(e, { attrs: t, slots: n }) {
		let r = _e(ln);
		return () => tt(r, {
			item: e,
			svgAttrs: t
		}, n);
	}
})), dn = Symbol("vccs-chart-animation");
function fn(e) {
	Xe(dn, e);
}
function pn() {
	return G(dn, {});
}
// packages/ui-vue/node_modules/vccs/dist/es/hooks/useSeriesProps.mjs
var mn = /* @__PURE__ */ new WeakMap();
function hn(e) {
	return mn.get(e);
}
function gn(e, t = []) {
	let n = I(), r = n.legend, i = Symbol("series-color"), a = V(() => ft((n.items.cartesian.entries.value.length ? n.items.cartesian.entries.value : n.items.polar.entries.value.filter((e) => e.type === "radar")).findIndex((e) => e.seriesId === i))), o = pn(), s = V(() => e.hide || e.dataKey !== void 0 && r.state.value.hidden.has(String(e.dataKey))), c = new Proxy(e, { get(n, r, i) {
		return (r === "fill" || r === "stroke") && t.includes(r) ? Reflect.get(n, r, i) ?? a.value : r === "hide" ? s.value : r === "isAnimationActive" ? e.isAnimationActive ?? o.isAnimationActive ?? !0 : r === "transition" ? e.transition ?? o.transition : Reflect.get(n, r, i);
	} });
	return t.length && mn.set(c, i), c;
}
// packages/ui-vue/node_modules/vccs/dist/es/events/itemEvents.mjs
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
		provide: (e) => Xe(r, e),
		use: () => {
			let e = G(r);
			if (!e) throw Error("Item events require a graphical item owner");
			return e;
		}
	};
}
var _n = { "update:activeIndex": (e) => !0 }, vn = X(_n), yn = X({}), bn = X({}), xn = X({});
X(_n), X({}), X({}), X({});
// packages/ui-vue/node_modules/vccs/dist/es/core/coordinates.mjs
function Sn(e, t) {
	if (!t || t.length !== 2 || !C(t[0]) || !C(t[1])) return e;
	let n = Math.min(t[0], t[1]), r = Math.max(t[0], t[1]), i = [e[0], e[1]];
	return (!C(e[0]) || e[0] < n) && (i[0] = n), (!C(e[1]) || e[1] > r) && (i[1] = r), i[0] > r && (i[0] = r), i[1] < n && (i[1] = n), i;
}
function Cn(e) {
	return e == null ? void 0 : String(e);
}
function wn({ axis: e, ticks: t, bandSize: n, entry: r, index: i, dataKey: a }) {
	if (e.type === "category") {
		if (!e.allowDuplicatedCategory && e.dataKey && !v(r[e.dataKey])) {
			let i = l(t, "value", r[e.dataKey]);
			if (i) return i.coordinate + n / 2;
		}
		return t[i] ? t[i].coordinate + n / 2 : null;
	}
	let o = ye(r, v(a) ? e.dataKey : a), s = D(o instanceof Date ? Number(o) : o);
	return s == null ? null : e.scale(s);
}
function Tn({ numericAxis: e }) {
	let t = e.scale.domain();
	if (e.type === "number") {
		let e = Math.min(t[0], t[1]), n = Math.max(t[0], t[1]);
		return e <= 0 && n >= 0 ? 0 : n < 0 ? n : e;
	}
	return t[0];
}
function En({ axis: e, ticks: t, offset: n, bandSize: r, entry: i, index: a }) {
	if (e.type === "category") return t[a] ? t[a].coordinate + n : null;
	let o = ye(i, e.dataKey, e.scale.domain()[a]), s = D(o instanceof Date ? Number(o) : o);
	return s == null ? null : e.scale(s) - r / 2 + n;
}
function Dn(e, t) {
	return e != null && e.length > 0 && (!!t || e.length === 1);
}
function On(e) {
	return e && typeof e == "object" && "clipDot" in e ? !!e.clipDot : !0;
}
// packages/ui-vue/node_modules/vccs/dist/es/cartesian/useNeedsClip.mjs
function kn(e, t) {
	let n = I(), r = V(() => n.axis("xAxis", st(e)).settings.value.allowDataOverflow), i = V(() => n.axis("yAxis", st(t)).settings.value.allowDataOverflow);
	return {
		needClip: V(() => r.value || i.value),
		needClipX: r,
		needClipY: i
	};
}
// packages/ui-vue/node_modules/vccs/dist/es/animation/useAnimationCallbacks.mjs
function An(e, t) {
	let n = !0;
	return Qe(() => {
		n = !1;
	}), {
		onStart: () => {
			rt(() => {
				n && e();
			});
		},
		onEnd: () => {
			rt(() => {
				n && t();
			});
		}
	};
}
// packages/ui-vue/node_modules/es-toolkit/dist/predicate/isEqualWith.mjs
function jn(e, t, n) {
	return Z(e, t, void 0, void 0, void 0, void 0, n);
}
function Z(e, t, n, r, i, a, o) {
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
		case "object": return Mn(e, t, a, o);
	}
	return Mn(e, t, a, o);
}
function Mn(t, n, r, a) {
	if (Object.is(t, n)) return !0;
	let s = ze(t), c = ze(n);
	if (s === "[object Arguments]" && (s = fe), c === "[object Arguments]" && (c = fe), s !== c) return !1;
	switch (s) {
		case Le: return t.toString() === n.toString();
		case Se: {
			let e = t.valueOf(), r = n.valueOf();
			return o(e, r);
		}
		case Ae:
		case re:
		case Ve: return Object.is(t.valueOf(), n.valueOf());
		case de: return t.source === n.source && t.flags === n.flags;
		case be: return t === n;
	}
	r ??= /* @__PURE__ */ new Map();
	let l = r.get(t), u = r.get(n);
	if (l != null && u != null) return l === n;
	r.set(t, n), r.set(n, t);
	try {
		switch (s) {
			case De:
				if (t.size !== n.size) return !1;
				for (let [e, i] of t.entries()) if (!n.has(e) || !Z(i, n.get(e), e, t, n, r, a)) return !1;
				return !0;
			case ne: {
				if (t.size !== n.size) return !1;
				let e = Array.from(t.values()), i = Array.from(n.values());
				for (let o = 0; o < e.length; o++) {
					let s = e[o], c = i.findIndex((e) => Z(s, e, void 0, t, n, r, a));
					if (c === -1) return !1;
					i.splice(c, 1);
				}
				return !0;
			}
			case le:
			case k:
			case i:
			case ae:
			case Be:
			case we:
			case ue:
			case Fe:
			case se:
			case Ne:
			case je:
			case oe:
				if (E(t) !== E(n) || t.length !== n.length) return !1;
				for (let e = 0; e < t.length; e++) if (!Z(t[e], n[e], e, t, n, r, a)) return !1;
				return !0;
			case e: return t.byteLength === n.byteLength && Mn(new Uint8Array(t), new Uint8Array(n), r, a);
			case me: return t.byteLength !== n.byteLength || t.byteOffset !== n.byteOffset ? !1 : Mn(new Uint8Array(t), new Uint8Array(n), r, a);
			case Te: return t.name === n.name && t.message === n.message;
			case fe: {
				if (!(Mn(t.constructor, n.constructor, r, a) || _t(t) && _t(n))) return !1;
				let e = [...Object.keys(t), ...P(t)], i = [...Object.keys(n), ...P(n)];
				if (e.length !== i.length) return !1;
				for (let i = 0; i < e.length; i++) {
					let o = e[i], s = t[o];
					if (!Object.hasOwn(n, o) || !Z(s, n[o], o, t, n, r, a)) return !1;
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
function Nn(e, t) {
	return jn(e, t, gt);
}
// packages/ui-vue/node_modules/vccs/dist/es/animation/useKeyedTransition.mjs
var Pn = (e) => e < 0 ? 0 : e > 1 ? 1 : e;
function Fn(e, t) {
	let n = et([]), i = et(!1), a = Pe(), o = ot(), s = o == null, c = O(), l = y(), u = !1, d = M(), p = r(), m = te(), h, g = !1, _ = !1, v, b = /* @__PURE__ */ new Map(), x;
	t.followsSeries || f().register(t.isActive);
	let S;
	function C() {
		S?.stop(), S = void 0;
	}
	function w(e) {
		n.value = e.filter((e) => e.phase !== "exit").map(({ key: e, to: t }) => ({
			key: e,
			value: t,
			phase: "update"
		}));
	}
	function T(e) {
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
		x = e, C(), _ = !1, n.value = T(e).map(({ key: e, value: t }) => ({
			key: e,
			value: t,
			phase: "update"
		})), i.value = !1;
	}
	function D(e, r) {
		let i = n.value, a = new Map(i.map((e) => [e.key, e.value])), o = T(e), s = new Set(o.map((e) => e.key)), c = (e, t) => {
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
			reduced: a.value,
			size: d(),
			dragging: p.value,
			seen: m.value
		};
	}
	function A(e) {
		if (!e) return;
		let { next: r, active: a, reduced: o, size: d, dragging: f, seen: p } = e, m = r ?? [];
		if (!s && !l && a) {
			n.value = D(m, t.reveal?.()).map(({ key: e, from: t }) => ({
				key: e,
				value: t,
				phase: "enter",
				progress: 0
			}));
			return;
		}
		let y = c && !u;
		if (y && (t.entranceAfterHydration ?? !t.followsSeries) && a && m.length) {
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
				n.value = e, c = !1, rt(() => E(m)), u = !0;
				return;
			}
			if (d === null || !p) {
				n.value = e;
				return;
			}
			n.value = [], y = !1;
		}
		if ((d === null || !p) && !y && !u && !l && a && o !== "reduce") {
			n.value = [];
			return;
		}
		let O = d != null && d !== h && (h !== void 0 || u && !_);
		h = d ?? h, c = !1, O && (g = !0, typeof requestAnimationFrame == "function" ? requestAnimationFrame(() => {
			g = !1;
		}) : g = !1);
		let k = g && !O, A = !1;
		if ((O || k) && _ && t.keepEntrance && a && o !== "reduce" && !f) {
			let e = new Map(n.value.map((e) => [e.key, e.value]));
			n.value = T(m).map(({ key: n, value: r }) => {
				let i = e.get(n);
				return {
					key: n,
					phase: "update",
					value: i === void 0 ? r : t.keepEntrance(i, r)
				};
			}), A = !0;
		}
		if (y || !a || o === "reduce" || (O || k) && !A || f) {
			u = !0, E(m);
			return;
		}
		let j = !u;
		if (!j && Nn(m, x)) return;
		x = m;
		let ee = j ? t.reveal?.() : void 0, M = D(m, ee);
		if (!j && M.every((e) => e.phase === "update" && Nn(e.from, e.to))) {
			C(), _ = !1, i.value = !1, w(M);
			return;
		}
		let te = j ? ee?.order && !t.entrance : _ && b.size > 0;
		j && (b = new Map(te ? M.map((e) => [e.key, Pn(ee.order(e.to)) * L.spread * L.duration]) : []));
		let N = _ ? v?.elapsed ?? 0 : 0, P = j ? t.entrance?.() ?? (te ? L : he.enter) : void 0;
		if (j) v = {
			elapsed: 0,
			timing: P
		};
		else if (_ && v) {
			let e = In(v.timing, N);
			e.duration >= he.update.duration && (P = e);
		}
		let ne = (e) => P ?? he[t.connected ? "update" : e];
		u = !0, C(), _ ||= j, i.value = !0, t.onStart?.();
		let F = (e) => {
			n.value = M.map((n) => {
				let { key: r, from: i, to: a, phase: o } = n, s = e(n);
				return {
					key: r,
					phase: o,
					progress: Pn(s),
					value: s === 1 ? a : t.interpolate(i, a, s)
				};
			});
		}, re = () => {
			S = void 0, _ = !1, w(M), i.value = !1, t.onEnd?.();
		}, ae = t.transition?.();
		if (ae) {
			F(() => 0), S = ie(0, 1, {
				...ae,
				onUpdate: (e) => F(() => e),
				onComplete: re
			});
			return;
		}
		let oe = Math.max(...M.map((e) => ne(e.phase).duration), 0), I = L.duration * (1 - L.spread);
		F(() => 0), S = ie(0, oe, {
			duration: oe,
			ease: "linear",
			onUpdate: (e) => {
				_ && v && (v.elapsed = N + e), F((t) => {
					let n = P && te ? b.get(t.key) : void 0;
					if (n !== void 0) {
						let t = L.ease(Pn((N - n) / I)), r = L.ease(Pn((N + e - n) / I));
						return t >= 1 ? 1 : (r - t) / (1 - t);
					}
					let { duration: r, ease: i } = ne(t.phase);
					return i(Pn(e / r));
				});
			},
			onComplete: re
		});
	}
	return qe(k, A, { immediate: !0 }), o && ct(() => {
		s = !0, t.isActive() && a.value !== "reduce" && (n.value = [], A(k()));
	}), Qe(C), {
		items: n,
		isAnimating: i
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
	return Gn(e) ?? Gn(t) ?? n ?? ft(r);
}
// packages/ui-vue/node_modules/vccs/dist/es/hooks/useSetupGraphicalItem.mjs
function qn(e, t, n) {
	let r = xe(() => e.data), i = V(() => [{
		inactive: e.hide,
		dataKey: e.dataKey,
		type: e.legendType,
		color: Wn(t, e),
		value: F(e.name, e.dataKey),
		payload: {
			...e,
			data: r.value
		}
	}]), a = V(() => ({
		seriesId: hn(e),
		data: r.value,
		dataKey: e.dataKey,
		stackId: Cn(e.stackId),
		hide: e.hide ?? !1,
		xAxisId: e.xAxisId ?? 0,
		yAxisId: e.yAxisId ?? 0,
		zAxisId: e.zAxisId,
		barSize: e.barSize,
		minPointSize: e.minPointSize,
		type: t,
		errorBars: n?.errorBars?.value
	}));
	return I().items.cartesian.register(a), I().legend.entries.register(i), n?.skipTooltip || Jn(e, t, r), {
		data: r,
		settings: a
	};
}
function Jn(e, t, n, r, i) {
	let a = V(() => ({
		dataDefinedOnItem: n.value,
		positions: r?.(),
		model: i,
		settings: {
			stroke: e.stroke,
			strokeWidth: e.strokeWidth,
			fill: e.fill,
			dataKey: e.dataKey,
			nameKey: void 0,
			name: F(e.name, e.dataKey),
			hide: e.hide,
			type: e.tooltipType,
			color: Wn(t, e),
			unit: e.unit
		}
	}));
	return I().tooltip.entries.register(a), Ce(a), a;
}
// packages/ui-vue/node_modules/vccs/dist/es/cartesian/GraphicalItemClipPath.mjs
var Yn = /* @__PURE__ */ W({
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
		let t = z().offset, { needClipX: n, needClipY: r, needClip: i } = kn(() => e.xAxisId, () => e.yAxisId);
		return () => {
			if (!i.value) return null;
			let a = n.value, o = r.value, { left: s, top: c, width: l, height: u } = t.value;
			return U("clipPath", { id: `clipPath-${e.clipPathId}` }, [U("rect", {
				x: a ? s : s - l / 2,
				y: o ? c : c - u / 2,
				width: a ? l : l * 2,
				height: o ? u : u * 2
			}, null)]);
		};
	}
}), Xn = /* @__PURE__ */ W({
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
		let t = z().offset;
		return () => {
			if (On(e.dot)) return null;
			let n = typeof e.dot == "object" && e.dot !== null ? e.dot : {}, r = "r" in n ? Number(n.r) : 3, i = "strokeWidth" in n ? Number(n.strokeWidth) : 2, a = r * 2 + i, { left: o, top: s, width: c, height: l } = t.value;
			return U("clipPath", { id: `clipPath-dots-${e.clipPathId}` }, [U("rect", {
				x: o - a / 2,
				y: s - a / 2,
				width: c + a,
				height: l + a
			}, null)]);
		};
	}
}), Zn = /* @__PURE__ */ Y(/* @__PURE__ */ W({
	name: "Label",
	props: Wt,
	inheritAttrs: !1,
	slots: Object,
	setup(e, { attrs: t, slots: n }) {
		return () => {
			let { parentViewBox: r, "parent-view-box": i, index: a, ...o } = t;
			return tt(rn, {
				...o,
				...e
			}, n);
		};
	}
}));
// packages/ui-vue/node_modules/vccs/dist/es/animation/useTickMotion.mjs
function Qn(e, t, n) {
	let r = f(), i = !1;
	ct(() => {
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
		let a = c, d, f = () => (d === void 0 && (d = n(t, a)), d), p = t.coordinate, h = c === 0 || m(e, p, f, u, s);
		h || (c = 0, u = o, l += 1), h && (u = p + e * (f() / 2 + i), c += l);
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
		m(e, r.tickCoord, u, s, c) && (c = r.tickCoord - e * (u() / 2 + i), a[t] = {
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
		}, m(e, t.tickCoord, () => a, c, l) && (l = t.tickCoord - e * (a / 2 + i), o[s - 1] = {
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
		m(e, r.tickCoord, s, c, l) && (c = r.tickCoord + e * (s() / 2 + i), o[t] = {
			...r,
			isShow: !0
		});
	}
	return o;
}
function cr(e, t, n, r = !vt()) {
	let { tick: i, ticks: a, viewBox: o, minTickGap: s, orientation: c, interval: l, tickFormatter: u, unit: d, angle: f } = e;
	if (!a || !a.length || !i) return [];
	if (C(l) || !r) return tr(a, C(l) ? l : 0) ?? [];
	let p = [], m = c === "top" || c === "bottom" ? "width" : "height", h = d && m === "width" ? q(d, {
		fontSize: t,
		letterSpacing: n
	}, r) : {
		width: 0,
		height: 0
	}, g = (e, i) => {
		let a = typeof u == "function" ? u(e.value, i) : e.value;
		return m === "width" ? rr(q(a, {
			fontSize: t,
			letterSpacing: n
		}, r), h, f) : q(a, {
			fontSize: t,
			letterSpacing: n
		}, r)[m];
	}, _ = a.length >= 2 ? S(a[1].coordinate - a[0].coordinate) : 1, v = ir(o, _, m);
	return l === "equidistantPreserveStart" ? ar(_, v, g, a, s) : (p = l === "preserveStart" || l === "preserveStartEnd" ? sr(_, v, g, a, s, l === "preserveStartEnd") : or(_, v, g, a, s), p.filter((e) => e.isShow));
}
// packages/ui-vue/node_modules/vccs/dist/es/cartesian/cartesian-axis/CartesianAxis.mjs
var lr = /* @__PURE__ */ Y(/* @__PURE__ */ W({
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
	setup(e, { slots: t }) {
		let n = We(), r = at({
			fontSize: "",
			letterSpacing: ""
		}), i = (t) => {
			let { x: n, y: r, width: i, height: a, orientation: o, tickSize: s, mirror: c, tickMargin: l } = e, u, d, f, p, m, h, g = c ? -1 : 1, _ = t.tickSize || s, v = C(t.tickCoord) ? t.tickCoord : t.coordinate;
			switch (o) {
				case "top":
					u = d = t.coordinate, p = r + +!c * a, f = p - g * _, h = f - g * l, m = v;
					break;
				case "left":
					f = p = t.coordinate, d = n + +!c * i, u = d - g * _, m = u - g * l, h = v;
					break;
				case "right":
					f = p = t.coordinate, d = n + +c * i, u = d + g * _, m = u + g * l, h = v;
					break;
				default: u = d = t.coordinate, p = r + +c * a, f = p + g * _, h = f + g * l, m = v;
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
		}, a = () => {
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
		}, o = () => {
			let { orientation: t, mirror: n } = e;
			switch (t) {
				case "left":
				case "right": return "middle";
				case "top": return n ? "start" : "end";
				default: return n ? "end" : "start";
			}
		}, s = () => {
			let { x: t, y: n, width: r, height: i, orientation: a, mirror: o, axisLine: s } = e, c = {
				...x(e, !1),
				...x(s, !1),
				fill: "none",
				x1: 0,
				y1: 0,
				x2: 0,
				y2: 0
			};
			if (a === "top" || a === "bottom") {
				let e = +(a === "top" && !o || a === "bottom" && o);
				c = {
					...c,
					x1: t,
					y1: n + e * i,
					x2: t + r,
					y2: n + e * i
				};
			} else {
				let e = +(a === "left" && !o || a === "right" && o);
				c = {
					...c,
					x1: t + e * r,
					y1: n,
					x2: t + e * r,
					y2: n + i
				};
			}
			return U("line", H(c, { class: ["v-charts-cartesian-axis-line", j(s, "class")] }), null);
		};
		function c(e, t) {
			let n = ["v-charts-cartesian-axis-tick-value", e.class];
			return U(Ht, H(e, {
				class: n,
				value: t
			}), null);
		}
		let l = V(() => cr({
			...e,
			angle: e.angle ?? 0
		}, r.fontSize, r.letterSpacing, n.value)), { items: u } = Qn(() => e.hide ? [] : l.value, () => e.scale, () => e.orientation === "left" || e.orientation === "right" ? [e.y, e.y + e.height] : [e.x, e.x + e.width]);
		function d() {
			let { tickLine: n, stroke: r, tick: s, tickFormatter: l, unit: d } = e, f = u.value, p = a(), m = o(), h = x(e, !1), g = x(s, !1), _ = {
				...h,
				fill: "none",
				...x(n, !1)
			}, v = f.map(({ key: r, value: a }, o) => {
				let { line: u, tick: v } = i(a), y = {
					textAnchor: p,
					verticalAnchor: m,
					...h,
					stroke: "none",
					fill: "var(--v-charts-text, #666)",
					...g,
					...v,
					index: o,
					payload: a,
					visibleTicksCount: f.length,
					tickFormatter: l,
					...e.tickTextProps
				};
				return U(Kt, {
					class: "v-charts-cartesian-axis-tick",
					key: r,
					opacity: a.opacity < 1 ? a.opacity : void 0
				}, { default: () => [n && U("line", H(_, u, { class: ["v-charts-cartesian-axis-tick-line", j(n, "class")] }), null), s && (t.tick ? t.tick({
					...y,
					value: a.value
				}) : c(y, `${typeof l == "function" ? l(a.value, o) : a.value}${d || ""}`))] });
			});
			return v.length > 0 ? U("g", { class: "v-charts-cartesian-axis-ticks" }, [v]) : null;
		}
		let f = () => {
			let { label: t, x: n, y: r, width: i, height: a } = e;
			if (!t) return null;
			let o = {
				x: n,
				y: r,
				width: i,
				height: a
			};
			return typeof t == "string" || typeof t == "number" ? U(Zn, {
				value: t,
				viewBox: o
			}, null) : typeof t == "object" ? U(Zn, H(t, { viewBox: o }), null) : null;
		};
		return () => {
			let { axisLine: t, width: n, height: i, hide: a } = e;
			return a || n != null && n <= 0 || i != null && i <= 0 ? null : U(Kt, {
				class: ["v-charts-cartesian-axis"],
				ref: (e) => {
					let t = e instanceof Element ? e : e?.$el;
					if (t instanceof Element && !r.fontSize) {
						let e = t.getElementsByClassName("v-charts-cartesian-axis-tick-value")[0];
						if (e) {
							let t = window.getComputedStyle(e).fontSize, n = window.getComputedStyle(e).letterSpacing;
							(t !== r.fontSize || n !== r.letterSpacing) && (r.fontSize = window.getComputedStyle(e).fontSize, r.letterSpacing = window.getComputedStyle(e).letterSpacing);
						}
					}
				}
			}, { default: () => [
				t && s(),
				d(),
				f()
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
}, dr = /* @__PURE__ */ W({
	props: {
		xAxisId: {
			type: [String, Number],
			default: 0
		},
		ticks: Array
	},
	inheritAttrs: !1,
	setup(e, { attrs: t, slots: n }) {
		let r = I(), i = "xAxis", a = V(() => r.axis(i, e.xAxisId).scale.value), o = V(() => r.axis("xAxis", e.xAxisId).size.value), s = V(() => r.axis("xAxis", e.xAxisId).position.value), c = V(() => r.axis(i, e.xAxisId).ticks.value), l = V(() => r.axisViewBox.value);
		return () => {
			let { ticks: r, ...i } = e;
			return o.value == null || s.value == null ? null : U(lr, H(i, t, {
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
}), fr = /* @__PURE__ */ Y(/* @__PURE__ */ W({
	name: "XAxis",
	props: {
		...ur,
		xAxisId: {
			type: [String, Number],
			default: 0
		},
		height: {
			type: Number,
			default: Ie.height
		},
		orientation: {
			type: String,
			default: Ie.orientation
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
			default: Ie.type
		}
	},
	inheritAttrs: !1,
	slots: Object,
	setup(e, { attrs: t, slots: n }) {
		let r = V(() => ({
			...e,
			id: e.xAxisId
		}));
		I().axes.xAxis.register(r);
		let i = _e(dr);
		return () => U(i, H(e, t), n);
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
var mr = /* @__PURE__ */ W({
	props: { yAxisId: {
		type: [String, Number],
		default: 0
	} },
	inheritAttrs: !1,
	emits: ["measure-width"],
	setup(e, { attrs: t, slots: n, emit: r }) {
		let i = I(), a = We(), o = "yAxis", s = V(() => i.axis(o, e.yAxisId).scale.value), c = V(() => i.axis("yAxis", e.yAxisId).size.value), l = V(() => i.axis("yAxis", e.yAxisId).position.value), u = V(() => i.axis(o, e.yAxisId).ticks.value), d = V(() => i.axisViewBox.value), f = V(() => !i.dataRange.state.value.chartData?.length), p = B(null), m = () => t.width === "auto", h = () => {
			let e = p.value?.$el;
			return e instanceof Element ? pr({
				ticks: e.getElementsByClassName("v-charts-cartesian-axis-tick-value"),
				label: e.getElementsByClassName("v-charts-label")[0],
				labelGapWithTick: 5,
				tickSize: typeof t.tickSize == "number" ? t.tickSize : 6,
				tickMargin: typeof t.tickMargin == "number" ? t.tickMargin : 2
			}) : void 0;
		};
		qe(f, (e) => {
			e === !1 && m() && r("measure-width", 60);
		});
		let g = () => {
			if (!a.value || !m() || c.value == null) return;
			let e = t.label;
			if (typeof e == "function" || nt(e)) return;
			let n = h();
			n != null && Math.round(c.value.width) !== Math.round(n) && r("measure-width", n);
		};
		return qe([
			a,
			c,
			u,
			() => t.label
		], () => {
			rt(g);
		}, {
			flush: "post",
			immediate: !0
		}), () => {
			let { ...r } = e;
			return c.value == null || l.value == null ? null : U(lr, H(r, t, {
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
}), hr = /* @__PURE__ */ Y(/* @__PURE__ */ W({
	name: "YAxis",
	props: {
		...ur,
		yAxisId: {
			type: [String, Number],
			default: 0
		},
		width: {
			type: [Number, String],
			default: ce.width
		},
		orientation: {
			type: String,
			default: ce.orientation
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
			default: ce.type
		}
	},
	inheritAttrs: !1,
	slots: Object,
	setup(e, { attrs: t, slots: n }) {
		let r = et();
		function i(t) {
			let n = r.value?.id === He(e.yAxisId) ? r.value : void 0;
			if (n?.width === t) return;
			let i = n?.history ?? [];
			i.length === 3 && i[0] === i[2] && t === i[1] && Math.abs(t - i[0]) <= 1 || (r.value = {
				id: He(e.yAxisId),
				width: t,
				history: [...i, t].slice(-3)
			});
		}
		let a = V(() => ({
			...e,
			id: e.yAxisId,
			width: e.width === "auto" && r.value?.id === He(e.yAxisId) ? r.value.width : e.width
		}));
		I().axes.yAxis.register(a);
		let o = _e(mr);
		return () => U(o, H(e, t, { "onMeasure-width": i }), n);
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
}, vr = /* @__PURE__ */ W({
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
		return () => !e.fill || e.fill === "none" ? null : U("rect", {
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
}), yr = /* @__PURE__ */ W({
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
				return U("rect", {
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
			return U("g", { class: "v-charts-cartesian-gridstripes-horizontal" }, [u]);
		};
	}
}), br = /* @__PURE__ */ W({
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
				return U("rect", {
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
			return U("g", { class: "v-charts-cartesian-gridstripes-vertical" }, [u]);
		};
	}
});
// packages/ui-vue/node_modules/vccs/dist/es/cartesian/cartesian-grid/utils.mjs
function xr(e, t, n) {
	if (e) return e(n);
	let { x1: r, y1: i, x2: a, y2: o, key: s, ...c } = { ...n }, { x: l, y: u, width: d, height: f, offset: p, ...m } = x(c, !1);
	return U("line", H(m, {
		x1: r,
		y1: i,
		x2: a,
		y2: o,
		fill: "none",
		key: s
	}), null);
}
// packages/ui-vue/node_modules/vccs/dist/es/cartesian/cartesian-grid/HorizontalGridLines.mjs
var Sr = /* @__PURE__ */ W({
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
			return U("g", { class: "v-charts-cartesian-grid-horizontal" }, [u]);
		};
	}
}), Cr = /* @__PURE__ */ W({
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
			return U("g", { class: "v-charts-cartesian-grid-vertical" }, [u]);
		};
	}
}), wr = ({ yAxis: e, width: t, height: n, offset: r }, i) => gr(cr({
	..._r,
	...e,
	ticks: Oe(e, !0),
	viewBox: {
		x: 0,
		y: 0,
		width: t,
		height: n
	}
}), r.top, r.top + r.height, i), Tr = ({ xAxis: e, width: t, height: n, offset: r }, i) => gr(cr({
	...lr.defaultProps,
	...e,
	ticks: Oe(e, !0),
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
}, Dr = /* @__PURE__ */ W({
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
		let n = I(), r = e.item, i = e.svgAttrs, a = z().width, o = z().height, s = z().offset, c = We(), l = V(() => n.axis("xAxis", r.xAxisId).grid.value), u = V(() => n.axis("yAxis", r.yAxisId).grid.value), d = (e, t, n, r) => {
			if (!e.value) return [];
			let i = cr({
				..._r,
				...e.value,
				ticks: Oe(e.value, !0),
				viewBox: {
					x: 0,
					y: 0,
					width: a.value,
					height: o.value
				}
			}, void 0, void 0, c.value).map((e) => ({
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
		}, f = (e, t, n) => (!e || !e.length) && !t && !(n && n.length), p = Qn(() => f(r.horizontalPoints, r.horizontalCoordinatesGenerator, r.horizontalValues) ? d(u, s.value.top, s.value.top + s.value.height, r.syncWithTicks) : [], () => u.value?.scale, () => [s.value.top, s.value.top + s.value.height]), m = Qn(() => f(r.verticalPoints, r.verticalCoordinatesGenerator, r.verticalValues) ? d(l, s.value.left, s.value.left + s.value.width, r.syncWithTicks) : [], () => l.value?.scale, () => [s.value.left, s.value.left + s.value.width]), h = V(() => ({
			horizontal: p.items.value.map((e) => e.value),
			vertical: m.items.value.map((e) => e.value)
		}));
		return () => {
			let e = {
				...r,
				...i,
				x: C(r.x) ? r.x : s.value.left,
				y: C(r.y) ? r.y : s.value.top,
				width: C(r.width) ? r.width : s.value.width,
				height: C(r.height) ? r.height : s.value.height
			}, { x: n, y: c, width: d, height: f, syncWithTicks: p, horizontalValues: m, verticalValues: g } = e, _ = e.verticalCoordinatesGenerator || Tr, v = e.horizontalCoordinatesGenerator || wr, { horizontalPoints: y, verticalPoints: b } = e, x, S;
			if (h.value.horizontal.length && (y = h.value.horizontal.map((e) => e.coordinate), x = h.value.horizontal.map((e) => e.opacity)), h.value.vertical.length && (b = h.value.vertical.map((e) => e.coordinate), S = h.value.vertical.map((e) => e.opacity)), (!y || !y.length) && typeof v == "function") {
				let e = m && m.length, t = v({
					yAxis: u.value ? {
						...u.value,
						ticks: e ? m : u.value?.ticks
					} : void 0,
					width: a.value,
					height: o.value,
					offset: s.value
				}, e ? !0 : p);
				Re(Array.isArray(t), `horizontalCoordinatesGenerator should return Array but instead it returned [${typeof t}]`), Array.isArray(t) && (y = t);
			}
			if ((!b || !b.length) && typeof _ == "function") {
				let e = g && g.length, t = _({
					xAxis: l.value ? {
						...l.value,
						ticks: e ? g : l.value?.ticks
					} : void 0,
					width: a.value,
					height: o.value,
					offset: s.value
				}, e ? !0 : p);
				Re(Array.isArray(t), `verticalCoordinatesGenerator should return Array but instead it returned [${typeof t}]`), Array.isArray(t) && (b = t);
			}
			return !C(d) || d <= 0 || !C(f) || f <= 0 || !C(n) || n !== +n || !C(c) || c !== +c ? null : U("g", {
				"data-slot": "grid",
				class: "v-charts-cartesian-grid"
			}, [
				U(vr, {
					fill: e.fill,
					fillOpacity: e.fillOpacity,
					x: e.x,
					y: e.y,
					width: e.width,
					height: e.height,
					ry: e.ry
				}, null),
				U(yr, H(e, { horizontalPoints: y }), null),
				U(br, H(e, { verticalPoints: b }), null),
				U(Sr, H(e, {
					offset: s.value,
					horizontalPoints: y,
					pointOpacity: x,
					xAxis: l.value,
					yAxis: u.value
				}), t.horizontal ? { horizontal: t.horizontal } : void 0),
				U(Cr, H(e, {
					offset: s.value,
					verticalPoints: b,
					pointOpacity: S,
					xAxis: l.value,
					yAxis: u.value
				}), t.vertical ? { vertical: t.vertical } : void 0)
			]);
		};
	}
}), Or = /* @__PURE__ */ Y(/* @__PURE__ */ W({
	slots: Object,
	name: "CartesianGrid",
	inheritAttrs: !1,
	props: Er,
	setup(e, { attrs: t, slots: n }) {
		let r = _e(Dr);
		return () => tt(r, {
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
	let t = B(e);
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
	let t = G(Ar, e);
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
	let t = jr(null), { size: n, setSize: r } = kr(), i = B(!1), a = B(!1), o = V(() => typeof e.width == "number" && Number.isFinite(e.width) && e.width >= 0 ? e.width : void 0), s = V(() => typeof e.height == "number" && Number.isFinite(e.height) && e.height >= 0 ? e.height : void 0), c = V(() => o.value === void 0 || s.value === void 0), l = V(() => {
		let n = e.initialDimension ?? t?.value, r = o.value ?? n?.width ?? 640;
		return {
			width: r,
			height: s.value ?? n?.height ?? (e.aspect && e.aspect > 0 ? r / e.aspect : 360)
		};
	}), u = V(() => o.value ?? (i.value ? n.value.width : l.value.width)), f = V(() => s.value ?? (i.value ? n.value.height : l.value.height)), p = V(() => Ue({
		width: u.value,
		height: f.value
	}));
	d(() => !c.value || i.value ? `${u.value}x${f.value}` : null);
	let m = V(() => ({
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
	function h(e, t) {
		let n = {
			width: o.value ?? e,
			height: s.value ?? t
		};
		c.value && Ue(n) && (r(n.width, n.height), i.value || (i.value = !0, typeof requestAnimationFrame == "function" ? requestAnimationFrame(() => {
			a.value = !0;
		}) : a.value = !0));
	}
	return {
		effectiveWidth: u,
		effectiveHeight: f,
		hasValidSize: p,
		handleResize: h,
		isResponsive: c,
		measured: i,
		boxStyle: m
	};
}
// packages/ui-vue/node_modules/vccs/dist/es/chart/chartProps.mjs
var Pr = {
	accessibilityLayer: {
		type: Boolean,
		default: Q.accessibilityLayer
	},
	class: t,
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
var Vr = /* @__PURE__ */ W({
	name: "ClipPath",
	props: { clipPathId: {
		type: String,
		required: !0
	} },
	setup(e) {
		let t = z().offset;
		return () => {
			if (!t.value) return null;
			let { left: n, top: r, height: i, width: a } = t.value;
			return U("defs", null, [U("clipPath", { id: e.clipPathId }, [U("rect", {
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
	let { radius: r, angle: i } = a({
		x: e,
		y: t
	}, n), { innerRadius: o, outerRadius: s } = n;
	if (r < o || r > s || r === 0) return null;
	let { startAngle: c, endAngle: l } = A(n), u = i, d;
	if (c <= l) {
		for (; u > l;) u -= 360;
		for (; u < c;) u += 360;
		d = u >= c && u <= l;
	} else {
		for (; u > c;) u -= 360;
		for (; u < l;) u += 360;
		d = u >= l && u <= c;
	}
	return d ? {
		...n,
		radius: r,
		angle: ee(u, n)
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
function qr(e, t, n, r, i) {
	let a = -1, o = t?.length ?? 0;
	if (o <= 1) return 0;
	if (r === "angleAxis" && i != null && Math.abs(Math.abs(i[1] - i[0]) - 360) <= 1e-6) for (let t = 0; t < o; t++) {
		let r = t > 0 ? n[t - 1].coordinate : n[o - 1].coordinate, s = n[t].coordinate, c = t >= o - 1 ? n[0].coordinate : n[t + 1].coordinate, l;
		if (S(s - r) !== S(c - s)) {
			let o = [];
			if (S(c - s) === S(i[1] - i[0])) {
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
				...R(t, n, a, e),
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
			...R(n, a, t, o),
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
	let e = pe();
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
	let e = I(), t = e.tooltip;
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
	let e = pe(), t = e.source, n = V(() => {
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
	class: t,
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
}, ei = /* @__PURE__ */ W({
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
		let i = it(), a = pe(), o = Qr(), s = e.interactions, c = B(null);
		w({ portal: c });
		let l = (e) => {
			c.value = e instanceof HTMLDivElement ? e : null;
		};
		b(c), qe(() => e.isResponsive ? c.value : null, (e, t, r) => {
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
		}, d = (e) => {
			let t = Xr(e);
			t && s.move(t, e.target), o((e, t) => n("mouseenter", e, t), e);
		}, f = (e) => {
			a.clear("hover"), o((e, t) => n("mouseleave", e, t), e);
		}, p = (e) => {
			let t = Xr(e);
			t && s.move(t, e.target), o((e, t) => n("mousemove", e, t), e);
		}, m = B(!1), h = !1, _ = (t) => {
			t.target === c.value && e.accessibilityLayer && (m.value = !h && c.value.matches(":focus-visible"), m.value && s.focus());
		}, v = () => {
			m.value = !1, h = !1;
		}, y = () => {
			h = !0, m.value = !1;
		}, x = (t) => {
			t.target === c.value && e.accessibilityLayer && (h = !1, m.value = !0, [
				"ArrowRight",
				"ArrowDown",
				"ArrowLeft",
				"ArrowUp",
				"Home",
				"End",
				"Escape",
				"Enter"
			].includes(t.key) && t.preventDefault(), s.keyDown(t));
		}, S = (e) => {
			o((e, t) => n("contextmenu", e, t), e);
		}, C = (e) => {
			o((e, t) => n("dblclick", e, t), e);
		}, T = (e) => {
			y(), o((e, t) => n("mousedown", e, t), e);
		}, E = (e) => {
			o((e, t) => n("mouseup", e, t), e);
		}, D = (e) => {
			o((e, t) => n("touchstart", e, t), e);
		}, O = (e) => {
			s.touchMove(e), o((e, t) => n("touchmove", e, t), e);
		}, k = (e) => {
			o((e, t) => n("touchend", e, t), e);
		};
		return () => U("div", H(r, {
			"data-slot": "chart",
			class: ["v-charts-wrapper", e.class],
			style: [
				e.boxStyle,
				e.style,
				!e.interactive && { pointerEvents: "none" },
				m.value && {
					outline: "2px solid var(--v-charts-focus, Highlight)",
					outlineOffset: "2px"
				}
			],
			role: e.accessibilityLayer ? e.role ?? "application" : void 0,
			tabindex: e.accessibilityLayer ? e.tabIndex ?? 0 : void 0,
			"aria-label": e.accessibilityLayer ? e.title : void 0,
			"aria-describedby": e.accessibilityLayer ? e.descriptionId ?? (e.desc ? i : void 0) : void 0,
			"data-focus-visible": m.value ? "" : void 0,
			onBlur: v,
			onPointerdown: y,
			onClick: u,
			onContextmenu: S,
			onDblclick: C,
			onFocus: _,
			onKeydown: x,
			onMousedown: T,
			onMouseenter: d,
			onMouseleave: f,
			onMousemove: p,
			onMouseup: E,
			onTouchend: k,
			onTouchmove: O,
			onTouchstart: D,
			ref: l
		}), [
			e.desc && U("span", {
				id: i,
				hidden: !0
			}, [e.desc]),
			t.default?.(),
			e.accessibilityLayer && U("div", {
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
	return typeof e == "function" || Object.prototype.toString.call(e) === "[object Object]" && !nt(e);
}
var ni = /* @__PURE__ */ W({
	name: "ChartsWrapper",
	props: $r,
	inheritAttrs: !1,
	emits: {
		...zr,
		resize: (e, t) => !0
	},
	setup(e, { attrs: t, slots: n, emit: r }) {
		let i = Zr();
		return T(I()), () => U(ei, H(t, e, Br(r), {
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
		fn(t);
		let { effectiveWidth: l, effectiveHeight: u, hasValidSize: d, handleResize: f, isResponsive: p, measured: m, boxStyle: g } = Nr(t), v = Ee({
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
		Me(v), _();
		let y = h(t), b = ke("v-charts-desc");
		return () => {
			let { compact: e, title: n, desc: r } = t, a = { ...i };
			if (e) return d.value ? U(Ze, null, [U(N, H({ layers: !0 }, i, {
				class: t.class,
				style: t.style
			}, { role: t.accessibilityLayer ? void 0 : t.role ?? "img" }, {
				width: l.value,
				height: u.value,
				title: n,
				desc: r
			}), { default: () => [U(Vr, { clipPathId: y }, null), s.default?.()] })]) : null;
			if (!p.value && !d.value) return null;
			t.accessibilityLayer && (delete a.tabindex, delete a.role);
			let h = {}, _ = {};
			for (let [e, t] of Object.entries(a)) e.startsWith("on") && typeof t == "function" ? h[e] = t : _[e] = t;
			return U(Ze, null, [U(ni, H({
				accessibilityLayer: t.accessibilityLayer,
				tabIndex: t.tabIndex,
				role: t.role,
				title: n ?? o,
				descriptionId: r ? b : void 0,
				isResponsive: p.value,
				boxStyle: g.value,
				interactive: !p.value || m.value,
				onResize: f,
				style: t.style,
				class: t.class,
				width: l.value,
				height: u.value
			}, h, Br(c)), { default: () => [d.value && U(N, H({ layers: !0 }, {
				..._,
				role: t.accessibilityLayer ? void 0 : t.role ?? "img",
				"aria-label": t.accessibilityLayer ? void 0 : n ?? o,
				"aria-describedby": r ? b : void 0
			}, {
				descriptionId: b,
				width: l.value,
				height: u.value,
				title: n,
				desc: r,
				style: ri
			}), { default: () => [U(Vr, { clipPathId: y }, null), s.default?.()] }), s.tooltip?.()] })]);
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
export { yn as A, wn as C, Sn as D, Dn as E, qt as F, Kt as I, Y as L, gn as M, un as N, bn as O, on as P, En as S, On as T, zn as _, fr as a, kn as b, Yn as c, Kn as d, Wn as f, Bn as g, Hn as h, hr as i, xn as j, vn as k, qn as l, Vn as m, Lr as n, Zn as o, Ln as p, Or as r, Xn as s, ai as t, Jn as u, Fn as v, Cn as w, Tn as x, An as y };
