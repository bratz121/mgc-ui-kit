import { J as e, K as t, Kt as n, Lt as r, Nt as i, St as a, V as o, Zt as s, at as c, dt as l, en as u, et as d, nn as f, nt as p, st as m, xt as h } from "./PopperRoot-B1MCp0uD.js";
import { Bc as g, Fs as _, Hc as v, Ic as y, Is as b, Ji as x, Jo as S, Kc as C, Lc as w, Ls as T, Os as E, Rc as D, Rs as ee, Ts as O, Xs as k, as as te, bs as A, cs as j, ct as M, dt as N, gs as P, ic as ne, ks as re, lt as ie, nc as ae, ss as oe, tc as se, ut as ce, ws as le, zs as ue } from "./isolated-B8xG9IF4.js";
import { C as F, D as de, F as I, I as L, L as R, M as z, N as B, P as fe, S as V, a as pe, b as me, c as he, d as ge, f as _e, i as ve, j as H, k as U, l as W, n as ye, p as be, r as xe, t as Se, u as Ce, v as G, x as we, y as Te } from "./chartRoot-D3rYftnB.js";
import { n as Ee, t as K } from "./delegateItemEvents-JbnNll3h.js";
// packages/ui-vue/node_modules/es-toolkit/dist/util/invariant.mjs
function De(e, t) {
	if (!e) throw typeof t == "string" ? Error(t) : t;
}
// packages/ui-vue/node_modules/vccs/dist/es/components/Cell.mjs
var q = /* @__PURE__ */ R(/* @__PURE__ */ p({
	name: "Cell",
	inheritAttrs: !1,
	setup() {
		return () => null;
	}
})), Oe = {
	class: D,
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
// packages/ui-vue/node_modules/vccs/dist/es/core/bar.mjs
function ke(e, t = 0) {
	return (n, r) => {
		if (v(e)) return e;
		let i = v(n) || g(n);
		return i ? e(n, r) : (De(i, `minPointSize callback function received a value with type of ${typeof n}. Currently only numbers or null/undefined are supported.`), t);
	};
}
var J = 0;
function Ae({ layout: e, barSettings: { dataKey: t, minPointSize: n }, pos: r, bandSize: i, xAxis: a, yAxis: o, xAxisTicks: s, yAxisTicks: c, stackedData: l, displayedData: u, offset: d }) {
	let f = r.size;
	if (f == null) return;
	let p = {
		x: d.left,
		y: d.top,
		width: d.width,
		height: d.height
	}, m = e === "horizontal" ? o : a, h = l ? m.scale.domain() : null, g = we({ numericAxis: m }), _ = m.scale(g);
	return u.map((u, m) => {
		let v = u, y, x, S, C, w, E;
		if (l) y = de(l[m], h);
		else {
			let e = T(v, t);
			y = Array.isArray(e) ? e : [g, e];
		}
		let D = ke(n ?? J, J)(y[1], m);
		if (e === "horizontal") {
			let [e, t] = [o.scale(y[0]), o.scale(y[1])];
			x = V({
				axis: a,
				ticks: s,
				bandSize: i,
				offset: r.offset,
				entry: v,
				index: m
			}), S = t ?? e, C = f;
			let n = e - t;
			if (w = ne(n) ? 0 : n, E = {
				x,
				y: d.top,
				width: C,
				height: d.height
			}, Math.abs(D) > 0 && Math.abs(w) < Math.abs(D)) {
				let e = b(w || D) * (Math.abs(D) - Math.abs(w));
				S -= e, w += e;
			}
		} else {
			let [e, t] = [a.scale(y[0]), a.scale(y[1])];
			if (x = e, S = V({
				axis: o,
				ticks: c,
				bandSize: i,
				offset: r.offset,
				entry: v,
				index: m
			}), C = t - e, w = f, E = {
				x: d.left,
				y: S,
				width: d.width,
				height: w
			}, Math.abs(D) > 0 && Math.abs(C) < Math.abs(D)) {
				let e = b(C || D) * (Math.abs(D) - Math.abs(C));
				C += e;
			}
		}
		return {
			x,
			y: S,
			width: C,
			height: w,
			stackedBarStart: _ ?? 0,
			value: l ? [y[0], y[1]] : y[1],
			payload: v,
			background: E,
			tooltipPosition: {
				x: (x ?? 0) + C / 2,
				y: (S ?? 0) + w / 2
			},
			parentViewBox: p
		};
	});
}
// packages/ui-vue/node_modules/vccs/dist/es/core/barSizing.mjs
function Y(e, t, n) {
	let r = n ?? e;
	return g(r) ? void 0 : _(r, t, 0);
}
function je(e, t, n) {
	let r = Object.create(null), i = e.filter((e) => e.stackId != null), a = e.filter((e) => e.stackId == null), o = i.reduce((e, t) => (e[t.stackId] || (e[t.stackId] = []), e[t.stackId].push(t), e), r), s = Object.entries(o).map(([e, r]) => ({
		stackId: e,
		dataKeys: r.flatMap((e) => e.dataKey == null ? [] : [e.dataKey]),
		barSize: Y(t, n, r[0].barSize)
	})), c = a.map((e) => ({
		stackId: void 0,
		dataKeys: e.dataKey == null ? [] : [e.dataKey],
		barSize: Y(t, n, e.barSize)
	}));
	return [...s, ...c];
}
function Me(e, t, n, r, i) {
	let a = r.length;
	if (a < 1) return null;
	let o = _(e, n, 0, !0), s, c = [];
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
		let e = _(t, n, 0, !0);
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
function Ne(e, t, n, r, i, a, o) {
	let s = Me(n, r, i === a ? a : i, e, o ?? t);
	return i !== a && s != null && (s = s.map((e) => ({
		...e,
		position: {
			...e.position,
			offset: e.position.offset - i / 2
		}
	}))), s;
}
function Pe(e, t) {
	if (!e || t?.dataKey == null) return;
	let { stackId: n } = t, r = e[n];
	if (!r) return;
	let { stackedData: i } = r;
	if (i) return i.find((e) => e.key === t.dataKey);
}
// packages/ui-vue/node_modules/vccs/dist/es/cartesian/bar/hooks/useBar.mjs
var X = Symbol("v-charts-bar-context");
function Fe(e) {
	return a(X, e), e;
}
function Ie(e) {
	let t = m(X, e);
	if (t === void 0) throw Error("vccs: useBarContext requires its provider.");
	return t;
}
function Le(e, n, r, i) {
	let a = P(), o = re().layout, { needClip: c } = me(() => e.xAxisId, () => e.yAxisId), l = t(() => a.axis("xAxis", e.xAxisId)), u = t(() => a.axis("yAxis", e.yAxisId)), d = t(() => o.value === "horizontal" ? l.value : u.value), f = t(() => o.value === "horizontal" ? u.value : l.value), p = t(() => a.items.cartesian.entries.value.filter((t) => t.type === "bar" && !t.hide && (o.value === "horizontal" ? E(t.xAxisId, e.xAxisId) : E(t.yAxisId, e.yAxisId)))), m = t(() => je(p.value, a.options.value.barSize, o.value === "horizontal" ? d.value.size.value.width : d.value.size.value.height)), h = t(() => d.value.bandSize.value), g = t(() => d.value.barBandSize.value ?? e.maxBarSize ?? a.options.value.maxBarSize ?? 0), _ = t(() => Ne(m.value, a.options.value.maxBarSize, a.options.value.barGap, a.options.value.barCategoryGap, g.value, h.value, e.maxBarSize)), v = t(() => _.value?.find((t) => t.stackId === n.value.stackId && t.dataKeys.includes(e.dataKey))?.position), y = t(() => Pe(f.value.stackGroups.value, n.value)), b = t(() => {
		let t = l.value.withScale.value, r = u.value.withScale.value, i = l.value.graphicalTicks.value, s = u.value.graphicalTicks.value, c = v.value, d = a.dataRange.displayedData(e), f = o.value;
		if (c && t && r && i && s && d && (f === "horizontal" || f === "vertical")) return Ae({
			layout: f,
			barSettings: n.value,
			pos: c,
			bandSize: h.value,
			xAxis: t,
			yAxis: r,
			xAxisTicks: i,
			yAxisTicks: s,
			stackedData: y.value,
			displayedData: d,
			offset: a.offset.value
		});
	}), x = t(() => v.value && h.value ? {
		offset: v.value.offset,
		size: h.value
	} : void 0), S = t(() => o.value === "vertical" || o.value === "horizontal"), C = se("v-charts-bar"), w = s([]), T = s([]);
	return Fe({
		clipPathId: C,
		layout: o,
		props: e,
		data: b,
		shapeSlot: r,
		activeBarSlot: i,
		cellProps: w,
		band: x,
		drawn: T
	}), {
		shouldRender: S,
		needClip: c,
		clipPathId: C,
		barData: b,
		cellProps: w,
		drawn: T
	};
}
// packages/ui-vue/node_modules/vccs/dist/es/cartesian/bar/components/BarBackground.mjs
var Re = /* @__PURE__ */ p({
	name: "BarBackground",
	inheritAttrs: !1,
	setup(e, { attrs: t }) {
		let { props: n, data: r } = Ie();
		return () => {
			let e = r.value, t = n.background;
			return !t || !e ? null : d(o, null, [e.map((e, n) => {
				let { value: r, background: i, tooltipPosition: a, ...o } = e;
				if (!i) return null;
				let s = typeof t == "object" ? t : {}, c = {
					option: t,
					...o,
					fill: "var(--v-charts-muted, #eee)",
					...i,
					...s
				};
				return d(L, { key: `background-bar-${n}` }, { default: () => [d(oe, c, null)] });
			})]);
		};
	}
});
// packages/ui-vue/node_modules/vccs/dist/es/utils/data-utils.mjs
function Z(e, t, n) {
	return e === t ? t : v(e) && v(t) ? e + n * (t - e) : t;
}
// packages/ui-vue/node_modules/vccs/dist/es/cartesian/bar/components/BarRectangles.mjs
var ze = /* @__PURE__ */ p({
	name: "BarRectangles",
	inheritAttrs: !1,
	setup() {
		let e = U.use(), n = P().tooltip, r = le();
		if (!r) throw Error("vccs: Bar requires its tooltip entry.");
		let a = n.activeIndexFor(r), { props: o, data: s, layout: c, shapeSlot: l, activeBarSlot: u, cellProps: f, band: p, drawn: m } = Ie(), h = P(), g = t(() => c.value === "vertical" ? h.axis("yAxis", o.yAxisId).settings.value : h.axis("xAxis", o.xAxisId).settings.value), _ = (e) => {
			let t = c.value === "vertical" ? e.y : e.x;
			return p.value && t != null ? {
				start: t - p.value.offset,
				size: p.value.size
			} : void 0;
		}, v = (e) => c.value === "vertical" ? {
			...e,
			x: e.stackedBarStart,
			width: 0
		} : {
			...e,
			y: e.stackedBarStart,
			height: 0
		}, b = ({ previous: e, next: t }) => {
			let n = e?.band && e.band.start + e.band.size, r = t?.band?.start;
			return n == null ? r : r == null ? n : (n + r) / 2;
		}, x = !1, S = ({ bar: e, band: t }) => {
			if (!x || !t || o.stackId != null) return;
			let [n, r] = c.value === "vertical" ? [e.y ?? 0, e.height ?? 0] : [e.x ?? 0, e.width ?? 0];
			return n + r / 2 < t.start + t.size / 2 ? t.start : t.start + t.size;
		}, C = (e, t) => {
			let { bar: n, index: r } = e, i = b(t) ?? S(e);
			return i == null ? {
				index: r,
				bar: v(n)
			} : {
				index: r,
				bar: c.value === "vertical" ? {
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
		}, { items: T } = G(() => o.hide ? [] : s.value?.map((e, t) => ({
			bar: e,
			index: t,
			band: _(e)
		})), {
			key: ({ bar: e, index: t }) => {
				let n = g.value?.dataKey, r = n == null ? void 0 : I(e.payload, n);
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
			enterFrom: C,
			exitTo: C,
			connected: !0,
			isActive: () => o.isAnimationActive !== !1,
			transition: () => o.transition,
			onStart: () => {
				x = !0, e("animation-start");
			},
			onEnd: () => e("animation-end")
		});
		i(T, (e) => {
			m.value = e.map(({ key: e, value: t }) => ({
				...t,
				key: e
			}));
		}, {
			immediate: !0,
			flush: "sync"
		});
		let E = (e, t, i) => {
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
		}, D = K((e) => T.value[e]?.value, {
			click: ({ bar: t, index: n }, r, i) => {
				E("click", t, n), e("click", t, n, i);
			},
			mouseenter: ({ bar: t, index: n }, r, i) => {
				E("hover", t, n), e("mouseenter", t, n, i);
			},
			mouseleave: ({ bar: t, index: r }, i, a) => {
				n.clear("hover", "item"), e("mouseleave", t, r, a);
			}
		});
		return () => {
			let e = y(o, !1);
			delete e?.class;
			let t = l || u ? void 0 : w(e), n = o.activeBar !== !1 || o.activeIndex != null || !!u;
			return d("g", D, [T.value.map(({ key: r, value: { bar: i, index: s, opacity: c }, phase: p }, m) => {
				let h = p !== "exit" && n && s === a.value, g = h && typeof o.activeBar == "object" ? o.activeBar : {}, _ = I(i.payload, "fill"), v = h && u ? u : l, y;
				if (t) y = j({
					...t,
					..._ ? { fill: _ } : {},
					...w(f.value?.[s]),
					...w(g)
				}, i.x, i.y, i.width, i.height, g.radius ?? o.radius);
				else {
					let t = {
						...e,
						..._ ? { fill: _ } : {},
						...i,
						...f.value?.[s] ?? {},
						...g,
						isActive: h,
						index: s,
						dataKey: o.dataKey
					}, { x: n, y: r, width: a, height: c } = t, l = v && typeof n == "number" && typeof r == "number" && typeof a == "number" && typeof c == "number" && Number.isFinite(n) && Number.isFinite(r) && Number.isFinite(a) && Number.isFinite(c) && a !== 0 && c !== 0 ? {
						...t,
						x: n,
						y: r,
						width: a,
						height: c,
						fill: typeof t.fill == "string" ? t.fill : void 0
					} : void 0;
					y = v ? l ? v(l) : null : d(oe, t, null);
				}
				return d("g", {
					key: r,
					class: "v-charts-layer v-charts-bar-rectangle",
					"data-v-charts-item-index": m,
					opacity: c != null && c < 1 ? c : void 0
				}, [y]);
			})]);
		};
	}
}), Be = Symbol("v-charts-error-bar-context");
function Ve(e) {
	return a(Be, e), e;
}
var He = Symbol("v-charts-error-bar-registry");
function Ue(e) {
	return a(He, e), e;
}
function We() {
	let e = s([]);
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
// packages/ui-vue/node_modules/vccs/dist/es/utils/cell.mjs
function Ge(e) {
	let t = [];
	for (let n of e) n.type === q ? t.push(n.props ?? {}) : n.type === o && Array.isArray(n.children) && t.push(...Ge(n.children));
	return t;
}
function Q(e) {
	let t = [];
	for (let n of e) n.type !== q && (n.type === o && Array.isArray(n.children) ? t.push(...Q(n.children)) : t.push(n));
	return t;
}
function Ke(e, t) {
	let n = e.value;
	n.length === t.length && t.every((e, t) => {
		let r = n[t], i = Object.keys(e);
		return i.length === Object.keys(r).length && i.every((t) => Object.is(e[t], r[t]));
	}) || (e.value = t);
}
// packages/ui-vue/node_modules/vccs/dist/es/cartesian/bar/Bar.mjs
var qe = (e, t) => {
	if (typeof e != "object" || !e || !("x" in e) || !("y" in e) || !("value" in e) || e.x != null && typeof e.x != "number" || e.y != null && typeof e.y != "number") throw Error("vccs: ErrorBar requires Bar geometry.");
	let n = Array.isArray(e.value) ? e.value[1] : e.value;
	return {
		x: e.x,
		y: e.y,
		value: n,
		errorVal: I("payload" in e ? e.payload ?? e : e, t)
	};
}, Je = /* @__PURE__ */ p({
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
	setup(e, { slots: r }) {
		let i = e.item, a = e.svgAttrs, s = e.data, { shouldRender: f, needClip: m, clipPathId: h, barData: g, cellProps: _, drawn: v } = Le(n({
			...u(i),
			data: s
		}), e.settings, r.shape, r.activeBar), y = U.use();
		Ce(i, "bar", s, () => g.value?.map((e) => e.tooltipPosition), {
			index: () => i.activeIndex,
			request: (e) => y("update:activeIndex", e)
		});
		let b = re().layout;
		Ve({
			data: g,
			get xAxisId() {
				return i.xAxisId ?? "xAxis-0";
			},
			get yAxisId() {
				return i.yAxisId ?? "yAxis-0";
			},
			dataPointFormatter: qe,
			errorBarOffset: t(() => {
				let e = g.value?.[0];
				return e == null || e.height == null || e.width == null ? 0 : b.value === "vertical" ? e.height / 2 : e.width / 2;
			})
		});
		let x = t(() => v.value.map(({ bar: e, index: t, opacity: n, key: r }) => {
			let a = ge({
				cell: _.value[t],
				row: e.payload,
				seriesFill: i.fill,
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
				fill: a,
				...n != null && n < 1 ? { opacity: n } : {}
			};
		}));
		fe(x);
		let S = () => {
			if (!f.value) return null;
			let e = m.value;
			return d(o, null, [
				e && d("defs", null, [d(he, {
					clipPathId: h,
					xAxisId: i.xAxisId,
					yAxisId: i.yAxisId
				}, null)]),
				d(L, {
					class: "v-charts-bar-rectangles",
					"clip-path": e ? `url(#clipPath-${h})` : void 0
				}, { default: () => [i.background && !i.hide && d(Re, null, null), d(ze, null, null)] }),
				(i.label || r.label) && d(B, l(typeof i.label == "object" ? i.label : {}, { data: x.value }), { label: r.label })
			]);
		}, C = ue(/* @__PURE__ */ p({
			name: "BarGeometry",
			setup: () => S
		})), w = ee(), T = k("graphical");
		return () => {
			if (!f.value) return null;
			let e = r.default?.() ?? [], t = Ge(e);
			return Ke(_, t), w(d(L, l(a, {
				"data-slot": "series",
				class: ["v-charts-bar", i.class]
			}), { default: () => [c(C), i.hide ? null : t.length > 0 ? Q(e) : e] }), T);
		};
	}
}), Ye = /* @__PURE__ */ R(/* @__PURE__ */ p({
	name: "Bar",
	emits: U.emits,
	props: Oe,
	inheritAttrs: !1,
	slots: Object,
	setup(e, { attrs: t, slots: n, emit: r }) {
		let i = z(e, ["fill"]);
		U.provide(r);
		let a = We();
		Ue(a);
		let { data: o, settings: s } = W(i, "bar", {
			skipTooltip: !0,
			errorBars: a.errorBars
		});
		return () => c(Je, {
			item: i,
			svgAttrs: t,
			data: o,
			settings: s
		}, n);
	}
}));
// packages/ui-vue/node_modules/vccs/dist/es/core/scatter.mjs
function Xe({ displayedData: e, xAxis: t, yAxis: n, zAxis: r, scatterSettings: i, xAxisTicks: a, yAxisTicks: o }) {
	let s = g(t.dataKey) ? i.dataKey : t.dataKey, c = g(n.dataKey) ? i.dataKey : n.dataKey, l = r && r.dataKey, u = r ? r.range : A.range, d = u && u[0], f = t.scale.bandwidth ? t.scale.bandwidth() : 0, p = n.scale.bandwidth ? n.scale.bandwidth() : 0;
	return e.map((e, u) => {
		let m = e, h = T(m, s), _ = T(m, c), v = !g(l) && T(m, l) || "-", y = [{
			name: g(t.dataKey) ? i.name : t.name || O(void 0, t.dataKey),
			unit: t.unit || "",
			value: h,
			payload: m,
			dataKey: s,
			type: i.tooltipType
		}, {
			name: g(n.dataKey) ? i.name : n.name || O(void 0, n.dataKey),
			unit: n.unit || "",
			value: _,
			payload: m,
			dataKey: c,
			type: i.tooltipType
		}];
		v !== "-" && r != null && y.push({
			name: r.name || O(void 0, r.dataKey),
			unit: r.unit || "",
			value: v,
			payload: m,
			dataKey: l,
			type: i.tooltipType
		});
		let b = F({
			axis: t,
			ticks: a,
			bandSize: f,
			entry: m,
			index: u,
			dataKey: s
		}), x = F({
			axis: n,
			ticks: o,
			bandSize: p,
			entry: m,
			index: u,
			dataKey: c
		}), S = C(v), w = S != null && r != null ? r.scale(S) : d, E = w == null ? 0 : Math.sqrt(Math.max(w, 0) / Math.PI);
		return {
			...Object(m),
			cx: b ?? void 0,
			cy: x ?? void 0,
			x: b == null ? void 0 : b - E,
			y: x == null ? void 0 : x - E,
			width: 2 * E,
			height: 2 * E,
			size: w,
			node: {
				x: h,
				y: _,
				z: v
			},
			tooltipPayload: y,
			tooltipPosition: b == null || x == null ? void 0 : {
				x: b,
				y: x
			},
			payload: m
		};
	});
}
// packages/ui-vue/node_modules/vccs/dist/es/cartesian/scatter/hooks/useScatter.mjs
function Ze(e) {
	let n = P(), r = t(() => ({
		data: e.data,
		dataKey: e.dataKey,
		tooltipType: e.tooltipType,
		name: O(e.name, e.dataKey)
	})), i = t(() => n.axis("xAxis", e.xAxisId ?? 0)), a = t(() => n.axis("yAxis", e.yAxisId ?? 0)), o = t(() => n.axis("zAxis", e.zAxisId ?? 0)), s = t(() => {
		let t = i.value.withScale.value, s = a.value.withScale.value, c = i.value.graphicalTicks.value, l = a.value.graphicalTicks.value, u = n.dataRange.displayedData(e);
		if (t && s && c?.length && l?.length && u) return Xe({
			displayedData: u,
			xAxis: t,
			yAxis: s,
			zAxis: o.value.withScale.value,
			scatterSettings: r.value,
			xAxisTicks: c,
			yAxisTicks: l
		});
	});
	return {
		shouldRender: t(() => !e.hide && s.value != null && s.value.length > 0),
		points: s
	};
}
// packages/ui-vue/node_modules/vccs/dist/es/utils/getLinearRegression.mjs
function Qe(e) {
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
// packages/ui-vue/node_modules/vccs/dist/es/cartesian/scatter/type.mjs
var $e = {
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
	class: D
}, $ = (e, t) => (n) => e + (t - e) * n, et = (e, t, n) => {
	if (typeof e != "object" || !e || !("cx" in e) || !("cy" in e) || !("node" in e) || e.cx !== void 0 && typeof e.cx != "number" || e.cy !== void 0 && typeof e.cy != "number" || e.node == null || typeof e.node != "object") throw Error("vccs: ErrorBar requires Scatter geometry.");
	let r = e.node, i = n === "x" ? "x" in r ? r.x : void 0 : "y" in r ? r.y : void 0;
	return {
		x: e.cx,
		y: e.cy,
		value: Number(i),
		errorVal: I("payload" in e ? e.payload : void 0, t)
	};
}, tt = /* @__PURE__ */ p({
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
	setup(e, { slots: r }) {
		let i = P(), a = H.use(), s = e.item, f = e.svgAttrs, m = e.data, { shouldRender: h, points: g } = Ze(n({
			...u(s),
			data: m
		})), _ = i.tooltip, v = t(() => ({
			dataDefinedOnItem: g.value?.map((e) => e.tooltipPayload),
			positions: g.value?.map((e) => e.tooltipPosition),
			settings: {
				stroke: f.stroke,
				strokeWidth: f["stroke-width"],
				fill: s.fill,
				dataKey: s.dataKey,
				nameKey: void 0,
				name: O(s.name, s.dataKey),
				hide: s.hide,
				type: s.tooltipType,
				color: _e("scatter", s),
				unit: ""
			}
		}));
		_.entries.register(v);
		let y = _.activeIndexFor(v);
		Ve({
			data: g,
			get xAxisId() {
				return s.xAxisId;
			},
			get yAxisId() {
				return s.yAxisId;
			},
			dataPointFormatter: et,
			errorBarOffset: t(() => 0)
		});
		let b = () => {
			let e = Te(() => a("animation-start"), () => a("animation-end"));
			return G(() => g.value, {
				key: (e, t) => t,
				interpolate: (e, t, n) => ({
					...t,
					cx: t.cx == null ? t.cx : $(e.cx ?? t.cx, t.cx)(n),
					cy: t.cy == null ? t.cy : $(e.cy ?? t.cy, t.cy)(n),
					size: $(e.size ?? 0, t.size ?? 0)(n)
				}),
				enterFrom: (e) => ({
					...e,
					size: 0
				}),
				exitTo: (e) => ({
					...e,
					size: 0
				}),
				isActive: () => s.isAnimationActive !== !1,
				transition: () => s.transition,
				...e
			});
		}, x = (e, t) => {
			_.activate("hover", {
				configuration: v.value,
				index: t,
				coordinate: e.tooltipPosition
			});
		}, S = () => {
			_.clear("hover", "item");
		}, C = [], w = K((e) => C[e], {
			click: (e, t, n) => {
				_.activate("click", {
					type: "item",
					configuration: v.value,
					index: t,
					coordinate: e.tooltipPosition
				}), a("click", e, t, n);
			},
			mouseenter: (e, t, n) => {
				x(e, t), a("mouseenter", e, t, n);
			},
			mouseleave: (e, t, n) => {
				S(), a("mouseleave", e, t, n);
			}
		});
		function T(e) {
			let t = Ee(e), n = t == null ? void 0 : C[t];
			n && t !== void 0 && (e.stopPropagation(), x(n, t));
		}
		let E = (e, t) => {
			C = e;
			let n = y.value;
			return e.map((e, i) => {
				if (e.cx == null || e.cy == null) return null;
				let a = n === i, o = {
					...t,
					...s.fill == null ? {} : { fill: s.fill },
					cx: e.cx,
					cy: e.cy,
					size: a ? (e.size ?? 64) * 1.6 : e.size,
					type: s.shape,
					...a ? {
						stroke: "var(--v-charts-background, #fff)",
						"stroke-width": 2
					} : {}
				};
				return d("g", {
					key: i,
					class: "v-charts-scatter-symbol",
					"data-v-charts-item-index": i
				}, [r.shape ? r.shape({
					...e,
					index: i,
					isActive: a
				}) : te(o)]);
			});
		}, D = (e, t) => {
			if (!s.line) return null;
			let n;
			if (s.lineType === "joint") n = e.map((e) => ({
				x: e.cx ?? 0,
				y: e.cy ?? 0
			}));
			else {
				let { xmin: t, xmax: r, a: i, b: a } = Qe(e);
				n = [{
					x: t,
					y: i * t + a
				}, {
					x: r,
					y: i * r + a
				}];
			}
			let r = {
				fill: "none",
				stroke: t.stroke ?? s.fill,
				...typeof s.line == "object" ? s.line : {},
				points: n
			};
			return d(L, {
				class: "v-charts-scatter-line",
				style: { pointerEvents: "none" }
			}, { default: () => [d(ae, l(r, { type: s.lineJointType }), null)] });
		}, A = (e) => {
			if (!h.value) return null;
			let t = e.items.value.map((e) => e.value), n = d(o, null, [D(t, f), E(t, f)]);
			return d(o, null, [n, s.label && (() => {
				let t = e.items.value.map((e) => {
					let t = e.value, n = be(e);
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
				return d(B, l(typeof s.label == "object" ? s.label : {}, { data: t }), null);
			})()]);
		}, j = ue(/* @__PURE__ */ p({
			name: "ScatterGeometry",
			setup: () => {
				let e = b();
				return () => A(e);
			}
		})), M = ee(), N = k("graphical");
		return () => s.hide ? null : M(d(L, l({
			"data-slot": "series",
			class: ["v-charts-scatter", s.class]
		}, w, { onMousemove: T }), { default: () => [r.default?.(), c(j)] }), N);
	}
}), nt = /* @__PURE__ */ R(/* @__PURE__ */ p({
	name: "Scatter",
	emits: H.emits,
	props: $e,
	inheritAttrs: !1,
	slots: Object,
	setup(e, { attrs: t, slots: n, emit: r }) {
		let i = z(e, ["fill"]);
		H.provide(r);
		let a = We();
		Ue(a);
		let { data: o } = W(i, "scatter", {
			skipTooltip: !0,
			errorBars: a.errorBars
		});
		return () => c(tt, {
			item: i,
			svgAttrs: t,
			data: o
		}, n);
	}
})), rt = Se({
	chartName: "ComposedChart",
	title: "Chart",
	categoryScale: "auto",
	series: ["line", "area"],
	defaultTooltipEventType: "axis",
	validateTooltipEventTypes: ["axis"]
}), it = /* @__PURE__ */ R(p({
	...rt,
	props: ye,
	setup: (e, t) => rt.setup(e, t)
})), at = /* @__PURE__ */ p({
	__name: "output",
	setup(t) {
		let n = [
			{
				day: "Пн",
				fact: 420,
				plan: 400
			},
			{
				day: "Вт",
				fact: 380,
				plan: 400
			},
			{
				day: "Ср",
				fact: 455,
				plan: 430
			},
			{
				day: "Чт",
				fact: 410,
				plan: 430
			},
			{
				day: "Пт",
				fact: 470,
				plan: 450
			}
		], i = {
			fact: {
				label: "Факт",
				color: "var(--chart-1)"
			},
			plan: {
				label: "План",
				color: "var(--foreground)"
			}
		}, a = [
			{
				key: "day",
				label: "День"
			},
			{
				key: "fact",
				label: "Факт, шт",
				align: "right"
			},
			{
				key: "plan",
				label: "План, шт",
				align: "right"
			}
		], o = S(500), s = (e) => `${e} шт`;
		return (t, c) => (h(), e(f(M), {
			title: "Выпуск по дням",
			description: "Текущая неделя, шт",
			data: n,
			columns: a,
			class: "mgc:w-full"
		}, {
			default: r(() => [d(f(ie), {
				config: i,
				class: "mgc:aspect-auto mgc:h-64 mgc:w-full"
			}, {
				default: r(() => [d(f(it), {
					data: n,
					margin: {
						top: 8,
						right: 8,
						bottom: 0,
						left: 0
					}
				}, {
					default: r(() => [
						d(f(xe), { vertical: !1 }),
						d(f(pe), {
							"data-key": "day",
							"tick-line": !1,
							"axis-line": !1
						}),
						d(f(ve), {
							"tick-line": !1,
							"axis-line": !1,
							width: 40,
							ticks: f(o),
							domain: [0, f(o)[f(o).length - 1]]
						}, null, 8, ["ticks", "domain"]),
						d(f(N), { "value-formatter": s }),
						d(f(ce)),
						d(f(Ye), {
							"data-key": "fact",
							fill: "var(--color-fact)",
							radius: [
								4,
								4,
								0,
								0
							],
							"bar-size": 28
						}),
						d(f(nt), {
							"data-key": "plan",
							fill: "var(--color-plan)"
						}, {
							shape: r(({ cx: e, cy: t }) => [d(f(x), {
								cx: e,
								cy: t,
								size: 36
							}, null, 8, ["cx", "cy"])]),
							_: 1
						})
					]),
					_: 1
				})]),
				_: 1
			})]),
			_: 1
		}));
	}
});
export { at as default };
