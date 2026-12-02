import { $a as e, $o as t, Aa as n, Ao as r, Ba as i, Bo as a, Da as o, Do as s, Eo as c, Fa as l, Fo as u, Go as d, Ha as f, Ho as p, Ia as m, Io as h, Ja as g, Jo as _, Ka as v, Ko as y, La as b, Lo as x, Mo as S, Na as C, No as w, Oo as T, Pa as ee, Po as te, Qa as E, Qo as D, Ra as O, Ro as ne, So as re, Ta as k, Ua as ie, Uo as A, Vo as ae, Wa as j, Wo as M, Xa as N, Xo as P, Yo as oe, Za as se, Zo as ce, _o as le, ao as ue, as as de, bo as fe, co as pe, do as me, ds as he, eo as ge, es as _e, fo as ve, go as ye, ho as be, io as xe, is as Se, ja as F, jo as Ce, ko as we, lo as Te, ls as I, mo as Ee, ms as De, no as Oe, ns as ke, oo as Ae, os as je, po as Me, ps as Ne, qa as Pe, qo as Fe, ro as L, rs as R, so as Ie, ss as z, to as Le, ts as Re, uo as ze, us as Be, vo as Ve, xo as He, za as Ue, zo as We } from "./isolated-Bg_zYGkT.js";
import { $ as B, Ct as Ge, Dt as Ke, K as V, Kt as qe, Mt as Je, Ot as Ye, Sn as Xe, St as Ze, Ut as Qe, V as $e, X as et, Xt as tt, Zt as nt, _t as rt, bt as it, dt as at, en as ot, it as st, nt as ct, ot as H, qt as U, st as lt, tt as W, ut as G, xt as ut } from "./PopperRoot-C2lkHtXO.js";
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
	if (Re(e) && e.length !== 0) return mt(pt(e));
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
		this.num = e, this.unit = t, this.num = e, this.unit = t, je(e) && (this.unit = ""), t !== "" && !Ot.test(t) && (this.num = NaN, this.unit = ""), jt.includes(t) && (this.num = Mt(e, t), this.unit = "px");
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
		return je(this.num);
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
		let t = e, n = Ke(), r = V(() => Se(n)), i = Ee(), a = /[ \f\n\r\t\v\u2028\u2029]+/;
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
		return (e, n) => (it(), et("text", G(r.value, {
			x: u.value,
			y: d.value,
			transform: p.value || void 0,
			"text-anchor": t.textAnchor,
			fill: t.fill && t.fill.includes("url") ? "var(--v-charts-text, #808080)" : t.fill,
			class: "v-charts-text",
			style: t.style
		}), [Ge(e.$slots, "default", {}, () => [(it(!0), et($e, null, Ze(l.value, (e, n) => (it(), et("tspan", {
			key: n,
			x: u.value,
			dy: n === 0 ? f.value : t.lineHeight
		}, Xe(e.words.join(t.breakAll ? "" : " ")), 9, Vt))), 128))])], 16, Bt));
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
		...de,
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
		return () => B("g", G(Se(t), { class: "v-charts-layer" }), [n.default?.()]);
	}
});
// packages/ui-vue/node_modules/vccs/dist/es/utils/chart.mjs
function qt(e, t, n) {
	return xe(typeof t == "function" ? e : nt(e), t, n);
}
// packages/ui-vue/node_modules/vccs/dist/es/components/label/utils.mjs
function Jt(e) {
	let { cx: t, cy: n, angle: r, startAngle: i, endAngle: a, r: o, radius: s, innerRadius: c, outerRadius: l, x: u, y: d, top: f, left: p, width: m, height: h, clockWise: g, labelViewBox: _ } = e;
	if (_) return _;
	if (I(m) && I(h)) {
		if (I(u) && I(d)) return {
			x: u,
			y: d,
			width: m,
			height: h
		};
		if (I(f) && I(p)) return {
			x: f,
			y: p,
			width: m,
			height: h
		};
	}
	if (I(u) && I(d)) return {
		x: u,
		y: d,
		width: 0,
		height: 0
	};
	if (I(t) && I(n)) return {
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
	if ("cx" in e && I(e.cx)) return {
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
	return L(t - e) * Math.min(Math.abs(t - e), 360);
}
function Qt(t, n, r, i, a, o) {
	let { offset: s = 5, class: c, id: l } = t, { cx: u, cy: d, innerRadius: f, outerRadius: p, startAngle: m, endAngle: h, clockWise: g } = a, _ = (f + p) / 2, v = Zt(m, h), y = v >= 0 ? 1 : -1, b, x;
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
	let S = e(u, d, _, b), C = e(u, d, _, b + (x ? 1 : -1) * 359), w = `M${S.x},${S.y} A${_},${_},0,1,${+!x},${C.x},${C.y}`, T = l ?? o;
	return B("text", G({ "data-slot": "label" }, i, {
		"dominant-baseline": "central",
		class: ["v-charts-radial-bar-label", c]
	}), [B("defs", null, [B("path", {
		id: T,
		d: w
	}, null)]), B("textPath", { "xlink:href": `#${T}` }, [r])]);
}
function $t(t, n) {
	let { offset: r = 5, position: i } = t, { cx: a, cy: o, innerRadius: s, outerRadius: c, startAngle: l, endAngle: u } = n, d = (l + u) / 2;
	if (i === "outside") {
		let { x: t, y: n } = e(a, o, c + r, d);
		return {
			x: t,
			y: n,
			textAnchor: t >= a ? "start" : "end",
			verticalAnchor: "middle"
		};
	}
	if (i === "center") return {
		x: a,
		y: o,
		textAnchor: "middle",
		verticalAnchor: "middle"
	};
	if (i === "centerTop") return {
		x: a,
		y: o,
		textAnchor: "middle",
		verticalAnchor: "start"
	};
	if (i === "centerBottom") return {
		x: a,
		y: o,
		textAnchor: "middle",
		verticalAnchor: "end"
	};
	let f = (s + c) / 2, { x: p, y: m } = e(a, o, f, d);
	return {
		x: p,
		y: m,
		textAnchor: "middle",
		verticalAnchor: "middle"
	};
}
function en(e, t) {
	let { offset: n = 5, position: r } = e, i = e.parentViewBox && Yt(e.parentViewBox), a = i && !Xt(i) ? i : void 0, { x: o, y: s, width: c, height: l } = t, u = l >= 0 ? 1 : -1, d = u * n, f = u > 0 ? "end" : "start", p = u > 0 ? "start" : "end", m = c >= 0 ? 1 : -1, h = m * n, g = m > 0 ? "end" : "start", _ = m > 0 ? "start" : "end";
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
	return y?.x != null && y.y != null && (I(y.x) || Be(y.x)) && (I(y.y) || Be(y.y)) ? {
		x: o + Oe(y.x, c),
		y: s + Oe(y.y, l),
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
// packages/ui-vue/node_modules/vccs/dist/es/context/polarLabelViewBoxContext.mjs
var tn = Symbol("polar-label-view-box");
function nn() {
	return H(tn, V(() => void 0));
}
// packages/ui-vue/node_modules/vccs/dist/es/components/label/LabelView.mjs
var rn = /* @__PURE__ */ W({
	name: "LabelView",
	props: Gt,
	slots: Object,
	setup(e, { slots: t, attrs: n }) {
		let r = re("v-charts-radial-line"), i = N().viewBox, a = nn();
		return () => {
			let { viewBox: o, value: s, position: c, textBreakAll: l, formatter: u } = e, d = o || a.value || i.value;
			if (!d || z(s) && !t.content) return null;
			let f = Yt(d);
			if (t.content) return t.content({
				...e,
				viewBox: f
			});
			let p = s;
			if (typeof u == "function" && (p = u(p)), Xt(f) && (c === "insideStart" || c === "insideEnd" || c === "end")) return Qt(e, c, p, n, f, r);
			let m = Xt(f) ? $t(e, f) : en(e, f), h = n.textAnchor != null && (n.textAnchor === "start" || n.textAnchor === "middle" || n.textAnchor === "end") ? n.textAnchor : m.textAnchor;
			return B(Ht, G({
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
	return ut(an, e), e;
}
function sn(e) {
	let t = H(an, e);
	if (t === void 0) throw Error("vccs: useCartesianLabelListData requires its provider.");
	return t;
}
// packages/ui-vue/node_modules/vccs/dist/es/components/label/LabelListView.mjs
function cn(e) {
	return typeof e == "function" || Object.prototype.toString.call(e) === "[object Object]" && !lt(e);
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
		let n = ue(), r = le("label"), i = sn(null);
		return () => {
			let a, o = e.item, s = e.svgAttrs, { dataKey: c, valueAccessor: l, clockWise: u, id: d, formatter: f, ...p } = o, m = o.data ?? i?.value;
			if (!m || !m.length) return null;
			let h = B(Kt, { class: "v-charts-label-list" }, cn(a = m.map((e, n) => {
				let r = z(c) ? l(e, n) : qt(e && e.payload, c), i = typeof r == "number" || typeof r == "string" ? r : void 0, a = z(d) ? void 0 : `${d}-${n}`, o = Jt(z(u) ? e : {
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
				return B(rn, G(p, s, g == null ? {} : { fill: g }, m, {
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
}), un = /* @__PURE__ */ Y(/* @__PURE__ */ W({
	name: "LabelList",
	props: Ut,
	slots: Object,
	setup(e, { attrs: t, slots: n }) {
		let r = Ae(ln);
		return () => st(r, {
			item: e,
			svgAttrs: t
		}, n);
	}
})), dn = Symbol("vccs-chart-animation");
function fn(e) {
	ut(dn, e);
}
function pn() {
	return H(dn, {});
}
// packages/ui-vue/node_modules/vccs/dist/es/hooks/useSeriesProps.mjs
var mn = /* @__PURE__ */ new WeakMap();
function hn(e) {
	return mn.get(e);
}
function gn(e, t = []) {
	let n = b(), r = n.legend, i = Symbol("series-color"), a = V(() => ft((n.items.cartesian.entries.value.length ? n.items.cartesian.entries.value : n.items.polar.entries.value.filter((e) => e.type === "radar")).findIndex((e) => e.seriesId === i))), o = pn(), s = V(() => e.hide || e.dataKey !== void 0 && r.state.value.hidden.has(String(e.dataKey))), c = new Proxy(e, { get(n, r, i) {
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
		provide: (e) => ut(r, e),
		use: () => {
			let e = H(r);
			if (!e) throw Error("Item events require a graphical item owner");
			return e;
		}
	};
}
var _n = { "update:activeIndex": (e) => !0 }, vn = X(_n), yn = X({}), bn = X({}), xn = X({});
X(_n), X({}), X({}), X({});
// packages/ui-vue/node_modules/vccs/dist/es/core/coordinates.mjs
function Sn(e, t) {
	if (!t || t.length !== 2 || !I(t[0]) || !I(t[1])) return e;
	let n = Math.min(t[0], t[1]), r = Math.max(t[0], t[1]), i = [e[0], e[1]];
	return (!I(e[0]) || e[0] < n) && (i[0] = n), (!I(e[1]) || e[1] > r) && (i[1] = r), i[0] > r && (i[0] = r), i[1] < n && (i[1] = n), i;
}
function Cn(e) {
	return e == null ? void 0 : String(e);
}
function wn({ axis: e, ticks: t, bandSize: n, entry: r, index: i, dataKey: a }) {
	if (e.type === "category") {
		if (!e.allowDuplicatedCategory && e.dataKey && !z(r[e.dataKey])) {
			let i = Le(t, "value", r[e.dataKey]);
			if (i) return i.coordinate + n / 2;
		}
		return t[i] ? t[i].coordinate + n / 2 : null;
	}
	let o = xe(r, z(a) ? e.dataKey : a), s = Ne(o instanceof Date ? Number(o) : o);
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
	let o = xe(i, e.dataKey, e.scale.domain()[a]), s = Ne(o instanceof Date ? Number(o) : o);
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
	let n = b(), r = V(() => n.axis("xAxis", ot(e)).settings.value.allowDataOverflow), i = V(() => n.axis("yAxis", ot(t)).settings.value.allowDataOverflow);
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
function Mn(e, n, i, o) {
	if (Object.is(e, n)) return !0;
	let l = t(e), f = t(n);
	if (l === "[object Arguments]" && (l = M), f === "[object Arguments]" && (f = M), l !== f) return !1;
	switch (l) {
		case Fe: return e.toString() === n.toString();
		case A: {
			let t = e.valueOf(), r = n.valueOf();
			return ke(t, r);
		}
		case S:
		case te:
		case _: return Object.is(e.valueOf(), n.valueOf());
		case d: return e.source === n.source && e.flags === n.flags;
		case ne: return e === n;
	}
	i ??= /* @__PURE__ */ new Map();
	let m = i.get(e), g = i.get(n);
	if (m != null && g != null) return m === n;
	i.set(e, n), i.set(n, e);
	try {
		switch (l) {
			case p:
				if (e.size !== n.size) return !1;
				for (let [t, r] of e.entries()) if (!n.has(t) || !Z(r, n.get(t), t, e, n, i, o)) return !1;
				return !0;
			case y: {
				if (e.size !== n.size) return !1;
				let t = Array.from(e.values()), r = Array.from(n.values());
				for (let a = 0; a < t.length; a++) {
					let s = t[a], c = r.findIndex((t) => Z(s, t, void 0, e, n, i, o));
					if (c === -1) return !1;
					r.splice(c, 1);
				}
				return !0;
			}
			case we:
			case ce:
			case D:
			case oe:
			case P:
			case Ce:
			case ae:
			case We:
			case a:
			case r:
			case h:
			case x:
				if (s(e) !== s(n) || e.length !== n.length) return !1;
				for (let t = 0; t < e.length; t++) if (!Z(e[t], n[t], t, e, n, i, o)) return !1;
				return !0;
			case T: return e.byteLength === n.byteLength && Mn(new Uint8Array(e), new Uint8Array(n), i, o);
			case w: return e.byteLength !== n.byteLength || e.byteOffset !== n.byteOffset ? !1 : Mn(new Uint8Array(e), new Uint8Array(n), i, o);
			case u: return e.name === n.name && e.message === n.message;
			case M: {
				if (!(Mn(e.constructor, n.constructor, i, o) || _t(e) && _t(n))) return !1;
				let t = [...Object.keys(e), ...c(e)], r = [...Object.keys(n), ...c(n)];
				if (t.length !== r.length) return !1;
				for (let r = 0; r < t.length; r++) {
					let a = t[r], s = e[a];
					if (!Object.hasOwn(n, a) || !Z(s, n[a], a, e, n, i, o)) return !1;
				}
				return !0;
			}
			default: return !1;
		}
	} finally {
		i.delete(e), i.delete(n);
	}
}
// packages/ui-vue/node_modules/es-toolkit/dist/predicate/isEqual.mjs
function Nn(e, t) {
	return jn(e, t, gt);
}
// packages/ui-vue/node_modules/vccs/dist/es/animation/useKeyedTransition.mjs
var Pn = (e) => e < 0 ? 0 : e > 1 ? 1 : e;
function Fn(e, t) {
	let r = tt([]), i = tt(!1), a = n(), o = ct(), s = o == null, c = Me(), l = Ie(), u = !1, d = Ve(), f = be(), p = ye(), m, h = !1, g = !1, _, v = /* @__PURE__ */ new Map(), y;
	t.followsSeries || fe().register(t.isActive);
	let b;
	function x() {
		b?.stop(), b = void 0;
	}
	function S(e) {
		r.value = e.filter((e) => e.phase !== "exit").map(({ key: e, to: t }) => ({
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
	function T(e) {
		y = e, x(), g = !1, r.value = w(e).map(({ key: e, value: t }) => ({
			key: e,
			value: t,
			phase: "update"
		})), i.value = !1;
	}
	function te(e, n) {
		let i = r.value, a = new Map(i.map((e) => [e.key, e.value])), o = w(e), s = new Set(o.map((e) => e.key)), c = (e, t) => {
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
		}, f = o.map(({ key: e, value: r }, i) => {
			let o = a.get(e);
			return o === void 0 ? {
				key: e,
				from: n?.from?.(r) ?? t.enterFrom(r, d(i)),
				to: r,
				phase: "enter"
			} : {
				key: e,
				from: o,
				to: r,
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
	function E() {
		return {
			next: e(),
			active: t.isActive(),
			reduced: a.value,
			size: d(),
			dragging: f.value,
			seen: p.value
		};
	}
	function D(e) {
		if (!e) return;
		let { next: n, active: a, reduced: o, size: d, dragging: f, seen: p } = e, E = n ?? [];
		if (!s && !l && a) {
			r.value = te(E, t.reveal?.()).map(({ key: e, from: t }) => ({
				key: e,
				value: t,
				phase: "enter",
				progress: 0
			}));
			return;
		}
		let D = c && !u;
		if (D && (t.entranceAfterHydration ?? !t.followsSeries) && a && E.length) {
			r.value = [];
			let e = te(E, t.reveal?.()).map(({ key: e, from: t }) => ({
				key: e,
				value: t,
				phase: "enter",
				progress: 0
			}));
			if (l) {
				r.value = e, c = !1;
				return;
			}
			if (o === "reduce") {
				r.value = e, c = !1, at(() => T(E)), u = !0;
				return;
			}
			if (d === null || !p) {
				r.value = e;
				return;
			}
			r.value = [], D = !1;
		}
		if ((d === null || !p) && !D && !u && !l && a && o !== "reduce") {
			r.value = [];
			return;
		}
		let O = d != null && d !== m && (m !== void 0 || u && !g);
		m = d ?? m, c = !1, O && (h = !0, typeof requestAnimationFrame == "function" ? requestAnimationFrame(() => {
			h = !1;
		}) : h = !1);
		let ne = h && !O, re = !1;
		if ((O || ne) && g && t.keepEntrance && a && o !== "reduce" && !f) {
			let e = new Map(r.value.map((e) => [e.key, e.value]));
			r.value = w(E).map(({ key: n, value: r }) => {
				let i = e.get(n);
				return {
					key: n,
					phase: "update",
					value: i === void 0 ? r : t.keepEntrance(i, r)
				};
			}), re = !0;
		}
		if (D || !a || o === "reduce" || (O || ne) && !re || f) {
			u = !0, T(E);
			return;
		}
		let k = !u;
		if (!k && Nn(E, y)) return;
		y = E;
		let ie = k ? t.reveal?.() : void 0, A = te(E, ie);
		if (!k && A.every((e) => e.phase === "update" && Nn(e.from, e.to))) {
			x(), g = !1, i.value = !1, S(A);
			return;
		}
		let ae = k ? ie?.order && !t.entrance : g && v.size > 0;
		k && (v = new Map(ae ? A.map((e) => [e.key, Pn(ie.order(e.to)) * F.spread * F.duration]) : []));
		let j = g ? _?.elapsed ?? 0 : 0, M = k ? t.entrance?.() ?? (ae ? F : C.enter) : void 0;
		if (k) _ = {
			elapsed: 0,
			timing: M
		};
		else if (g && _) {
			let e = In(_.timing, j);
			e.duration >= C.update.duration && (M = e);
		}
		let N = (e) => M ?? C[t.connected ? "update" : e];
		u = !0, x(), g ||= k, i.value = !0, t.onStart?.();
		let P = (e) => {
			r.value = A.map((n) => {
				let { key: r, from: i, to: a, phase: o } = n, s = e(n);
				return {
					key: r,
					phase: o,
					progress: Pn(s),
					value: s === 1 ? a : t.interpolate(i, a, s)
				};
			});
		}, oe = () => {
			b = void 0, g = !1, S(A), i.value = !1, t.onEnd?.();
		}, se = t.transition?.();
		if (se) {
			P(() => 0), b = ee(0, 1, {
				...se,
				onUpdate: (e) => P(() => e),
				onComplete: oe
			});
			return;
		}
		let ce = Math.max(...A.map((e) => N(e.phase).duration), 0), le = F.duration * (1 - F.spread);
		P(() => 0), b = ee(0, ce, {
			duration: ce,
			ease: "linear",
			onUpdate: (e) => {
				g && _ && (_.elapsed = j + e), P((t) => {
					let n = M && ae ? v.get(t.key) : void 0;
					if (n !== void 0) {
						let t = F.ease(Pn((j - n) / le)), r = F.ease(Pn((j + e - n) / le));
						return t >= 1 ? 1 : (r - t) / (1 - t);
					}
					let { duration: r, ease: i } = N(t.phase);
					return i(Pn(e / r));
				});
			},
			onComplete: oe
		});
	}
	return Je(E, D, { immediate: !0 }), o && rt(() => {
		s = !0, t.isActive() && a.value !== "reduce" && (r.value = [], D(E()));
	}), Qe(x), {
		items: r,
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
	let r = O(() => e.data), i = V(() => [{
		inactive: e.hide,
		dataKey: e.dataKey,
		type: e.legendType,
		color: Wn(t, e),
		value: v(e.name, e.dataKey),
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
	return b().items.cartesian.register(a), b().legend.entries.register(i), n?.skipTooltip || Jn(e, t, r), {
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
			name: v(e.name, e.dataKey),
			hide: e.hide,
			type: e.tooltipType,
			color: Wn(t, e),
			unit: e.unit
		}
	}));
	return b().tooltip.entries.register(a), ie(a), a;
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
		let t = N().offset, { needClipX: n, needClipY: r, needClip: i } = kn(() => e.xAxisId, () => e.yAxisId);
		return () => {
			if (!i.value) return null;
			let a = n.value, o = r.value, { left: s, top: c, width: l, height: u } = t.value;
			return B("clipPath", { id: `clipPath-${e.clipPathId}` }, [B("rect", {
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
		let t = N().offset;
		return () => {
			if (On(e.dot)) return null;
			let n = typeof e.dot == "object" && e.dot !== null ? e.dot : {}, r = "r" in n ? Number(n.r) : 3, i = "strokeWidth" in n ? Number(n.strokeWidth) : 2, a = r * 2 + i, { left: o, top: s, width: c, height: l } = t.value;
			return B("clipPath", { id: `clipPath-dots-${e.clipPathId}` }, [B("rect", {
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
			return st(rn, {
				...o,
				...e
			}, n);
		};
	}
}));
// packages/ui-vue/node_modules/vccs/dist/es/animation/useTickMotion.mjs
function Qn(e, t, n) {
	let r = fe(), i = !1;
	rt(() => {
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
		let a = c, d, f = () => (d === void 0 && (d = n(t, a)), d), p = t.coordinate, m = c === 0 || he(e, p, f, u, s);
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
		he(e, r.tickCoord, u, s, c) && (c = r.tickCoord - e * (u() / 2 + i), a[t] = {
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
		}, he(e, t.tickCoord, () => a, c, l) && (l = t.tickCoord - e * (a / 2 + i), o[s - 1] = {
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
		he(e, r.tickCoord, s, c, l) && (c = r.tickCoord + e * (s() / 2 + i), o[t] = {
			...r,
			isShow: !0
		});
	}
	return o;
}
function cr(e, t, n, r = !vt()) {
	let { tick: i, ticks: a, viewBox: o, minTickGap: s, orientation: c, interval: l, tickFormatter: u, unit: d, angle: f } = e;
	if (!a || !a.length || !i) return [];
	if (I(l) || !r) return tr(a, I(l) ? l : 0) ?? [];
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
	}, _ = a.length >= 2 ? L(a[1].coordinate - a[0].coordinate) : 1, v = ir(o, _, m);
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
		let n = Ee(), r = qe({
			fontSize: "",
			letterSpacing: ""
		}), i = (t) => {
			let { x: n, y: r, width: i, height: a, orientation: o, tickSize: s, mirror: c, tickMargin: l } = e, u, d, f, p, m, h, g = c ? -1 : 1, _ = t.tickSize || s, v = I(t.tickCoord) ? t.tickCoord : t.coordinate;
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
				...R(e, !1),
				...R(s, !1),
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
			return B("line", G(c, { class: ["v-charts-cartesian-axis-line", _e(s, "class")] }), null);
		};
		function c(e, t) {
			let n = ["v-charts-cartesian-axis-tick-value", e.class];
			return B(Ht, G(e, {
				class: n,
				value: t
			}), null);
		}
		let l = V(() => cr({
			...e,
			angle: e.angle ?? 0
		}, r.fontSize, r.letterSpacing, n.value)), { items: u } = Qn(() => e.hide ? [] : l.value, () => e.scale, () => e.orientation === "left" || e.orientation === "right" ? [e.y, e.y + e.height] : [e.x, e.x + e.width]);
		function d() {
			let { tickLine: n, stroke: r, tick: s, tickFormatter: l, unit: d } = e, f = u.value, p = a(), m = o(), h = R(e, !1), g = R(s, !1), _ = {
				...h,
				fill: "none",
				...R(n, !1)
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
				return B(Kt, {
					class: "v-charts-cartesian-axis-tick",
					key: r,
					opacity: a.opacity < 1 ? a.opacity : void 0
				}, { default: () => [n && B("line", G(_, u, { class: ["v-charts-cartesian-axis-tick-line", _e(n, "class")] }), null), s && (t.tick ? t.tick({
					...y,
					value: a.value
				}) : c(y, `${typeof l == "function" ? l(a.value, o) : a.value}${d || ""}`))] });
			});
			return v.length > 0 ? B("g", { class: "v-charts-cartesian-axis-ticks" }, [v]) : null;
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
			return typeof t == "string" || typeof t == "number" ? B(Zn, {
				value: t,
				viewBox: o
			}, null) : typeof t == "object" ? B(Zn, G(t, { viewBox: o }), null) : null;
		};
		return () => {
			let { axisLine: t, width: n, height: i, hide: a } = e;
			return a || n != null && n <= 0 || i != null && i <= 0 ? null : B(Kt, {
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
		let r = b(), i = "xAxis", a = V(() => r.axis(i, e.xAxisId).scale.value), o = V(() => r.axis("xAxis", e.xAxisId).size.value), s = V(() => r.axis("xAxis", e.xAxisId).position.value), c = V(() => r.axis(i, e.xAxisId).ticks.value), l = V(() => r.axisViewBox.value);
		return () => {
			let { ticks: r, ...i } = e;
			return o.value == null || s.value == null ? null : B(lr, G(i, t, {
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
			default: Ue.height
		},
		orientation: {
			type: String,
			default: Ue.orientation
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
			default: Ue.type
		}
	},
	inheritAttrs: !1,
	slots: Object,
	setup(e, { attrs: t, slots: n }) {
		let r = V(() => ({
			...e,
			id: e.xAxisId
		}));
		b().axes.xAxis.register(r);
		let i = Ae(dr);
		return () => B(i, G(e, t), n);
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
		let i = b(), a = Ee(), o = "yAxis", s = V(() => i.axis(o, e.yAxisId).scale.value), c = V(() => i.axis("yAxis", e.yAxisId).size.value), l = V(() => i.axis("yAxis", e.yAxisId).position.value), u = V(() => i.axis(o, e.yAxisId).ticks.value), d = V(() => i.axisViewBox.value), f = V(() => !i.dataRange.state.value.chartData?.length), p = U(null), m = () => t.width === "auto", h = () => {
			let e = p.value?.$el;
			return e instanceof Element ? pr({
				ticks: e.getElementsByClassName("v-charts-cartesian-axis-tick-value"),
				label: e.getElementsByClassName("v-charts-label")[0],
				labelGapWithTick: 5,
				tickSize: typeof t.tickSize == "number" ? t.tickSize : 6,
				tickMargin: typeof t.tickMargin == "number" ? t.tickMargin : 2
			}) : void 0;
		};
		Je(f, (e) => {
			e === !1 && m() && r("measure-width", 60);
		});
		let g = () => {
			if (!a.value || !m() || c.value == null) return;
			let e = t.label;
			if (typeof e == "function" || lt(e)) return;
			let n = h();
			n != null && Math.round(c.value.width) !== Math.round(n) && r("measure-width", n);
		};
		return Je([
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
			return c.value == null || l.value == null ? null : B(lr, G(r, t, {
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
			default: i.width
		},
		orientation: {
			type: String,
			default: i.orientation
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
			default: i.type
		}
	},
	inheritAttrs: !1,
	slots: Object,
	setup(e, { attrs: t, slots: n }) {
		let r = tt();
		function i(t) {
			let n = r.value?.id === g(e.yAxisId) ? r.value : void 0;
			if (n?.width === t) return;
			let i = n?.history ?? [];
			i.length === 3 && i[0] === i[2] && t === i[1] && Math.abs(t - i[0]) <= 1 || (r.value = {
				id: g(e.yAxisId),
				width: t,
				history: [...i, t].slice(-3)
			});
		}
		let a = V(() => ({
			...e,
			id: e.yAxisId,
			width: e.width === "auto" && r.value?.id === g(e.yAxisId) ? r.value.width : e.width
		}));
		b().axes.yAxis.register(a);
		let o = Ae(mr);
		return () => B(o, G(e, t, { "onMeasure-width": i }), n);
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
		return () => !e.fill || e.fill === "none" ? null : B("rect", {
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
				return B("rect", {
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
			return B("g", { class: "v-charts-cartesian-gridstripes-horizontal" }, [u]);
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
				return B("rect", {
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
			return B("g", { class: "v-charts-cartesian-gridstripes-vertical" }, [u]);
		};
	}
});
// packages/ui-vue/node_modules/vccs/dist/es/cartesian/cartesian-grid/utils.mjs
function xr(e, t, n) {
	if (e) return e(n);
	let { x1: r, y1: i, x2: a, y2: o, key: s, ...c } = { ...n }, { x: l, y: u, width: d, height: f, offset: p, ...m } = R(c, !1);
	return B("line", G(m, {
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
			return B("g", { class: "v-charts-cartesian-grid-horizontal" }, [u]);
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
			return B("g", { class: "v-charts-cartesian-grid-vertical" }, [u]);
		};
	}
}), wr = ({ yAxis: e, width: t, height: n, offset: r }, i) => gr(cr({
	..._r,
	...e,
	ticks: f(e, !0),
	viewBox: {
		x: 0,
		y: 0,
		width: t,
		height: n
	}
}), r.top, r.top + r.height, i), Tr = ({ xAxis: e, width: t, height: n, offset: r }, i) => gr(cr({
	...lr.defaultProps,
	...e,
	ticks: f(e, !0),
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
		let n = b(), r = e.item, i = e.svgAttrs, a = N().width, o = N().height, s = N().offset, c = Ee(), l = V(() => n.axis("xAxis", r.xAxisId).grid.value), u = V(() => n.axis("yAxis", r.yAxisId).grid.value), d = (e, t, n, r) => {
			if (!e.value) return [];
			let i = cr({
				..._r,
				...e.value,
				ticks: f(e.value, !0),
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
		}, p = (e, t, n) => (!e || !e.length) && !t && !(n && n.length), m = Qn(() => p(r.horizontalPoints, r.horizontalCoordinatesGenerator, r.horizontalValues) ? d(u, s.value.top, s.value.top + s.value.height, r.syncWithTicks) : [], () => u.value?.scale, () => [s.value.top, s.value.top + s.value.height]), h = Qn(() => p(r.verticalPoints, r.verticalCoordinatesGenerator, r.verticalValues) ? d(l, s.value.left, s.value.left + s.value.width, r.syncWithTicks) : [], () => l.value?.scale, () => [s.value.left, s.value.left + s.value.width]), g = V(() => ({
			horizontal: m.items.value.map((e) => e.value),
			vertical: h.items.value.map((e) => e.value)
		}));
		return () => {
			let e = {
				...r,
				...i,
				x: I(r.x) ? r.x : s.value.left,
				y: I(r.y) ? r.y : s.value.top,
				width: I(r.width) ? r.width : s.value.width,
				height: I(r.height) ? r.height : s.value.height
			}, { x: n, y: c, width: d, height: f, syncWithTicks: p, horizontalValues: m, verticalValues: h } = e, _ = e.verticalCoordinatesGenerator || Tr, v = e.horizontalCoordinatesGenerator || wr, { horizontalPoints: y, verticalPoints: b } = e, x, S;
			if (g.value.horizontal.length && (y = g.value.horizontal.map((e) => e.coordinate), x = g.value.horizontal.map((e) => e.opacity)), g.value.vertical.length && (b = g.value.vertical.map((e) => e.coordinate), S = g.value.vertical.map((e) => e.opacity)), (!y || !y.length) && typeof v == "function") {
				let e = m && m.length, t = v({
					yAxis: u.value ? {
						...u.value,
						ticks: e ? m : u.value?.ticks
					} : void 0,
					width: a.value,
					height: o.value,
					offset: s.value
				}, e ? !0 : p);
				Pe(Array.isArray(t), `horizontalCoordinatesGenerator should return Array but instead it returned [${typeof t}]`), Array.isArray(t) && (y = t);
			}
			if ((!b || !b.length) && typeof _ == "function") {
				let e = h && h.length, t = _({
					xAxis: l.value ? {
						...l.value,
						ticks: e ? h : l.value?.ticks
					} : void 0,
					width: a.value,
					height: o.value,
					offset: s.value
				}, e ? !0 : p);
				Pe(Array.isArray(t), `verticalCoordinatesGenerator should return Array but instead it returned [${typeof t}]`), Array.isArray(t) && (b = t);
			}
			return !I(d) || d <= 0 || !I(f) || f <= 0 || !I(n) || n !== +n || !I(c) || c !== +c ? null : B("g", {
				"data-slot": "grid",
				class: "v-charts-cartesian-grid"
			}, [
				B(vr, {
					fill: e.fill,
					fillOpacity: e.fillOpacity,
					x: e.x,
					y: e.y,
					width: e.width,
					height: e.height,
					ry: e.ry
				}, null),
				B(yr, G(e, { horizontalPoints: y }), null),
				B(br, G(e, { verticalPoints: b }), null),
				B(Sr, G(e, {
					offset: s.value,
					horizontalPoints: y,
					pointOpacity: x,
					xAxis: l.value,
					yAxis: u.value
				}), t.horizontal ? { horizontal: t.horizontal } : void 0),
				B(Cr, G(e, {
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
		let r = Ae(Dr);
		return () => st(r, {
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
	let t = U(e);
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
	let t = H(Ar, e);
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
	let t = jr(null), { size: n, setSize: r } = kr(), i = U(!1), a = U(!1), o = V(() => typeof e.width == "number" && Number.isFinite(e.width) && e.width >= 0 ? e.width : void 0), s = V(() => typeof e.height == "number" && Number.isFinite(e.height) && e.height >= 0 ? e.height : void 0), c = V(() => o.value === void 0 || s.value === void 0), l = V(() => {
		let n = e.initialDimension ?? t?.value, r = o.value ?? n?.width ?? 640;
		return {
			width: r,
			height: s.value ?? n?.height ?? (e.aspect && e.aspect > 0 ? r / e.aspect : 360)
		};
	}), u = V(() => o.value ?? (i.value ? n.value.width : l.value.width)), d = V(() => s.value ?? (i.value ? n.value.height : l.value.height)), f = V(() => De({
		width: u.value,
		height: d.value
	}));
	ze(() => !c.value || i.value ? `${u.value}x${d.value}` : null);
	let p = V(() => ({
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
		c.value && De(n) && (r(n.width, n.height), i.value || (i.value = !0, typeof requestAnimationFrame == "function" ? requestAnimationFrame(() => {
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
	class: de,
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
		let t = N().offset;
		return () => {
			if (!t.value) return null;
			let { left: n, top: r, height: i, width: a } = t.value;
			return B("defs", null, [B("clipPath", { id: e.clipPathId }, [B("rect", {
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
	let { radius: r, angle: i } = E({
		x: e,
		y: t
	}, n), { innerRadius: a, outerRadius: o } = n;
	if (r < a || r > o || r === 0) return null;
	let { startAngle: s, endAngle: c } = se(n), l = i, u;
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
		angle: ge(l, n)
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
		if (L(s - r) !== L(c - s)) {
			let o = [];
			if (L(c - s) === L(i[1] - i[0])) {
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
function Jr(t, n, r, i) {
	let a = n.find((e) => e && e.index === r);
	if (a) {
		if (t === "horizontal") return i.y == null ? {
			x: 0,
			y: 0
		} : {
			x: a.coordinate,
			y: i.y
		};
		if (t === "vertical") return i.x == null ? {
			x: 0,
			y: 0
		} : {
			x: i.x,
			y: a.coordinate
		};
		if (t === "centric") {
			let t = a.coordinate, { cx: n, cy: r, radius: o } = i;
			return n == null || r == null || o == null ? {
				x: 0,
				y: 0
			} : {
				...i,
				...e(n, r, o, t),
				angle: t,
				radius: o
			};
		}
		let n = a.coordinate, { cx: r, cy: o, angle: s } = i;
		return r == null || o == null || s == null ? {
			x: 0,
			y: 0
		} : {
			...i,
			...e(r, o, n, s),
			angle: s,
			radius: n
		};
	}
	return {
		x: 0,
		y: 0
	};
}
// packages/ui-vue/node_modules/vccs/dist/es/events/useItemInteractions.mjs
function Yr() {
	let e = j();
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
	let e = b(), t = e.tooltip;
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
	let e = j(), t = e.source, n = V(() => {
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
	class: de,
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
		let i = Ye(), a = j(), o = Qr(), s = e.interactions, c = U(null);
		Te({ portal: c });
		let l = (e) => {
			c.value = e instanceof HTMLDivElement ? e : null;
		};
		pe(c), Je(() => e.isResponsive ? c.value : null, (e, t, r) => {
			e && r(He(e, (e) => {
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
		}, m = U(!1), h = !1, g = (t) => {
			t.target === c.value && e.accessibilityLayer && (m.value = !h && c.value.matches(":focus-visible"), m.value && s.focus());
		}, _ = () => {
			m.value = !1, h = !1;
		}, v = () => {
			h = !0, m.value = !1;
		}, y = (t) => {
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
		}, b = (e) => {
			o((e, t) => n("contextmenu", e, t), e);
		}, x = (e) => {
			o((e, t) => n("dblclick", e, t), e);
		}, S = (e) => {
			v(), o((e, t) => n("mousedown", e, t), e);
		}, C = (e) => {
			o((e, t) => n("mouseup", e, t), e);
		}, w = (e) => {
			o((e, t) => n("touchstart", e, t), e);
		}, T = (e) => {
			s.touchMove(e), o((e, t) => n("touchmove", e, t), e);
		}, ee = (e) => {
			o((e, t) => n("touchend", e, t), e);
		};
		return () => B("div", G(r, {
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
			onBlur: _,
			onPointerdown: v,
			onClick: u,
			onContextmenu: b,
			onDblclick: x,
			onFocus: g,
			onKeydown: y,
			onMousedown: S,
			onMouseenter: d,
			onMouseleave: f,
			onMousemove: p,
			onMouseup: C,
			onTouchend: ee,
			onTouchmove: T,
			onTouchstart: w,
			ref: l
		}), [
			e.desc && B("span", {
				id: i,
				hidden: !0
			}, [e.desc]),
			t.default?.(),
			e.accessibilityLayer && B("div", {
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
	return typeof e == "function" || Object.prototype.toString.call(e) === "[object Object]" && !lt(e);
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
		return o(b()), () => B(ei, G(t, e, Br(r), {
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
		let { effectiveWidth: u, effectiveHeight: d, hasValidSize: f, handleResize: p, isResponsive: h, measured: g, boxStyle: _ } = Nr(t), v = l({
			data: () => f.value ? t.data : void 0,
			layout: () => t.layout,
			size: () => ({
				width: u.value,
				height: d.value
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
		m(v), ve();
		let y = me(t), b = re("v-charts-desc");
		return () => {
			let { compact: e, title: n, desc: r } = t, a = { ...i };
			if (e) return f.value ? B($e, null, [B(k, G({ layers: !0 }, i, {
				class: t.class,
				style: t.style
			}, { role: t.accessibilityLayer ? void 0 : t.role ?? "img" }, {
				width: u.value,
				height: d.value,
				title: n,
				desc: r
			}), { default: () => [B(Vr, { clipPathId: y }, null), s.default?.()] })]) : null;
			if (!h.value && !f.value) return null;
			t.accessibilityLayer && (delete a.tabindex, delete a.role);
			let l = {}, m = {};
			for (let [e, t] of Object.entries(a)) e.startsWith("on") && typeof t == "function" ? l[e] = t : m[e] = t;
			return B($e, null, [B(ni, G({
				accessibilityLayer: t.accessibilityLayer,
				tabIndex: t.tabIndex,
				role: t.role,
				title: n ?? o,
				descriptionId: r ? b : void 0,
				isResponsive: h.value,
				boxStyle: _.value,
				interactive: !h.value || g.value,
				onResize: p,
				style: t.style,
				class: t.class,
				width: u.value,
				height: d.value
			}, l, Br(c)), { default: () => [f.value && B(k, G({ layers: !0 }, {
				...m,
				role: t.accessibilityLayer ? void 0 : t.role ?? "img",
				"aria-label": t.accessibilityLayer ? void 0 : n ?? o,
				"aria-describedby": r ? b : void 0
			}, {
				descriptionId: b,
				width: u.value,
				height: d.value,
				title: n,
				desc: r,
				style: ri
			}), { default: () => [B(Vr, { clipPathId: y }, null), s.default?.()] }), s.tooltip?.()] })]);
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
