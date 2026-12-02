import { J as e, K as t, Kt as n, Lt as r, Nt as i, St as a, V as o, Zt as s, at as c, dt as l, en as u, et as d, nn as f, nt as p, st as m, xt as h } from "./PopperRoot-B1MCp0uD.js";
import { $o as g, As as _, Dc as v, Ds as y, Es as b, Ho as x, Ks as S, Lc as C, Nc as w, Oc as T, Os as E, Qo as D, Vs as O, Wi as k, Xo as ee, Ys as A, bs as j, ct as M, ds as N, dt as te, gs as P, hs as ne, jc as F, kc as re, ks as ie, lt as ae, qs as oe, ss as I, ut as se, ys as L } from "./isolated-CyEpcHjm.js";
import { C as R, D as ce, F as z, I as B, L as V, M as H, N as U, P as le, S as W, a as ue, b as de, c as fe, d as pe, f as me, i as he, j as G, k as K, l as q, n as ge, p as _e, r as ve, t as ye, u as be, v as J, x as xe, y as Se } from "./chartRoot-BXYAIU-1.js";
import { n as Ce, t as Y } from "./delegateItemEvents-JbnNll3h.js";
// packages/ui-vue/node_modules/es-toolkit/dist/util/invariant.mjs
function we(e, t) {
	if (!e) throw typeof t == "string" ? Error(t) : t;
}
// packages/ui-vue/node_modules/vccs/dist/es/components/Cell.mjs
var X = /* @__PURE__ */ V(/* @__PURE__ */ p({
	name: "Cell",
	inheritAttrs: !1,
	setup() {
		return () => null;
	}
})), Te = {
	class: re,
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
function Ee(e, t = 0) {
	return (n, r) => {
		if (w(e)) return e;
		let i = w(n) || F(n);
		return i ? e(n, r) : (we(i, `minPointSize callback function received a value with type of ${typeof n}. Currently only numbers or null/undefined are supported.`), t);
	};
}
var Z = 0;
function De({ layout: e, barSettings: { dataKey: t, minPointSize: n }, pos: r, bandSize: i, xAxis: a, yAxis: o, xAxisTicks: s, yAxisTicks: c, stackedData: l, displayedData: u, offset: d }) {
	let f = r.size;
	if (f == null) return;
	let p = {
		x: d.left,
		y: d.top,
		width: d.width,
		height: d.height
	}, m = e === "horizontal" ? o : a, h = l ? m.scale.domain() : null, g = xe({ numericAxis: m }), _ = m.scale(g);
	return u.map((u, m) => {
		let v = u, b, x, S, C, w, T;
		if (l) b = ce(l[m], h);
		else {
			let e = E(v, t);
			b = Array.isArray(e) ? e : [g, e];
		}
		let D = Ee(n ?? Z, Z)(b[1], m);
		if (e === "horizontal") {
			let [e, t] = [o.scale(b[0]), o.scale(b[1])];
			x = W({
				axis: a,
				ticks: s,
				bandSize: i,
				offset: r.offset,
				entry: v,
				index: m
			}), S = t ?? e, C = f;
			let n = e - t;
			if (w = A(n) ? 0 : n, T = {
				x,
				y: d.top,
				width: C,
				height: d.height
			}, Math.abs(D) > 0 && Math.abs(w) < Math.abs(D)) {
				let e = y(w || D) * (Math.abs(D) - Math.abs(w));
				S -= e, w += e;
			}
		} else {
			let [e, t] = [a.scale(b[0]), a.scale(b[1])];
			if (x = e, S = W({
				axis: o,
				ticks: c,
				bandSize: i,
				offset: r.offset,
				entry: v,
				index: m
			}), C = t - e, w = f, T = {
				x: d.left,
				y: S,
				width: d.width,
				height: w
			}, Math.abs(D) > 0 && Math.abs(C) < Math.abs(D)) {
				let e = y(C || D) * (Math.abs(D) - Math.abs(C));
				C += e;
			}
		}
		return {
			x,
			y: S,
			width: C,
			height: w,
			stackedBarStart: _ ?? 0,
			value: l ? [b[0], b[1]] : b[1],
			payload: v,
			background: T,
			tooltipPosition: {
				x: (x ?? 0) + C / 2,
				y: (S ?? 0) + w / 2
			},
			parentViewBox: p
		};
	});
}
// packages/ui-vue/node_modules/vccs/dist/es/core/barSizing.mjs
function Oe(e, t, n) {
	let r = n ?? e;
	return F(r) ? void 0 : b(r, t, 0);
}
function ke(e, t, n) {
	let r = Object.create(null), i = e.filter((e) => e.stackId != null), a = e.filter((e) => e.stackId == null), o = i.reduce((e, t) => (e[t.stackId] || (e[t.stackId] = []), e[t.stackId].push(t), e), r), s = Object.entries(o).map(([e, r]) => ({
		stackId: e,
		dataKeys: r.flatMap((e) => e.dataKey == null ? [] : [e.dataKey]),
		barSize: Oe(t, n, r[0].barSize)
	})), c = a.map((e) => ({
		stackId: void 0,
		dataKeys: e.dataKey == null ? [] : [e.dataKey],
		barSize: Oe(t, n, e.barSize)
	}));
	return [...s, ...c];
}
function Ae(e, t, n, r, i) {
	let a = r.length;
	if (a < 1) return null;
	let o = b(e, n, 0, !0), s, c = [];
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
		let e = b(t, n, 0, !0);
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
function je(e, t, n, r, i, a, o) {
	let s = Ae(n, r, i === a ? a : i, e, o ?? t);
	return i !== a && s != null && (s = s.map((e) => ({
		...e,
		position: {
			...e.position,
			offset: e.position.offset - i / 2
		}
	}))), s;
}
function Me(e, t) {
	if (!e || t?.dataKey == null) return;
	let { stackId: n } = t, r = e[n];
	if (!r) return;
	let { stackedData: i } = r;
	if (i) return i.find((e) => e.key === t.dataKey);
}
// packages/ui-vue/node_modules/vccs/dist/es/cartesian/bar/hooks/useBar.mjs
var Ne = Symbol("v-charts-bar-context");
function Pe(e) {
	return a(Ne, e), e;
}
function Fe(e) {
	let t = m(Ne, e);
	if (t === void 0) throw Error("vccs: useBarContext requires its provider.");
	return t;
}
function Ie(e, n, r, i) {
	let a = I(), o = j().layout, { needClip: c } = de(() => e.xAxisId, () => e.yAxisId), l = t(() => a.axis("xAxis", e.xAxisId)), u = t(() => a.axis("yAxis", e.yAxisId)), d = t(() => o.value === "horizontal" ? l.value : u.value), f = t(() => o.value === "horizontal" ? u.value : l.value), p = t(() => a.items.cartesian.entries.value.filter((t) => t.type === "bar" && !t.hide && (o.value === "horizontal" ? L(t.xAxisId, e.xAxisId) : L(t.yAxisId, e.yAxisId)))), m = t(() => ke(p.value, a.options.value.barSize, o.value === "horizontal" ? d.value.size.value.width : d.value.size.value.height)), h = t(() => d.value.bandSize.value), g = t(() => d.value.barBandSize.value ?? e.maxBarSize ?? a.options.value.maxBarSize ?? 0), _ = t(() => je(m.value, a.options.value.maxBarSize, a.options.value.barGap, a.options.value.barCategoryGap, g.value, h.value, e.maxBarSize)), v = t(() => _.value?.find((t) => t.stackId === n.value.stackId && t.dataKeys.includes(e.dataKey))?.position), y = t(() => Me(f.value.stackGroups.value, n.value)), b = t(() => {
		let t = l.value.withScale.value, r = u.value.withScale.value, i = l.value.graphicalTicks.value, s = u.value.graphicalTicks.value, c = v.value, d = a.dataRange.displayedData(e), f = o.value;
		if (c && t && r && i && s && d && (f === "horizontal" || f === "vertical")) return De({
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
	} : void 0), C = t(() => o.value === "vertical" || o.value === "horizontal"), w = S("v-charts-bar"), T = s([]), E = s([]);
	return Pe({
		clipPathId: w,
		layout: o,
		props: e,
		data: b,
		shapeSlot: r,
		activeBarSlot: i,
		cellProps: T,
		band: x,
		drawn: E
	}), {
		shouldRender: C,
		needClip: c,
		clipPathId: w,
		barData: b,
		cellProps: T,
		drawn: E
	};
}
// packages/ui-vue/node_modules/vccs/dist/es/cartesian/bar/components/BarBackground.mjs
var Le = /* @__PURE__ */ p({
	name: "BarBackground",
	inheritAttrs: !1,
	setup(e, { attrs: t }) {
		let { props: n, data: r } = Fe();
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
				return d(B, { key: `background-bar-${n}` }, { default: () => [d(D, c, null)] });
			})]);
		};
	}
});
// packages/ui-vue/node_modules/vccs/dist/es/utils/data-utils.mjs
function Q(e, t, n) {
	return e === t ? t : w(e) && w(t) ? e + n * (t - e) : t;
}
// packages/ui-vue/node_modules/vccs/dist/es/cartesian/bar/components/BarRectangles.mjs
var Re = /* @__PURE__ */ p({
	name: "BarRectangles",
	inheritAttrs: !1,
	setup() {
		let e = K.use(), n = I().tooltip, r = ne();
		if (!r) throw Error("vccs: Bar requires its tooltip entry.");
		let a = n.activeIndexFor(r), { props: o, data: s, layout: c, shapeSlot: l, activeBarSlot: u, cellProps: f, band: p, drawn: m } = Fe(), h = I(), _ = t(() => c.value === "vertical" ? h.axis("yAxis", o.yAxisId).settings.value : h.axis("xAxis", o.xAxisId).settings.value), y = (e) => {
			let t = c.value === "vertical" ? e.y : e.x;
			return p.value && t != null ? {
				start: t - p.value.offset,
				size: p.value.size
			} : void 0;
		}, b = (e) => c.value === "vertical" ? {
			...e,
			x: e.stackedBarStart,
			width: 0
		} : {
			...e,
			y: e.stackedBarStart,
			height: 0
		}, x = ({ previous: e, next: t }) => {
			let n = e?.band && e.band.start + e.band.size, r = t?.band?.start;
			return n == null ? r : r == null ? n : (n + r) / 2;
		}, S = !1, C = ({ bar: e, band: t }) => {
			if (!S || !t || o.stackId != null) return;
			let [n, r] = c.value === "vertical" ? [e.y ?? 0, e.height ?? 0] : [e.x ?? 0, e.width ?? 0];
			return n + r / 2 < t.start + t.size / 2 ? t.start : t.start + t.size;
		}, w = (e, t) => {
			let { bar: n, index: r } = e, i = x(t) ?? C(e);
			return i == null ? {
				index: r,
				bar: b(n)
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
		}, { items: E } = J(() => o.hide ? [] : s.value?.map((e, t) => ({
			bar: e,
			index: t,
			band: y(e)
		})), {
			key: ({ bar: e, index: t }) => {
				let n = _.value?.dataKey, r = n == null ? void 0 : z(e.payload, n);
				return r == null ? t : String(r);
			},
			interpolate: ({ bar: e, band: t, opacity: n = 1 }, { bar: r, index: i, band: a, opacity: o = 1 }, s) => ({
				index: i,
				opacity: Q(n, o, s),
				band: t && a && {
					start: Q(t.start, a.start, s),
					size: Q(t.size, a.size, s)
				},
				bar: {
					...r,
					x: Q(e.x ?? 0, r.x ?? 0, s),
					y: Q(e.y ?? 0, r.y ?? 0, s),
					width: Q(e.width ?? 0, r.width ?? 0, s),
					height: Q(e.height ?? 0, r.height ?? 0, s)
				}
			}),
			enterFrom: w,
			exitTo: w,
			connected: !0,
			isActive: () => o.isAnimationActive !== !1,
			transition: () => o.transition,
			onStart: () => {
				S = !0, e("animation-start");
			},
			onEnd: () => e("animation-end")
		});
		i(E, (e) => {
			m.value = e.map(({ key: e, value: t }) => ({
				...t,
				key: e
			}));
		}, {
			immediate: !0,
			flush: "sync"
		});
		let O = (e, t, i) => {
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
		}, k = Y((e) => E.value[e]?.value, {
			click: ({ bar: t, index: n }, r, i) => {
				O("click", t, n), e("click", t, n, i);
			},
			mouseenter: ({ bar: t, index: n }, r, i) => {
				O("hover", t, n), e("mouseenter", t, n, i);
			},
			mouseleave: ({ bar: t, index: r }, i, a) => {
				n.clear("hover", "item"), e("mouseleave", t, r, a);
			}
		});
		return () => {
			let e = v(o, !1);
			delete e?.class;
			let t = l || u ? void 0 : T(e), n = o.activeBar !== !1 || o.activeIndex != null || !!u;
			return d("g", k, [E.value.map(({ key: r, value: { bar: i, index: s, opacity: c }, phase: p }, m) => {
				let h = p !== "exit" && n && s === a.value, _ = h && typeof o.activeBar == "object" ? o.activeBar : {}, v = z(i.payload, "fill"), y = h && u ? u : l, b;
				if (t) b = g({
					...t,
					...v ? { fill: v } : {},
					...T(f.value?.[s]),
					...T(_)
				}, i.x, i.y, i.width, i.height, _.radius ?? o.radius);
				else {
					let t = {
						...e,
						...v ? { fill: v } : {},
						...i,
						...f.value?.[s] ?? {},
						..._,
						isActive: h,
						index: s,
						dataKey: o.dataKey
					}, { x: n, y: r, width: a, height: c } = t, l = y && typeof n == "number" && typeof r == "number" && typeof a == "number" && typeof c == "number" && Number.isFinite(n) && Number.isFinite(r) && Number.isFinite(a) && Number.isFinite(c) && a !== 0 && c !== 0 ? {
						...t,
						x: n,
						y: r,
						width: a,
						height: c,
						fill: typeof t.fill == "string" ? t.fill : void 0
					} : void 0;
					b = y ? l ? y(l) : null : d(D, t, null);
				}
				return d("g", {
					key: r,
					class: "v-charts-layer v-charts-bar-rectangle",
					"data-v-charts-item-index": m,
					opacity: c != null && c < 1 ? c : void 0
				}, [b]);
			})]);
		};
	}
}), ze = Symbol("v-charts-error-bar-context");
function Be(e) {
	return a(ze, e), e;
}
var Ve = Symbol("v-charts-error-bar-registry");
function He(e) {
	return a(Ve, e), e;
}
function Ue() {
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
function We(e) {
	let t = [];
	for (let n of e) n.type === X ? t.push(n.props ?? {}) : n.type === o && Array.isArray(n.children) && t.push(...We(n.children));
	return t;
}
function Ge(e) {
	let t = [];
	for (let n of e) n.type !== X && (n.type === o && Array.isArray(n.children) ? t.push(...Ge(n.children)) : t.push(n));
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
		errorVal: z("payload" in e ? e.payload ?? e : e, t)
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
		let i = e.item, a = e.svgAttrs, s = e.data, { shouldRender: f, needClip: m, clipPathId: h, barData: g, cellProps: v, drawn: y } = Ie(n({
			...u(i),
			data: s
		}), e.settings, r.shape, r.activeBar), b = K.use();
		be(i, "bar", s, () => g.value?.map((e) => e.tooltipPosition), {
			index: () => i.activeIndex,
			request: (e) => b("update:activeIndex", e)
		});
		let x = j().layout;
		Be({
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
				return e == null || e.height == null || e.width == null ? 0 : x.value === "vertical" ? e.height / 2 : e.width / 2;
			})
		});
		let S = t(() => y.value.map(({ bar: e, index: t, opacity: n, key: r }) => {
			let a = pe({
				cell: v.value[t],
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
		le(S);
		let C = () => {
			if (!f.value) return null;
			let e = m.value;
			return d(o, null, [
				e && d("defs", null, [d(fe, {
					clipPathId: h,
					xAxisId: i.xAxisId,
					yAxisId: i.yAxisId
				}, null)]),
				d(B, {
					class: "v-charts-bar-rectangles",
					"clip-path": e ? `url(#clipPath-${h})` : void 0
				}, { default: () => [i.background && !i.hide && d(Le, null, null), d(Re, null, null)] }),
				(i.label || r.label) && d(U, l(typeof i.label == "object" ? i.label : {}, { data: S.value }), { label: r.label })
			]);
		}, w = _(/* @__PURE__ */ p({
			name: "BarGeometry",
			setup: () => C
		})), T = ie(), E = O("graphical");
		return () => {
			if (!f.value) return null;
			let e = r.default?.() ?? [], t = We(e);
			return Ke(v, t), T(d(B, l(a, {
				"data-slot": "series",
				class: ["v-charts-bar", i.class]
			}), { default: () => [c(w), i.hide ? null : t.length > 0 ? Ge(e) : e] }), E);
		};
	}
}), Ye = /* @__PURE__ */ V(/* @__PURE__ */ p({
	name: "Bar",
	emits: K.emits,
	props: Te,
	inheritAttrs: !1,
	slots: Object,
	setup(e, { attrs: t, slots: n, emit: r }) {
		let i = H(e, ["fill"]);
		K.provide(r);
		let a = Ue();
		He(a);
		let { data: o, settings: s } = q(i, "bar", {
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
	let s = F(t.dataKey) ? i.dataKey : t.dataKey, c = F(n.dataKey) ? i.dataKey : n.dataKey, l = r && r.dataKey, u = r ? r.range : N.range, d = u && u[0], f = t.scale.bandwidth ? t.scale.bandwidth() : 0, p = n.scale.bandwidth ? n.scale.bandwidth() : 0;
	return e.map((e, u) => {
		let m = e, h = E(m, s), g = E(m, c), _ = !F(l) && E(m, l) || "-", v = [{
			name: F(t.dataKey) ? i.name : t.name || P(void 0, t.dataKey),
			unit: t.unit || "",
			value: h,
			payload: m,
			dataKey: s,
			type: i.tooltipType
		}, {
			name: F(n.dataKey) ? i.name : n.name || P(void 0, n.dataKey),
			unit: n.unit || "",
			value: g,
			payload: m,
			dataKey: c,
			type: i.tooltipType
		}];
		_ !== "-" && r != null && v.push({
			name: r.name || P(void 0, r.dataKey),
			unit: r.unit || "",
			value: _,
			payload: m,
			dataKey: l,
			type: i.tooltipType
		});
		let y = R({
			axis: t,
			ticks: a,
			bandSize: f,
			entry: m,
			index: u,
			dataKey: s
		}), b = R({
			axis: n,
			ticks: o,
			bandSize: p,
			entry: m,
			index: u,
			dataKey: c
		}), x = C(_), S = x != null && r != null ? r.scale(x) : d, w = S == null ? 0 : Math.sqrt(Math.max(S, 0) / Math.PI);
		return {
			...Object(m),
			cx: y ?? void 0,
			cy: b ?? void 0,
			x: y == null ? void 0 : y - w,
			y: b == null ? void 0 : b - w,
			width: 2 * w,
			height: 2 * w,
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
// packages/ui-vue/node_modules/vccs/dist/es/cartesian/scatter/hooks/useScatter.mjs
function Ze(e) {
	let n = I(), r = t(() => ({
		data: e.data,
		dataKey: e.dataKey,
		tooltipType: e.tooltipType,
		name: P(e.name, e.dataKey)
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
	class: re
}, $ = (e, t) => (n) => e + (t - e) * n, et = (e, t, n) => {
	if (typeof e != "object" || !e || !("cx" in e) || !("cy" in e) || !("node" in e) || e.cx !== void 0 && typeof e.cx != "number" || e.cy !== void 0 && typeof e.cy != "number" || e.node == null || typeof e.node != "object") throw Error("vccs: ErrorBar requires Scatter geometry.");
	let r = e.node, i = n === "x" ? "x" in r ? r.x : void 0 : "y" in r ? r.y : void 0;
	return {
		x: e.cx,
		y: e.cy,
		value: Number(i),
		errorVal: z("payload" in e ? e.payload : void 0, t)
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
		let i = I(), a = G.use(), s = e.item, f = e.svgAttrs, m = e.data, { shouldRender: h, points: g } = Ze(n({
			...u(s),
			data: m
		})), v = i.tooltip, y = t(() => ({
			dataDefinedOnItem: g.value?.map((e) => e.tooltipPayload),
			positions: g.value?.map((e) => e.tooltipPosition),
			settings: {
				stroke: f.stroke,
				strokeWidth: f["stroke-width"],
				fill: s.fill,
				dataKey: s.dataKey,
				nameKey: void 0,
				name: P(s.name, s.dataKey),
				hide: s.hide,
				type: s.tooltipType,
				color: me("scatter", s),
				unit: ""
			}
		}));
		v.entries.register(y);
		let b = v.activeIndexFor(y);
		Be({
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
		let x = () => {
			let e = Se(() => a("animation-start"), () => a("animation-end"));
			return J(() => g.value, {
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
		}, S = (e, t) => {
			v.activate("hover", {
				configuration: y.value,
				index: t,
				coordinate: e.tooltipPosition
			});
		}, C = () => {
			v.clear("hover", "item");
		}, w = [], T = Y((e) => w[e], {
			click: (e, t, n) => {
				v.activate("click", {
					type: "item",
					configuration: y.value,
					index: t,
					coordinate: e.tooltipPosition
				}), a("click", e, t, n);
			},
			mouseenter: (e, t, n) => {
				S(e, t), a("mouseenter", e, t, n);
			},
			mouseleave: (e, t, n) => {
				C(), a("mouseleave", e, t, n);
			}
		});
		function E(e) {
			let t = Ce(e), n = t == null ? void 0 : w[t];
			n && t !== void 0 && (e.stopPropagation(), S(n, t));
		}
		let D = (e, t) => {
			w = e;
			let n = b.value;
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
				}) : ee(o)]);
			});
		}, k = (e, t) => {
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
			return d(B, {
				class: "v-charts-scatter-line",
				style: { pointerEvents: "none" }
			}, { default: () => [d(oe, l(r, { type: s.lineJointType }), null)] });
		}, A = (e) => {
			if (!h.value) return null;
			let t = e.items.value.map((e) => e.value), n = d(o, null, [k(t, f), D(t, f)]);
			return d(o, null, [n, s.label && (() => {
				let t = e.items.value.map((e) => {
					let t = e.value, n = _e(e);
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
				return d(U, l(typeof s.label == "object" ? s.label : {}, { data: t }), null);
			})()]);
		}, j = _(/* @__PURE__ */ p({
			name: "ScatterGeometry",
			setup: () => {
				let e = x();
				return () => A(e);
			}
		})), M = ie(), N = O("graphical");
		return () => s.hide ? null : M(d(B, l({
			"data-slot": "series",
			class: ["v-charts-scatter", s.class]
		}, T, { onMousemove: E }), { default: () => [r.default?.(), c(j)] }), N);
	}
}), nt = /* @__PURE__ */ V(/* @__PURE__ */ p({
	name: "Scatter",
	emits: G.emits,
	props: $e,
	inheritAttrs: !1,
	slots: Object,
	setup(e, { attrs: t, slots: n, emit: r }) {
		let i = H(e, ["fill"]);
		G.provide(r);
		let a = Ue();
		He(a);
		let { data: o } = q(i, "scatter", {
			skipTooltip: !0,
			errorBars: a.errorBars
		});
		return () => c(tt, {
			item: i,
			svgAttrs: t,
			data: o
		}, n);
	}
})), rt = ye({
	chartName: "ComposedChart",
	title: "Chart",
	categoryScale: "auto",
	series: ["line", "area"],
	defaultTooltipEventType: "axis",
	validateTooltipEventTypes: ["axis"]
}), it = /* @__PURE__ */ V(p({
	...rt,
	props: ge,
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
		], o = x(500), s = (e) => `${e} шт`;
		return (t, c) => (h(), e(f(M), {
			title: "Выпуск по дням",
			description: "Текущая неделя, шт",
			data: n,
			columns: a,
			class: "mgc:w-full"
		}, {
			default: r(() => [d(f(ae), {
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
						d(f(ve), { vertical: !1 }),
						d(f(ue), {
							"data-key": "day",
							"tick-line": !1,
							"axis-line": !1
						}),
						d(f(he), {
							"tick-line": !1,
							"axis-line": !1,
							width: 40,
							ticks: f(o),
							domain: [0, f(o)[f(o).length - 1]]
						}, null, 8, ["ticks", "domain"]),
						d(f(te), { "value-formatter": s }),
						d(f(se)),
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
							shape: r(({ cx: e, cy: t }) => [d(f(k), {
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
