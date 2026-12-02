import { $ as e, $t as t, Gt as n, It as r, J as i, K as a, Mt as o, V as s, Xt as c, bt as l, it as u, ot as d, tn as f, tt as p, ut as m, xt as h } from "./PopperRoot-C2lkHtXO.js";
import { $ as g, Co as _, Ea as v, Ga as y, Jr as b, Ka as x, La as S, Oa as C, Q as w, So as T, To as E, Va as D, Xa as O, Ya as k, Z as A, _o as ee, ao as te, as as j, et as M, io as N, is as P, ka as F, ls as I, no as L, oo as R, ps as ne, ro as re, rs as ie, ss as z, xa as ae } from "./isolated-Bg_zYGkT.js";
import { C as oe, D as se, F as B, I as V, L as H, M as U, N as W, P as ce, S as G, a as le, b as ue, c as de, d as fe, f as pe, i as me, j as K, k as q, l as J, n as he, p as ge, r as _e, t as ve, u as ye, v as Y, x as be, y as xe } from "./chartRoot-D1MnRM_9.js";
import { n as Se, t as X } from "./delegateItemEvents-JbnNll3h.js";
// packages/ui-vue/node_modules/es-toolkit/dist/util/invariant.mjs
function Ce(e, t) {
	if (!e) throw typeof t == "string" ? Error(t) : t;
}
// packages/ui-vue/node_modules/vccs/dist/es/components/Cell.mjs
var we = /* @__PURE__ */ H(/* @__PURE__ */ p({
	name: "Cell",
	inheritAttrs: !1,
	setup() {
		return () => null;
	}
})), Te = {
	class: j,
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
		if (I(e)) return e;
		let i = I(n) || z(n);
		return i ? e(n, r) : (Ce(i, `minPointSize callback function received a value with type of ${typeof n}. Currently only numbers or null/undefined are supported.`), t);
	};
}
var De = 0;
function Oe({ layout: e, barSettings: { dataKey: t, minPointSize: n }, pos: r, bandSize: i, xAxis: a, yAxis: o, xAxisTicks: s, yAxisTicks: c, stackedData: l, displayedData: u, offset: d }) {
	let f = r.size;
	if (f == null) return;
	let p = {
		x: d.left,
		y: d.top,
		width: d.width,
		height: d.height
	}, m = e === "horizontal" ? o : a, h = l ? m.scale.domain() : null, g = be({ numericAxis: m }), _ = m.scale(g);
	return u.map((u, m) => {
		let v = u, y, b, x, S, C, w;
		if (l) y = se(l[m], h);
		else {
			let e = N(v, t);
			y = Array.isArray(e) ? e : [g, e];
		}
		let T = Ee(n ?? De, De)(y[1], m);
		if (e === "horizontal") {
			let [e, t] = [o.scale(y[0]), o.scale(y[1])];
			b = G({
				axis: a,
				ticks: s,
				bandSize: i,
				offset: r.offset,
				entry: v,
				index: m
			}), x = t ?? e, S = f;
			let n = e - t;
			if (C = E(n) ? 0 : n, w = {
				x: b,
				y: d.top,
				width: S,
				height: d.height
			}, Math.abs(T) > 0 && Math.abs(C) < Math.abs(T)) {
				let e = re(C || T) * (Math.abs(T) - Math.abs(C));
				x -= e, C += e;
			}
		} else {
			let [e, t] = [a.scale(y[0]), a.scale(y[1])];
			if (b = e, x = G({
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
				let e = re(S || T) * (Math.abs(T) - Math.abs(S));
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
// packages/ui-vue/node_modules/vccs/dist/es/core/barSizing.mjs
function ke(e, t, n) {
	let r = n ?? e;
	return z(r) ? void 0 : L(r, t, 0);
}
function Ae(e, t, n) {
	let r = Object.create(null), i = e.filter((e) => e.stackId != null), a = e.filter((e) => e.stackId == null), o = i.reduce((e, t) => (e[t.stackId] || (e[t.stackId] = []), e[t.stackId].push(t), e), r), s = Object.entries(o).map(([e, r]) => ({
		stackId: e,
		dataKeys: r.flatMap((e) => e.dataKey == null ? [] : [e.dataKey]),
		barSize: ke(t, n, r[0].barSize)
	})), c = a.map((e) => ({
		stackId: void 0,
		dataKeys: e.dataKey == null ? [] : [e.dataKey],
		barSize: ke(t, n, e.barSize)
	}));
	return [...s, ...c];
}
function je(e, t, n, r, i) {
	let a = r.length;
	if (a < 1) return null;
	let o = L(e, n, 0, !0), s, c = [];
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
		let e = L(t, n, 0, !0);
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
function Me(e, t, n, r, i, a, o) {
	let s = je(n, r, i === a ? a : i, e, o ?? t);
	return i !== a && s != null && (s = s.map((e) => ({
		...e,
		position: {
			...e.position,
			offset: e.position.offset - i / 2
		}
	}))), s;
}
function Ne(e, t) {
	if (!e || t?.dataKey == null) return;
	let { stackId: n } = t, r = e[n];
	if (!r) return;
	let { stackedData: i } = r;
	if (i) return i.find((e) => e.key === t.dataKey);
}
// packages/ui-vue/node_modules/vccs/dist/es/cartesian/bar/hooks/useBar.mjs
var Pe = Symbol("v-charts-bar-context");
function Fe(e) {
	return h(Pe, e), e;
}
function Ie(e) {
	let t = d(Pe, e);
	if (t === void 0) throw Error("vccs: useBarContext requires its provider.");
	return t;
}
function Le(e, t, n, r) {
	let i = S(), o = O().layout, { needClip: s } = ue(() => e.xAxisId, () => e.yAxisId), l = a(() => i.axis("xAxis", e.xAxisId)), u = a(() => i.axis("yAxis", e.yAxisId)), d = a(() => o.value === "horizontal" ? l.value : u.value), f = a(() => o.value === "horizontal" ? u.value : l.value), p = a(() => i.items.cartesian.entries.value.filter((t) => t.type === "bar" && !t.hide && (o.value === "horizontal" ? k(t.xAxisId, e.xAxisId) : k(t.yAxisId, e.yAxisId)))), m = a(() => Ae(p.value, i.options.value.barSize, o.value === "horizontal" ? d.value.size.value.width : d.value.size.value.height)), h = a(() => d.value.bandSize.value), g = a(() => d.value.barBandSize.value ?? e.maxBarSize ?? i.options.value.maxBarSize ?? 0), _ = a(() => Me(m.value, i.options.value.maxBarSize, i.options.value.barGap, i.options.value.barCategoryGap, g.value, h.value, e.maxBarSize)), v = a(() => _.value?.find((n) => n.stackId === t.value.stackId && n.dataKeys.includes(e.dataKey))?.position), y = a(() => Ne(f.value.stackGroups.value, t.value)), b = a(() => {
		let n = l.value.withScale.value, r = u.value.withScale.value, a = l.value.graphicalTicks.value, s = u.value.graphicalTicks.value, c = v.value, d = i.dataRange.displayedData(e), f = o.value;
		if (c && n && r && a && s && d && (f === "horizontal" || f === "vertical")) return Oe({
			layout: f,
			barSettings: t.value,
			pos: c,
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
	} : void 0), C = a(() => o.value === "vertical" || o.value === "horizontal"), w = T("v-charts-bar"), E = c([]), D = c([]);
	return Fe({
		clipPathId: w,
		layout: o,
		props: e,
		data: b,
		shapeSlot: n,
		activeBarSlot: r,
		cellProps: E,
		band: x,
		drawn: D
	}), {
		shouldRender: C,
		needClip: s,
		clipPathId: w,
		barData: b,
		cellProps: E,
		drawn: D
	};
}
// packages/ui-vue/node_modules/vccs/dist/es/cartesian/bar/components/BarBackground.mjs
var Re = /* @__PURE__ */ p({
	name: "BarBackground",
	inheritAttrs: !1,
	setup(t, { attrs: n }) {
		let { props: r, data: i } = Ie();
		return () => {
			let t = i.value, n = r.background;
			return !n || !t ? null : e(s, null, [t.map((t, r) => {
				let { value: i, background: a, tooltipPosition: o, ...s } = t;
				if (!a) return null;
				let c = typeof n == "object" ? n : {}, l = {
					option: n,
					...s,
					fill: "var(--v-charts-muted, #eee)",
					...a,
					...c
				};
				return e(V, { key: `background-bar-${r}` }, { default: () => [e(C, l, null)] });
			})]);
		};
	}
});
// packages/ui-vue/node_modules/vccs/dist/es/utils/data-utils.mjs
function Z(e, t, n) {
	return e === t ? t : I(e) && I(t) ? e + n * (t - e) : t;
}
// packages/ui-vue/node_modules/vccs/dist/es/cartesian/bar/components/BarRectangles.mjs
var ze = /* @__PURE__ */ p({
	name: "BarRectangles",
	inheritAttrs: !1,
	setup() {
		let t = q.use(), n = S().tooltip, r = y();
		if (!r) throw Error("vccs: Bar requires its tooltip entry.");
		let i = n.activeIndexFor(r), { props: s, data: c, layout: l, shapeSlot: u, activeBarSlot: d, cellProps: f, band: p, drawn: m } = Ie(), h = S(), g = a(() => l.value === "vertical" ? h.axis("yAxis", s.yAxisId).settings.value : h.axis("xAxis", s.xAxisId).settings.value), _ = (e) => {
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
		}, b = ({ previous: e, next: t }) => {
			let n = e?.band && e.band.start + e.band.size, r = t?.band?.start;
			return n == null ? r : r == null ? n : (n + r) / 2;
		}, x = !1, w = ({ bar: e, band: t }) => {
			if (!x || !t || s.stackId != null) return;
			let [n, r] = l.value === "vertical" ? [e.y ?? 0, e.height ?? 0] : [e.x ?? 0, e.width ?? 0];
			return n + r / 2 < t.start + t.size / 2 ? t.start : t.start + t.size;
		}, T = (e, t) => {
			let { bar: n, index: r } = e, i = b(t) ?? w(e);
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
		}, { items: E } = Y(() => s.hide ? [] : c.value?.map((e, t) => ({
			bar: e,
			index: t,
			band: _(e)
		})), {
			key: ({ bar: e, index: t }) => {
				let n = g.value?.dataKey, r = n == null ? void 0 : B(e.payload, n);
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
			enterFrom: T,
			exitTo: T,
			connected: !0,
			isActive: () => s.isAnimationActive !== !1,
			transition: () => s.transition,
			onStart: () => {
				x = !0, t("animation-start");
			},
			onEnd: () => t("animation-end")
		});
		o(E, (e) => {
			m.value = e.map(({ key: e, value: t }) => ({
				...t,
				key: e
			}));
		}, {
			immediate: !0,
			flush: "sync"
		});
		let D = (e, t, i) => {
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
		}, O = X((e) => E.value[e]?.value, {
			click: ({ bar: e, index: n }, r, i) => {
				D("click", e, n), t("click", e, n, i);
			},
			mouseenter: ({ bar: e, index: n }, r, i) => {
				D("hover", e, n), t("mouseenter", e, n, i);
			},
			mouseleave: ({ bar: e, index: r }, i, a) => {
				n.clear("hover", "item"), t("mouseleave", e, r, a);
			}
		});
		return () => {
			let t = ie(s, !1);
			delete t?.class;
			let n = u || d ? void 0 : P(t), r = s.activeBar !== !1 || s.activeIndex != null || !!d;
			return e("g", O, [E.value.map(({ key: a, value: { bar: o, index: c, opacity: l }, phase: p }, m) => {
				let h = p !== "exit" && r && c === i.value, g = h && typeof s.activeBar == "object" ? s.activeBar : {}, _ = B(o.payload, "fill"), v = h && d ? d : u, y;
				if (n) y = F({
					...n,
					..._ ? { fill: _ } : {},
					...P(f.value?.[c]),
					...P(g)
				}, o.x, o.y, o.width, o.height, g.radius ?? s.radius);
				else {
					let n = {
						...t,
						..._ ? { fill: _ } : {},
						...o,
						...f.value?.[c] ?? {},
						...g,
						isActive: h,
						index: c,
						dataKey: s.dataKey
					}, { x: r, y: i, width: a, height: l } = n, u = v && typeof r == "number" && typeof i == "number" && typeof a == "number" && typeof l == "number" && Number.isFinite(r) && Number.isFinite(i) && Number.isFinite(a) && Number.isFinite(l) && a !== 0 && l !== 0 ? {
						...n,
						x: r,
						y: i,
						width: a,
						height: l,
						fill: typeof n.fill == "string" ? n.fill : void 0
					} : void 0;
					y = v ? u ? v(u) : null : e(C, n, null);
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
}), Be = Symbol("v-charts-error-bar-context");
function Q(e) {
	return h(Be, e), e;
}
var Ve = Symbol("v-charts-error-bar-registry");
function He(e) {
	return h(Ve, e), e;
}
function Ue() {
	let e = c([]);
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
	for (let n of e) n.type === we ? t.push(n.props ?? {}) : n.type === s && Array.isArray(n.children) && t.push(...We(n.children));
	return t;
}
function Ge(e) {
	let t = [];
	for (let n of e) n.type !== we && (n.type === s && Array.isArray(n.children) ? t.push(...Ge(n.children)) : t.push(n));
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
		errorVal: B("payload" in e ? e.payload ?? e : e, t)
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
	setup(r, { slots: i }) {
		let o = r.item, c = r.svgAttrs, l = r.data, { shouldRender: d, needClip: f, clipPathId: h, barData: g, cellProps: _, drawn: v } = Le(n({
			...t(o),
			data: l
		}), r.settings, i.shape, i.activeBar), y = q.use();
		ye(o, "bar", l, () => g.value?.map((e) => e.tooltipPosition), {
			index: () => o.activeIndex,
			request: (e) => y("update:activeIndex", e)
		});
		let b = O().layout;
		Q({
			data: g,
			get xAxisId() {
				return o.xAxisId ?? "xAxis-0";
			},
			get yAxisId() {
				return o.yAxisId ?? "yAxis-0";
			},
			dataPointFormatter: qe,
			errorBarOffset: a(() => {
				let e = g.value?.[0];
				return e == null || e.height == null || e.width == null ? 0 : b.value === "vertical" ? e.height / 2 : e.width / 2;
			})
		});
		let x = a(() => v.value.map(({ bar: e, index: t, opacity: n, key: r }) => {
			let i = fe({
				cell: _.value[t],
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
		ce(x);
		let S = () => {
			if (!d.value) return null;
			let t = f.value;
			return e(s, null, [
				t && e("defs", null, [e(de, {
					clipPathId: h,
					xAxisId: o.xAxisId,
					yAxisId: o.yAxisId
				}, null)]),
				e(V, {
					class: "v-charts-bar-rectangles",
					"clip-path": t ? `url(#clipPath-${h})` : void 0
				}, { default: () => [o.background && !o.hide && e(Re, null, null), e(ze, null, null)] }),
				(o.label || i.label) && e(W, m(typeof o.label == "object" ? o.label : {}, { data: x.value }), { label: i.label })
			]);
		}, C = R(/* @__PURE__ */ p({
			name: "BarGeometry",
			setup: () => S
		})), w = te(), T = ee("graphical");
		return () => {
			if (!d.value) return null;
			let t = i.default?.() ?? [], n = We(t);
			return Ke(_, n), w(e(V, m(c, {
				"data-slot": "series",
				class: ["v-charts-bar", o.class]
			}), { default: () => [u(C), o.hide ? null : n.length > 0 ? Ge(t) : t] }), T);
		};
	}
}), Ye = /* @__PURE__ */ H(/* @__PURE__ */ p({
	name: "Bar",
	emits: q.emits,
	props: Te,
	inheritAttrs: !1,
	slots: Object,
	setup(e, { attrs: t, slots: n, emit: r }) {
		let i = U(e, ["fill"]);
		q.provide(r);
		let a = Ue();
		He(a);
		let { data: o, settings: s } = J(i, "bar", {
			skipTooltip: !0,
			errorBars: a.errorBars
		});
		return () => u(Je, {
			item: i,
			svgAttrs: t,
			data: o,
			settings: s
		}, n);
	}
}));
// packages/ui-vue/node_modules/vccs/dist/es/core/scatter.mjs
function Xe({ displayedData: e, xAxis: t, yAxis: n, zAxis: r, scatterSettings: i, xAxisTicks: a, yAxisTicks: o }) {
	let s = z(t.dataKey) ? i.dataKey : t.dataKey, c = z(n.dataKey) ? i.dataKey : n.dataKey, l = r && r.dataKey, u = r ? r.range : D.range, d = u && u[0], f = t.scale.bandwidth ? t.scale.bandwidth() : 0, p = n.scale.bandwidth ? n.scale.bandwidth() : 0;
	return e.map((e, u) => {
		let m = e, h = N(m, s), g = N(m, c), _ = !z(l) && N(m, l) || "-", v = [{
			name: z(t.dataKey) ? i.name : t.name || x(void 0, t.dataKey),
			unit: t.unit || "",
			value: h,
			payload: m,
			dataKey: s,
			type: i.tooltipType
		}, {
			name: z(n.dataKey) ? i.name : n.name || x(void 0, n.dataKey),
			unit: n.unit || "",
			value: g,
			payload: m,
			dataKey: c,
			type: i.tooltipType
		}];
		_ !== "-" && r != null && v.push({
			name: r.name || x(void 0, r.dataKey),
			unit: r.unit || "",
			value: _,
			payload: m,
			dataKey: l,
			type: i.tooltipType
		});
		let y = oe({
			axis: t,
			ticks: a,
			bandSize: f,
			entry: m,
			index: u,
			dataKey: s
		}), b = oe({
			axis: n,
			ticks: o,
			bandSize: p,
			entry: m,
			index: u,
			dataKey: c
		}), S = ne(_), C = S != null && r != null ? r.scale(S) : d, w = C == null ? 0 : Math.sqrt(Math.max(C, 0) / Math.PI);
		return {
			...Object(m),
			cx: y ?? void 0,
			cy: b ?? void 0,
			x: y == null ? void 0 : y - w,
			y: b == null ? void 0 : b - w,
			width: 2 * w,
			height: 2 * w,
			size: C,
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
	let t = S(), n = a(() => ({
		data: e.data,
		dataKey: e.dataKey,
		tooltipType: e.tooltipType,
		name: x(e.name, e.dataKey)
	})), r = a(() => t.axis("xAxis", e.xAxisId ?? 0)), i = a(() => t.axis("yAxis", e.yAxisId ?? 0)), o = a(() => t.axis("zAxis", e.zAxisId ?? 0)), s = a(() => {
		let a = r.value.withScale.value, s = i.value.withScale.value, c = r.value.graphicalTicks.value, l = i.value.graphicalTicks.value, u = t.dataRange.displayedData(e);
		if (a && s && c?.length && l?.length && u) return Xe({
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
	class: j
}, $ = (e, t) => (n) => e + (t - e) * n, et = (e, t, n) => {
	if (typeof e != "object" || !e || !("cx" in e) || !("cy" in e) || !("node" in e) || e.cx !== void 0 && typeof e.cx != "number" || e.cy !== void 0 && typeof e.cy != "number" || e.node == null || typeof e.node != "object") throw Error("vccs: ErrorBar requires Scatter geometry.");
	let r = e.node, i = n === "x" ? "x" in r ? r.x : void 0 : "y" in r ? r.y : void 0;
	return {
		x: e.cx,
		y: e.cy,
		value: Number(i),
		errorVal: B("payload" in e ? e.payload : void 0, t)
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
	setup(r, { slots: i }) {
		let o = S(), c = K.use(), l = r.item, d = r.svgAttrs, f = r.data, { shouldRender: h, points: g } = Ze(n({
			...t(l),
			data: f
		})), y = o.tooltip, b = a(() => ({
			dataDefinedOnItem: g.value?.map((e) => e.tooltipPayload),
			positions: g.value?.map((e) => e.tooltipPosition),
			settings: {
				stroke: d.stroke,
				strokeWidth: d["stroke-width"],
				fill: l.fill,
				dataKey: l.dataKey,
				nameKey: void 0,
				name: x(l.name, l.dataKey),
				hide: l.hide,
				type: l.tooltipType,
				color: pe("scatter", l),
				unit: ""
			}
		}));
		y.entries.register(b);
		let C = y.activeIndexFor(b);
		Q({
			data: g,
			get xAxisId() {
				return l.xAxisId;
			},
			get yAxisId() {
				return l.yAxisId;
			},
			dataPointFormatter: et,
			errorBarOffset: a(() => 0)
		});
		let w = () => {
			let e = xe(() => c("animation-start"), () => c("animation-end"));
			return Y(() => g.value, {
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
				isActive: () => l.isAnimationActive !== !1,
				transition: () => l.transition,
				...e
			});
		}, T = (e, t) => {
			y.activate("hover", {
				configuration: b.value,
				index: t,
				coordinate: e.tooltipPosition
			});
		}, E = () => {
			y.clear("hover", "item");
		}, D = [], O = X((e) => D[e], {
			click: (e, t, n) => {
				y.activate("click", {
					type: "item",
					configuration: b.value,
					index: t,
					coordinate: e.tooltipPosition
				}), c("click", e, t, n);
			},
			mouseenter: (e, t, n) => {
				T(e, t), c("mouseenter", e, t, n);
			},
			mouseleave: (e, t, n) => {
				E(), c("mouseleave", e, t, n);
			}
		});
		function k(e) {
			let t = Se(e), n = t == null ? void 0 : D[t];
			n && t !== void 0 && (e.stopPropagation(), T(n, t));
		}
		let A = (t, n) => {
			D = t;
			let r = C.value;
			return t.map((t, a) => {
				if (t.cx == null || t.cy == null) return null;
				let o = r === a, s = {
					...n,
					...l.fill == null ? {} : { fill: l.fill },
					cx: t.cx,
					cy: t.cy,
					size: o ? (t.size ?? 64) * 1.6 : t.size,
					type: l.shape,
					...o ? {
						stroke: "var(--v-charts-background, #fff)",
						"stroke-width": 2
					} : {}
				};
				return e("g", {
					key: a,
					class: "v-charts-scatter-symbol",
					"data-v-charts-item-index": a
				}, [i.shape ? i.shape({
					...t,
					index: a,
					isActive: o
				}) : v(s)]);
			});
		}, j = (t, n) => {
			if (!l.line) return null;
			let r;
			if (l.lineType === "joint") r = t.map((e) => ({
				x: e.cx ?? 0,
				y: e.cy ?? 0
			}));
			else {
				let { xmin: e, xmax: n, a: i, b: a } = Qe(t);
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
				stroke: n.stroke ?? l.fill,
				...typeof l.line == "object" ? l.line : {},
				points: r
			};
			return e(V, {
				class: "v-charts-scatter-line",
				style: { pointerEvents: "none" }
			}, { default: () => [e(_, m(i, { type: l.lineJointType }), null)] });
		}, M = (t) => {
			if (!h.value) return null;
			let n = t.items.value.map((e) => e.value), r = e(s, null, [j(n, d), A(n, d)]);
			return e(s, null, [r, l.label && (() => {
				let n = t.items.value.map((e) => {
					let t = e.value, n = ge(e);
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
				return e(W, m(typeof l.label == "object" ? l.label : {}, { data: n }), null);
			})()]);
		}, N = R(/* @__PURE__ */ p({
			name: "ScatterGeometry",
			setup: () => {
				let e = w();
				return () => M(e);
			}
		})), P = te(), F = ee("graphical");
		return () => l.hide ? null : P(e(V, m({
			"data-slot": "series",
			class: ["v-charts-scatter", l.class]
		}, O, { onMousemove: k }), { default: () => [i.default?.(), u(N)] }), F);
	}
}), nt = /* @__PURE__ */ H(/* @__PURE__ */ p({
	name: "Scatter",
	emits: K.emits,
	props: $e,
	inheritAttrs: !1,
	slots: Object,
	setup(e, { attrs: t, slots: n, emit: r }) {
		let i = U(e, ["fill"]);
		K.provide(r);
		let a = Ue();
		He(a);
		let { data: o } = J(i, "scatter", {
			skipTooltip: !0,
			errorBars: a.errorBars
		});
		return () => u(tt, {
			item: i,
			svgAttrs: t,
			data: o
		}, n);
	}
})), rt = ve({
	chartName: "ComposedChart",
	title: "Chart",
	categoryScale: "auto",
	series: ["line", "area"],
	defaultTooltipEventType: "axis",
	validateTooltipEventTypes: ["axis"]
}), it = /* @__PURE__ */ H(p({
	...rt,
	props: he,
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
		], a = {
			fact: {
				label: "Факт",
				color: "var(--chart-1)"
			},
			plan: {
				label: "План",
				color: "var(--foreground)"
			}
		}, o = [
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
		], s = ae(500), c = (e) => `${e} шт`;
		return (t, u) => (l(), i(f(A), {
			title: "Выпуск по дням",
			description: "Текущая неделя, шт",
			data: n,
			columns: o,
			class: "mgc:w-full"
		}, {
			default: r(() => [e(f(w), {
				config: a,
				class: "mgc:aspect-auto mgc:h-64 mgc:w-full"
			}, {
				default: r(() => [e(f(it), {
					data: n,
					margin: {
						top: 8,
						right: 8,
						bottom: 0,
						left: 0
					}
				}, {
					default: r(() => [
						e(f(_e), { vertical: !1 }),
						e(f(le), {
							"data-key": "day",
							"tick-line": !1,
							"axis-line": !1
						}),
						e(f(me), {
							"tick-line": !1,
							"axis-line": !1,
							width: 40,
							ticks: f(s),
							domain: [0, f(s)[f(s).length - 1]]
						}, null, 8, ["ticks", "domain"]),
						e(f(M), { "value-formatter": c }),
						e(f(g)),
						e(f(Ye), {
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
						e(f(nt), {
							"data-key": "plan",
							fill: "var(--color-plan)"
						}, {
							shape: r(({ cx: t, cy: n }) => [e(f(b), {
								cx: t,
								cy: n,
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
