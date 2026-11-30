import { $ as e, Ft as t, J as n, K as r, Qt as i, V as a, Wt as o, Yt as s, bt as c, en as l, it as u, jt as d, ot as f, tt as p, ut as m, xt as h } from "./PopperRoot-DIwaw-Cj.js";
import { $ as g, Aa as _, Ba as v, Go as y, Ha as b, Ho as x, Na as S, Pa as C, Q as w, Ta as T, Ua as E, Uo as D, Va as O, Vo as ee, Wa as te, Z as k, Zo as A, aa as j, et as M, fa as N, ka as ne, lo as re, oo as ie, pa as ae, qo as P, so as oe, to as se, ua as ce, xa as F, zr as le } from "./isolated-S2RZvPgx.js";
import { C as ue, D as de, F as I, I as L, L as R, M as z, N as B, P as fe, S as V, a as pe, b as me, c as he, d as ge, f as _e, i as ve, j as H, k as U, l as W, n as ye, p as be, r as xe, t as Se, u as Ce, v as G, x as we, y as Te } from "./chartRoot-DnV-sqM_.js";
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
		if (P(e)) return e;
		let i = P(n) || y(n);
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
		let v = u, y, x, S, C, w, T;
		if (l) y = de(l[m], h);
		else {
			let e = b(v, t);
			y = Array.isArray(e) ? e : [g, e];
		}
		let E = ke(n ?? J, J)(y[1], m);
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
			if (w = re(n) ? 0 : n, T = {
				x,
				y: d.top,
				width: C,
				height: d.height
			}, Math.abs(E) > 0 && Math.abs(w) < Math.abs(E)) {
				let e = O(w || E) * (Math.abs(E) - Math.abs(w));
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
			}), C = t - e, w = f, T = {
				x: d.left,
				y: S,
				width: d.width,
				height: w
			}, Math.abs(E) > 0 && Math.abs(C) < Math.abs(E)) {
				let e = O(C || E) * (Math.abs(E) - Math.abs(C));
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
function Y(e, t, n) {
	let r = n ?? e;
	return y(r) ? void 0 : v(r, t, 0);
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
	let o = v(e, n, 0, !0), s, c = [];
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
		let e = v(t, n, 0, !0);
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
	return h(X, e), e;
}
function Ie(e) {
	let t = f(X, e);
	if (t === void 0) throw Error("vccs: useBarContext requires its provider.");
	return t;
}
function Le(e, t, n, i) {
	let a = F(), o = C().layout, { needClip: c } = me(() => e.xAxisId, () => e.yAxisId), l = r(() => a.axis("xAxis", e.xAxisId)), u = r(() => a.axis("yAxis", e.yAxisId)), d = r(() => o.value === "horizontal" ? l.value : u.value), f = r(() => o.value === "horizontal" ? u.value : l.value), p = r(() => a.items.cartesian.entries.value.filter((t) => t.type === "bar" && !t.hide && (o.value === "horizontal" ? S(t.xAxisId, e.xAxisId) : S(t.yAxisId, e.yAxisId)))), m = r(() => je(p.value, a.options.value.barSize, o.value === "horizontal" ? d.value.size.value.width : d.value.size.value.height)), h = r(() => d.value.bandSize.value), g = r(() => d.value.barBandSize.value ?? e.maxBarSize ?? a.options.value.maxBarSize ?? 0), _ = r(() => Ne(m.value, a.options.value.maxBarSize, a.options.value.barGap, a.options.value.barCategoryGap, g.value, h.value, e.maxBarSize)), v = r(() => _.value?.find((n) => n.stackId === t.value.stackId && n.dataKeys.includes(e.dataKey))?.position), y = r(() => Pe(f.value.stackGroups.value, t.value)), b = r(() => {
		let n = l.value.withScale.value, r = u.value.withScale.value, i = l.value.graphicalTicks.value, s = u.value.graphicalTicks.value, c = v.value, d = a.dataRange.displayedData(e), f = o.value;
		if (c && n && r && i && s && d && (f === "horizontal" || f === "vertical")) return Ae({
			layout: f,
			barSettings: t.value,
			pos: c,
			bandSize: h.value,
			xAxis: n,
			yAxis: r,
			xAxisTicks: i,
			yAxisTicks: s,
			stackedData: y.value,
			displayedData: d,
			offset: a.offset.value
		});
	}), x = r(() => v.value && h.value ? {
		offset: v.value.offset,
		size: h.value
	} : void 0), w = r(() => o.value === "vertical" || o.value === "horizontal"), T = ie("v-charts-bar"), E = s([]), D = s([]);
	return Fe({
		clipPathId: T,
		layout: o,
		props: e,
		data: b,
		shapeSlot: n,
		activeBarSlot: i,
		cellProps: E,
		band: x,
		drawn: D
	}), {
		shouldRender: w,
		needClip: c,
		clipPathId: T,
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
			return !n || !t ? null : e(a, null, [t.map((t, r) => {
				let { value: i, background: a, tooltipPosition: o, ...s } = t;
				if (!a) return null;
				let c = typeof n == "object" ? n : {}, l = {
					option: n,
					...s,
					fill: "var(--v-charts-muted, #eee)",
					...a,
					...c
				};
				return e(L, { key: `background-bar-${r}` }, { default: () => [e(N, l, null)] });
			})]);
		};
	}
});
// packages/ui-vue/node_modules/vccs/dist/es/utils/data-utils.mjs
function Z(e, t, n) {
	return e === t ? t : P(e) && P(t) ? e + n * (t - e) : t;
}
// packages/ui-vue/node_modules/vccs/dist/es/cartesian/bar/components/BarRectangles.mjs
var ze = /* @__PURE__ */ p({
	name: "BarRectangles",
	inheritAttrs: !1,
	setup() {
		let t = U.use(), n = F().tooltip, i = ne();
		if (!i) throw Error("vccs: Bar requires its tooltip entry.");
		let a = n.activeIndexFor(i), { props: o, data: s, layout: c, shapeSlot: l, activeBarSlot: u, cellProps: f, band: p, drawn: m } = Ie(), h = F(), g = r(() => c.value === "vertical" ? h.axis("yAxis", o.yAxisId).settings.value : h.axis("xAxis", o.xAxisId).settings.value), _ = (e) => {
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
		}, y = ({ previous: e, next: t }) => {
			let n = e?.band && e.band.start + e.band.size, r = t?.band?.start;
			return n == null ? r : r == null ? n : (n + r) / 2;
		}, b = !1, S = ({ bar: e, band: t }) => {
			if (!b || !t || o.stackId != null) return;
			let [n, r] = c.value === "vertical" ? [e.y ?? 0, e.height ?? 0] : [e.x ?? 0, e.width ?? 0];
			return n + r / 2 < t.start + t.size / 2 ? t.start : t.start + t.size;
		}, C = (e, t) => {
			let { bar: n, index: r } = e, i = y(t) ?? S(e);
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
		}, { items: w } = G(() => o.hide ? [] : s.value?.map((e, t) => ({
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
				b = !0, t("animation-start");
			},
			onEnd: () => t("animation-end")
		});
		d(w, (e) => {
			m.value = e.map(({ key: e, value: t }) => ({
				...t,
				key: e
			}));
		}, {
			immediate: !0,
			flush: "sync"
		});
		let T = (e, t, r) => {
			let a = {
				configuration: i.value,
				index: r,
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
		}, E = K((e) => w.value[e]?.value, {
			click: ({ bar: e, index: n }, r, i) => {
				T("click", e, n), t("click", e, n, i);
			},
			mouseenter: ({ bar: e, index: n }, r, i) => {
				T("hover", e, n), t("mouseenter", e, n, i);
			},
			mouseleave: ({ bar: e, index: r }, i, a) => {
				n.clear("hover", "item"), t("mouseleave", e, r, a);
			}
		});
		return () => {
			let t = ee(o, !1);
			delete t?.class;
			let n = l || u ? void 0 : x(t), r = o.activeBar !== !1 || o.activeIndex != null || !!u;
			return e("g", E, [w.value.map(({ key: i, value: { bar: s, index: c, opacity: d }, phase: p }, m) => {
				let h = p !== "exit" && r && c === a.value, g = h && typeof o.activeBar == "object" ? o.activeBar : {}, _ = I(s.payload, "fill"), v = h && u ? u : l, y;
				if (n) y = ae({
					...n,
					..._ ? { fill: _ } : {},
					...x(f.value?.[c]),
					...x(g)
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
					y = v ? u ? v(u) : null : e(N, n, null);
				}
				return e("g", {
					key: i,
					class: "v-charts-layer v-charts-bar-rectangle",
					"data-v-charts-item-index": m,
					opacity: d != null && d < 1 ? d : void 0
				}, [y]);
			})]);
		};
	}
}), Be = Symbol("v-charts-error-bar-context");
function Ve(e) {
	return h(Be, e), e;
}
var He = Symbol("v-charts-error-bar-registry");
function Ue(e) {
	return h(He, e), e;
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
	for (let n of e) n.type === q ? t.push(n.props ?? {}) : n.type === a && Array.isArray(n.children) && t.push(...Ge(n.children));
	return t;
}
function Q(e) {
	let t = [];
	for (let n of e) n.type !== q && (n.type === a && Array.isArray(n.children) ? t.push(...Q(n.children)) : t.push(n));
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
	setup(t, { slots: n }) {
		let s = t.item, c = t.svgAttrs, l = t.data, { shouldRender: d, needClip: f, clipPathId: h, barData: g, cellProps: _, drawn: v } = Le(o({
			...i(s),
			data: l
		}), t.settings, n.shape, n.activeBar), y = U.use();
		Ce(s, "bar", l, () => g.value?.map((e) => e.tooltipPosition), {
			index: () => s.activeIndex,
			request: (e) => y("update:activeIndex", e)
		});
		let b = C().layout;
		Ve({
			data: g,
			get xAxisId() {
				return s.xAxisId ?? "xAxis-0";
			},
			get yAxisId() {
				return s.yAxisId ?? "yAxis-0";
			},
			dataPointFormatter: qe,
			errorBarOffset: r(() => {
				let e = g.value?.[0];
				return e == null || e.height == null || e.width == null ? 0 : b.value === "vertical" ? e.height / 2 : e.width / 2;
			})
		});
		let x = r(() => v.value.map(({ bar: e, index: t, opacity: n, key: r }) => {
			let i = ge({
				cell: _.value[t],
				row: e.payload,
				seriesFill: s.fill,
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
		fe(x);
		let S = () => {
			if (!d.value) return null;
			let t = f.value;
			return e(a, null, [
				t && e("defs", null, [e(he, {
					clipPathId: h,
					xAxisId: s.xAxisId,
					yAxisId: s.yAxisId
				}, null)]),
				e(L, {
					class: "v-charts-bar-rectangles",
					"clip-path": t ? `url(#clipPath-${h})` : void 0
				}, { default: () => [s.background && !s.hide && e(Re, null, null), e(ze, null, null)] }),
				(s.label || n.label) && e(B, m(typeof s.label == "object" ? s.label : {}, { data: x.value }), { label: n.label })
			]);
		}, w = te(/* @__PURE__ */ p({
			name: "BarGeometry",
			setup: () => S
		})), T = E(), D = se("graphical");
		return () => {
			if (!d.value) return null;
			let t = n.default?.() ?? [], r = Ge(t);
			return Ke(_, r), T(e(L, m(c, {
				"data-slot": "series",
				class: ["v-charts-bar", s.class]
			}), { default: () => [u(w), s.hide ? null : r.length > 0 ? Q(t) : t] }), D);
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
	let s = y(t.dataKey) ? i.dataKey : t.dataKey, c = y(n.dataKey) ? i.dataKey : n.dataKey, l = r && r.dataKey, u = r ? r.range : T.range, d = u && u[0], f = t.scale.bandwidth ? t.scale.bandwidth() : 0, p = n.scale.bandwidth ? n.scale.bandwidth() : 0;
	return e.map((e, u) => {
		let m = e, h = b(m, s), g = b(m, c), v = !y(l) && b(m, l) || "-", x = [{
			name: y(t.dataKey) ? i.name : t.name || _(void 0, t.dataKey),
			unit: t.unit || "",
			value: h,
			payload: m,
			dataKey: s,
			type: i.tooltipType
		}, {
			name: y(n.dataKey) ? i.name : n.name || _(void 0, n.dataKey),
			unit: n.unit || "",
			value: g,
			payload: m,
			dataKey: c,
			type: i.tooltipType
		}];
		v !== "-" && r != null && x.push({
			name: r.name || _(void 0, r.dataKey),
			unit: r.unit || "",
			value: v,
			payload: m,
			dataKey: l,
			type: i.tooltipType
		});
		let S = ue({
			axis: t,
			ticks: a,
			bandSize: f,
			entry: m,
			index: u,
			dataKey: s
		}), C = ue({
			axis: n,
			ticks: o,
			bandSize: p,
			entry: m,
			index: u,
			dataKey: c
		}), w = A(v), T = w != null && r != null ? r.scale(w) : d, E = T == null ? 0 : Math.sqrt(Math.max(T, 0) / Math.PI);
		return {
			...Object(m),
			cx: S ?? void 0,
			cy: C ?? void 0,
			x: S == null ? void 0 : S - E,
			y: C == null ? void 0 : C - E,
			width: 2 * E,
			height: 2 * E,
			size: T,
			node: {
				x: h,
				y: g,
				z: v
			},
			tooltipPayload: x,
			tooltipPosition: S == null || C == null ? void 0 : {
				x: S,
				y: C
			},
			payload: m
		};
	});
}
// packages/ui-vue/node_modules/vccs/dist/es/cartesian/scatter/hooks/useScatter.mjs
function Ze(e) {
	let t = F(), n = r(() => ({
		data: e.data,
		dataKey: e.dataKey,
		tooltipType: e.tooltipType,
		name: _(e.name, e.dataKey)
	})), i = r(() => t.axis("xAxis", e.xAxisId ?? 0)), a = r(() => t.axis("yAxis", e.yAxisId ?? 0)), o = r(() => t.axis("zAxis", e.zAxisId ?? 0)), s = r(() => {
		let r = i.value.withScale.value, s = a.value.withScale.value, c = i.value.graphicalTicks.value, l = a.value.graphicalTicks.value, u = t.dataRange.displayedData(e);
		if (r && s && c?.length && l?.length && u) return Xe({
			displayedData: u,
			xAxis: r,
			yAxis: s,
			zAxis: o.value.withScale.value,
			scatterSettings: n.value,
			xAxisTicks: c,
			yAxisTicks: l
		});
	});
	return {
		shouldRender: r(() => !e.hide && s.value != null && s.value.length > 0),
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
	setup(t, { slots: n }) {
		let s = F(), c = H.use(), l = t.item, d = t.svgAttrs, f = t.data, { shouldRender: h, points: g } = Ze(o({
			...i(l),
			data: f
		})), v = s.tooltip, y = r(() => ({
			dataDefinedOnItem: g.value?.map((e) => e.tooltipPayload),
			positions: g.value?.map((e) => e.tooltipPosition),
			settings: {
				stroke: d.stroke,
				strokeWidth: d["stroke-width"],
				fill: l.fill,
				dataKey: l.dataKey,
				nameKey: void 0,
				name: _(l.name, l.dataKey),
				hide: l.hide,
				type: l.tooltipType,
				color: _e("scatter", l),
				unit: ""
			}
		}));
		v.entries.register(y);
		let b = v.activeIndexFor(y);
		Ve({
			data: g,
			get xAxisId() {
				return l.xAxisId;
			},
			get yAxisId() {
				return l.yAxisId;
			},
			dataPointFormatter: et,
			errorBarOffset: r(() => 0)
		});
		let x = () => {
			let e = Te(() => c("animation-start"), () => c("animation-end"));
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
				isActive: () => l.isAnimationActive !== !1,
				transition: () => l.transition,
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
		}, w = [], T = K((e) => w[e], {
			click: (e, t, n) => {
				v.activate("click", {
					type: "item",
					configuration: y.value,
					index: t,
					coordinate: e.tooltipPosition
				}), c("click", e, t, n);
			},
			mouseenter: (e, t, n) => {
				S(e, t), c("mouseenter", e, t, n);
			},
			mouseleave: (e, t, n) => {
				C(), c("mouseleave", e, t, n);
			}
		});
		function D(e) {
			let t = Ee(e), n = t == null ? void 0 : w[t];
			n && t !== void 0 && (e.stopPropagation(), S(n, t));
		}
		let O = (t, r) => {
			w = t;
			let i = b.value;
			return t.map((t, a) => {
				if (t.cx == null || t.cy == null) return null;
				let o = i === a, s = {
					...r,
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
				}, [n.shape ? n.shape({
					...t,
					index: a,
					isActive: o
				}) : ce(s)]);
			});
		}, ee = (t, n) => {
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
			return e(L, {
				class: "v-charts-scatter-line",
				style: { pointerEvents: "none" }
			}, { default: () => [e(oe, m(i, { type: l.lineJointType }), null)] });
		}, k = (t) => {
			if (!h.value) return null;
			let n = t.items.value.map((e) => e.value), r = e(a, null, [ee(n, d), O(n, d)]);
			return e(a, null, [r, l.label && (() => {
				let n = t.items.value.map((e) => {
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
				return e(B, m(typeof l.label == "object" ? l.label : {}, { data: n }), null);
			})()]);
		}, A = te(/* @__PURE__ */ p({
			name: "ScatterGeometry",
			setup: () => {
				let e = x();
				return () => k(e);
			}
		})), j = E(), M = se("graphical");
		return () => l.hide ? null : j(e(L, m({
			"data-slot": "series",
			class: ["v-charts-scatter", l.class]
		}, T, { onMousemove: D }), { default: () => [n.default?.(), u(A)] }), M);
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
		return () => u(tt, {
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
	setup(r) {
		let i = [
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
		], s = j(500), u = (e) => `${e} шт`;
		return (r, d) => (c(), n(l(k), {
			title: "Выпуск по дням",
			description: "Текущая неделя, шт",
			data: i,
			columns: o,
			class: "mgc:w-full"
		}, {
			default: t(() => [e(l(w), {
				config: a,
				class: "mgc:aspect-auto mgc:h-64 mgc:w-full"
			}, {
				default: t(() => [e(l(it), {
					data: i,
					margin: {
						top: 8,
						right: 8,
						bottom: 0,
						left: 0
					}
				}, {
					default: t(() => [
						e(l(xe), { vertical: !1 }),
						e(l(pe), {
							"data-key": "day",
							"tick-line": !1,
							"axis-line": !1
						}),
						e(l(ve), {
							"tick-line": !1,
							"axis-line": !1,
							width: 40,
							ticks: l(s),
							domain: [0, l(s)[l(s).length - 1]]
						}, null, 8, ["ticks", "domain"]),
						e(l(M), { "value-formatter": u }),
						e(l(g)),
						e(l(Ye), {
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
						e(l(nt), {
							"data-key": "plan",
							fill: "var(--color-plan)"
						}, {
							shape: t(({ cx: t, cy: n }) => [e(l(le), {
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
