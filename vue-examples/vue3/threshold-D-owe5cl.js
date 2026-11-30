import { $ as e, Ft as t, J as n, K as r, Qt as i, V as a, Wt as o, bt as s, en as c, it as l, ot as u, tt as d, ut as f, xt as p } from "./PopperRoot-DIwaw-Cj.js";
import { C as m, E as h, F as g, I as _, L as v, M as y, N as ee, O as b, T as x, _ as S, a as C, b as w, c as T, f as E, g as D, h as O, i as k, l as A, n as j, o as M, p as te, r as ne, s as re, t as ie, w as ae } from "./chartRoot-DnV-sqM_.js";
import { a as N, i as oe, n as se, o as ce, r as P, t as F } from "./ActivePoints-CIX3IC1A.js";
import { Ha as I, Ji as L, Ko as R, Pa as z, Q as B, Ua as V, Uo as H, Wa as U, Xo as W, Zo as G, co as le, et as ue, ga as de, oo as fe, qo as pe, ro as me, so as K, to as he, xa as q } from "./isolated-S2RZvPgx.js";
// packages/ui-vue/node_modules/vccs/dist/es/cartesian/area/type.mjs
var ge = {
	type: le.type,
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
	class: H
};
// packages/ui-vue/node_modules/vccs/dist/es/core/area.mjs
function _e(e, t, n, r, i) {
	let a = n ?? t;
	if (pe(a)) return a;
	let o = e === "horizontal" ? i : r, s = o.scale.domain();
	if (o.type === "number") {
		let e = Math.max(s[0], s[1]), t = Math.min(s[0], s[1]);
		return a === "dataMin" ? t : a === "dataMax" || e < 0 ? e : Math.max(Math.min(s[0], s[1]), 0);
	}
	return a === "dataMin" ? s[0] : a === "dataMax" ? s[1] : s[0];
}
function ve({ areaSettings: { connectNulls: e, baseValue: t, dataKey: n }, stackedData: r, layout: i, chartBaseValue: a, xAxis: o, yAxis: s, displayedData: c, dataStartIndex: l, xAxisTicks: u, yAxisTicks: d, bandSize: f }) {
	let p = r && r.length, h = _e(i, a, t, o, s), g = i === "horizontal", _ = !1, v = c.map((t, i) => {
		let a;
		p ? a = r[l + i] : (a = I(t, n), Array.isArray(a) ? _ = !0 : a = [h, a]);
		let c = G(a[0]) == null || G(a[1]) == null || p && !e && G(I(t, n)) == null;
		return g ? {
			x: m({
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
			y: m({
				axis: s,
				ticks: d,
				bandSize: f,
				entry: t,
				index: i
			}),
			value: a,
			payload: t
		};
	}), y;
	return y = p || _ ? v.map((e) => {
		let t = Array.isArray(e.value) ? e.value[0] : null;
		return g ? {
			x: e.x,
			y: t != null && e.y != null ? s.scale(t) : null
		} : {
			x: t == null ? null : o.scale(t),
			y: e.y
		};
	}) : g ? s.scale(h) : o.scale(h), {
		points: v,
		baseLine: y,
		isRange: _
	};
}
// packages/ui-vue/node_modules/vccs/dist/es/cartesian/area/hooks/useArea.mjs
var J = Symbol("AreaContext");
function ye(e) {
	p(J, e);
}
function Y() {
	let e = u(J);
	if (!e) throw Error("useAreaContext must be used within Area component");
	return e;
}
function be(e, t = {}, n) {
	let i = q(), a = z().layout, o = z().capabilities, s = fe("v-charts-area"), c = r(() => e.id || s), { needClip: l } = w(() => e.xAxisId, () => e.yAxisId), u = r(() => (a.value === "horizontal" || a.value === "vertical") && o.value.series.includes("area")), d = r(() => ({
		baseValue: e.baseValue,
		stackId: e.stackId,
		connectNulls: e.connectNulls,
		data: e.data,
		dataKey: e.dataKey
	})), f = r(() => i.axis("xAxis", e.xAxisId)), p = r(() => i.axis("yAxis", e.yAxisId)), m = r(() => {
		let t = a.value === "horizontal" ? p.value : f.value, n = ae(e.stackId);
		return n == null ? void 0 : t.stackGroups.value[n]?.stackedData.find((t) => t.key === e.dataKey);
	}), h = r(() => {
		let t = f.value.withScale.value, n = p.value.withScale.value, r = f.value.graphicalTicks.value, o = p.value.graphicalTicks.value, { dataStartIndex: s } = i.dataRange.state.value, c = i.dataRange.displayedData(e), l = a.value;
		if (t && n && r?.length && o?.length && c && (l === "horizontal" || l === "vertical")) return ve({
			layout: l,
			xAxis: t,
			yAxis: n,
			xAxisTicks: r,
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
		layout: a,
		points: r(() => h.value?.points),
		props: e,
		attrs: t,
		needClip: l,
		dotSlot: n,
		areaData: h
	};
	return ye(g), {
		shouldRender: u,
		areaData: h,
		points: g.points,
		clipPathId: c,
		needClip: l
	};
}
// packages/ui-vue/node_modules/vccs/dist/es/cartesian/area/RenderArea.mjs
var xe = /* @__PURE__ */ d({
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
		let n = b.use(), { props: r, attrs: i, dotSlot: a, needClip: o, clipPathId: s } = Y(), c = oe(n);
		return () => {
			let { points: n } = t;
			if (!h(n, r.dot)) return null;
			let l = x(r.dot), u = typeof r.dot == "object" && r.dot !== null ? r.dot : {}, d = {
				fill: r.fill,
				"fill-opacity": r.fillOpacity,
				"stroke-width": r.strokeWidth,
				stroke: r.stroke
			};
			return e(_, {
				class: "v-charts-area-dots",
				"clip-path": o.value ? `url(#clipPath-${l ? "" : "dots-"}${s.value})` : void 0
			}, { default: () => [n?.map((n, r) => {
				let o = t.indices[r] ?? r, s = t.exiting[r], p = s ? {} : c(n, o), m = {
					...d,
					...i,
					r: 3,
					...u,
					cx: n.x,
					cy: n.y,
					class: "v-charts-area-dot",
					clipDot: l
				};
				return a ? e("g", f({
					key: t.keys[r],
					"pointer-events": s ? "none" : void 0
				}, p), [a(m)]) : e("g", f({
					key: t.keys[r],
					"pointer-events": s ? "none" : void 0
				}, p), [e(ce, m, null)]);
			})] });
		};
	}
}), Se = /* @__PURE__ */ d({
	name: "StaticArea",
	setup(t, { slots: n }) {
		let i = b.use(), { points: o, clipPathId: s, layout: c, attrs: l, areaData: u, props: d, needClip: p } = Y(), m = N(i, () => o.value ?? []), h = z().offset, v = q(), y = r(() => c.value === "vertical" ? v.axis("yAxis", d.yAxisId).settings.value : v.axis("xAxis", d.xAxisId).settings.value), x = P(() => o.value, {
			key: (e, t) => {
				let n = y.value?.dataKey, r = n == null ? void 0 : g(e.payload, n);
				return r == null ? t : String(r);
			},
			baseline: () => u.value?.baseLine,
			hidden: () => !!d.hide,
			valueAxis: () => c.value === "vertical" ? "x" : "y",
			isActive: () => d.isAnimationActive !== !1,
			transition: () => d.transition,
			entrance: () => de(O(o.value ?? [])),
			onStart: () => i("animation-start"),
			onEnd: () => i("animation-end")
		}), C = x.points, w = x.baseline, T = r(() => c.value === "vertical" ? {
			start: h.value.top - 8,
			size: h.value.height + 16,
			vertical: !0
		} : {
			start: h.value.left - 8,
			size: h.value.width + 16,
			vertical: !1
		}), E = r(() => S(x.items.value.map((e) => {
			let t = d.hide ? 1 - (e.progress ?? 1) : te(e);
			return {
				...e.value.point,
				key: e.key,
				...t == null ? {} : { opacity: t }
			};
		}), x.reveal.value, (e) => D(T.value.vertical ? e.y : e.x, T.value.start, T.value.size)));
		return () => {
			if (d.hide && !x.isAnimating.value) return null;
			let t = {
				...l,
				fill: d.fill,
				"fill-opacity": d.fillOpacity,
				height: h.value.height,
				width: h.value.width,
				"stroke-width": d.strokeWidth
			}, r = `animationClipPath-${s.value}`, i = u.value?.isRange, o = d.label || n.label, g = typeof d.label == "object" ? d.label : {};
			return e(a, null, [
				e("defs", null, [e(se, {
					id: r,
					progress: x.reveal.value,
					vertical: c.value === "vertical",
					x: h.value.left - 8,
					y: h.value.top - 8,
					width: h.value.width + 16,
					height: h.value.height + 16
				}, null)]),
				e("g", { "clip-path": x.reveal.value < 1 ? `url(#${r})` : void 0 }, [C.value && C.value.length > 1 && e(_, f(m, { "clip-path": p.value ? `url(#clipPath-${s.value})` : void 0 }), { default: () => [
					e(K, f(t, {
						points: C.value,
						connectNulls: d.connectNulls,
						type: d.type,
						layout: c.value,
						baseLine: w.value,
						stroke: "none",
						class: "v-charts-area-area"
					}), null),
					d.stroke !== "none" && e(K, f(t, {
						layout: c.value,
						type: d.type,
						connectNulls: d.connectNulls,
						fill: "none",
						points: C.value,
						stroke: d.stroke,
						class: "v-charts-area-curve"
					}), null),
					d.stroke !== "none" && i && e(K, f(t, {
						class: "v-charts-area-curve",
						layout: c.value,
						type: d.type,
						connectNulls: d.connectNulls,
						fill: "none",
						points: typeof w.value == "number" ? [] : w.value,
						stroke: d.stroke
					}), null)
				] }), e(xe, {
					points: C.value,
					keys: x.items.value.map((e) => e.key),
					indices: x.items.value.map((e) => e.value.index),
					exiting: x.items.value.map((e) => e.phase === "exit")
				}, null)]),
				o && e(ee, f(g, {
					data: E.value,
					dataKey: d.dataKey
				}), { label: n.label })
			]);
		};
	}
}), Ce = /* @__PURE__ */ d({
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
	setup(t, { slots: n }) {
		let r = t.item, s = t.svgAttrs, { shouldRender: c, areaData: l, needClip: u, clipPathId: d } = be(o({
			...i(r),
			data: t.data
		}), s, n.dot), f = N(b.use(), () => l.value?.points ?? []), p = V(), m = he("graphical");
		return () => {
			if (!c.value) return null;
			let t = e(a, null, [e(_, {
				"data-slot": "series",
				class: ["v-charts-area", r.class]
			}, { default: () => [u.value && e("defs", null, [e(T, {
				clipPathId: d.value,
				xAxisId: r.xAxisId,
				yAxisId: r.yAxisId
			}, null), e(re, {
				clipPathId: d.value,
				dot: r.dot
			}, null)]), e(Se, null, { label: n.label })] }), e(_, f, { default: () => [!r.hide && e(F, {
				points: l.value?.points ?? [],
				mainColor: E("area", r),
				itemDataKey: r.dataKey,
				activeDot: r.activeDot,
				isAnimationActive: r.isAnimationActive
			}, { activeDot: n.activeDot })] })]);
			return p(t, m);
		};
	}
}), X = /* @__PURE__ */ v(/* @__PURE__ */ d({
	name: "Area",
	emits: b.emits,
	props: ge,
	inheritAttrs: !1,
	slots: Object,
	setup(e, { attrs: t, slots: n, emit: r }) {
		let i = y(e, ["fill", "stroke"]);
		b.provide(r);
		let { data: a } = A(i, "area"), o = U(Ce);
		return () => l(o, {
			item: i,
			data: a,
			svgAttrs: t
		}, n);
	}
}));
// packages/ui-vue/node_modules/vccs/dist/es/utils/scale.mjs
function Z(e, t) {
	let n = e(t);
	if (W(n)) return n + (e.bandwidth?.() ?? 0) / 2;
}
function Q(e, t) {
	let n = e.range(), r = Math.min(n[0], n[1]), i = Math.max(n[0], n[1]);
	return t >= r && t <= i;
}
// packages/ui-vue/node_modules/vccs/dist/es/cartesian/reference-line/ReferenceLine.mjs
var we = {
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
	class: H
}, Te = /* @__PURE__ */ d({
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
		let i = q(), a = t.item, o = t.svgAttrs, s = me(), c = z().viewBox, l = r(() => i.axis("xAxis", a.xAxisId).settings.value), u = r(() => i.axis("yAxis", a.yAxisId).settings.value), d = r(() => i.axis("xAxis", a.xAxisId).scale.value), p = r(() => i.axis("yAxis", a.yAxisId).scale.value), m = r(() => {
			let e = c.value, t = d.value, n = p.value;
			if (!e || !t || !n) return null;
			if (R(a.y)) {
				let t = Z(n, a.y);
				if (t == null || a.ifOverflow === "discard" && !Q(n, t)) return null;
				let r = u.value?.orientation, i = [{
					x: e.x + e.width,
					y: t
				}, {
					x: e.x,
					y: t
				}];
				return r === "left" ? i.reverse() : i;
			}
			if (R(a.x)) {
				let n = Z(t, a.x);
				if (n == null || a.ifOverflow === "discard" && !Q(t, n)) return null;
				let r = l.value?.orientation, i = [{
					x: n,
					y: e.y + e.height
				}, {
					x: n,
					y: e.y
				}];
				return r === "top" ? i.reverse() : i;
			}
			return null;
		});
		return () => {
			let t = m.value;
			if (!t || t.length < 2) return null;
			let [r, i] = t;
			if (!W(r.x) || !W(r.y) || !W(i.x) || !W(i.y)) return null;
			let c = a.ifOverflow === "hidden" ? `url(#${s})` : void 0, l = {
				...o,
				stroke: a.stroke,
				"stroke-width": a.strokeWidth,
				fill: a.fill
			}, u = {
				x: Math.min(r.x, i.x),
				y: Math.min(r.y, i.y),
				width: Math.abs(i.x - r.x),
				height: Math.abs(i.y - r.y)
			}, d = a.label, p = typeof d == "object" && d ? d : {};
			return e(_, { class: ["v-charts-reference-line", a.class] }, { default: () => [n.shape ? n.shape({
				x1: r.x,
				y1: r.y,
				x2: i.x,
				y2: i.y
			}) : e("line", f(l, {
				"clip-path": c,
				x1: r.x,
				y1: r.y,
				x2: i.x,
				y2: i.y,
				class: "v-charts-reference-line-line"
			}), null), d != null && d !== !1 && e(M, f({
				viewBox: u,
				value: typeof d == "string" || typeof d == "number" ? d : void 0
			}, p), null)] });
		};
	}
}), Ee = /* @__PURE__ */ v(/* @__PURE__ */ d({
	name: "ReferenceLine",
	props: we,
	inheritAttrs: !1,
	slots: Object,
	setup(e, { attrs: t, slots: n }) {
		let { lines: i } = q().references, a = r(() => ({
			xAxisId: e.xAxisId,
			yAxisId: e.yAxisId,
			ifOverflow: e.ifOverflow,
			x: e.x,
			y: e.y
		}));
		i.register(a);
		let o = U(Te);
		return () => l(o, {
			item: e,
			svgAttrs: t
		}, n);
	}
})), $ = ie({
	chartName: "AreaChart",
	categoryScale: "point",
	series: ["area"]
}), De = /* @__PURE__ */ v(d({
	...$,
	props: j,
	setup: (e, t) => $.setup(e, t)
})), Oe = /* @__PURE__ */ d({
	__name: "threshold",
	setup(r) {
		let i = [
			182,
			176,
			168,
			141,
			128,
			149,
			171,
			188
		].map((e, t) => ({
			hour: `${8 + t}:00`,
			out: e
		})), a = i.map((e) => e.out), o = { out: {
			label: "Выпуск в час",
			color: "var(--chart-1)"
		} };
		return (r, l) => (s(), n(c(B), {
			config: o,
			class: "mgc:aspect-auto mgc:h-64 mgc:w-full"
		}, {
			default: t(() => [e(c(De), {
				data: c(i),
				margin: {
					top: 8,
					right: 8,
					bottom: 0,
					left: 0
				}
			}, {
				default: t(() => [
					e(c(L), {
						id: "hourly",
						values: c(a),
						threshold: 150
					}, null, 8, ["values"]),
					e(c(ne), { vertical: !1 }),
					e(c(C), {
						"data-key": "hour",
						"tick-line": !1,
						"axis-line": !1
					}),
					e(c(k), {
						"tick-line": !1,
						"axis-line": !1,
						width: 40,
						domain: [0, 200],
						ticks: [
							0,
							50,
							100,
							150,
							200
						]
					}),
					e(c(Ee), {
						y: 150,
						stroke: "var(--muted-foreground)",
						"stroke-dasharray": "4 4"
					}),
					e(c(ue), { indicator: "line" }),
					e(c(X), {
						type: "linear",
						"data-key": "out",
						stroke: "url(#hourly-line)",
						fill: "url(#hourly-fill)",
						"fill-opacity": 1,
						"stroke-width": 2,
						dot: !1
					})
				]),
				_: 1
			}, 8, ["data"])]),
			_: 1
		}));
	}
});
export { Oe as default };
