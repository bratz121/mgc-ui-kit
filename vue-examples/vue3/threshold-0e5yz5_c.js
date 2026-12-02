import { $ as e, $t as t, Gt as n, It as r, J as i, K as a, V as o, bt as s, it as c, ot as l, tn as u, tt as d, ut as f, xt as p } from "./PopperRoot-C2lkHtXO.js";
import { C as m, E as h, F as g, I as _, L as v, M as y, N as ee, O as b, T as x, _ as S, a as C, b as w, c as T, f as E, g as D, h as O, i as k, l as te, n as ne, o as re, p as ie, r as ae, s as oe, t as se, w as ce } from "./chartRoot-D1MnRM_9.js";
import { a as A, i as le, n as ue, o as de, r as j, t as M } from "./ActivePoints-Bf9-4ua8.js";
import { Co as N, La as P, Ma as F, Q as I, So as L, Xa as R, _o as z, aa as B, ao as V, as as H, cs as U, et as fe, fs as W, io as G, ls as pe, oo as K, ps as q, wo as me, yo as he } from "./isolated-Bg_zYGkT.js";
// packages/ui-vue/node_modules/vccs/dist/es/cartesian/area/type.mjs
var ge = {
	type: me.type,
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
		p ? a = r[l + i] : (a = G(t, n), Array.isArray(a) ? _ = !0 : a = [h, a]);
		let c = q(a[0]) == null || q(a[1]) == null || p && !e && q(G(t, n)) == null;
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
	let e = l(J);
	if (!e) throw Error("useAreaContext must be used within Area component");
	return e;
}
function be(e, t = {}, n) {
	let r = P(), i = R().layout, o = R().capabilities, s = L("v-charts-area"), c = a(() => e.id || s), { needClip: l } = w(() => e.xAxisId, () => e.yAxisId), u = a(() => (i.value === "horizontal" || i.value === "vertical") && o.value.series.includes("area")), d = a(() => ({
		baseValue: e.baseValue,
		stackId: e.stackId,
		connectNulls: e.connectNulls,
		data: e.data,
		dataKey: e.dataKey
	})), f = a(() => r.axis("xAxis", e.xAxisId)), p = a(() => r.axis("yAxis", e.yAxisId)), m = a(() => {
		let t = i.value === "horizontal" ? p.value : f.value, n = ce(e.stackId);
		return n == null ? void 0 : t.stackGroups.value[n]?.stackedData.find((t) => t.key === e.dataKey);
	}), h = a(() => {
		let t = f.value.withScale.value, n = p.value.withScale.value, a = f.value.graphicalTicks.value, o = p.value.graphicalTicks.value, { dataStartIndex: s } = r.dataRange.state.value, c = r.dataRange.displayedData(e), l = i.value;
		if (t && n && a?.length && o?.length && c && (l === "horizontal" || l === "vertical")) return ve({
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
		let n = b.use(), { props: r, attrs: i, dotSlot: a, needClip: o, clipPathId: s } = Y(), c = le(n);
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
				}, p), [e(de, m, null)]);
			})] });
		};
	}
}), Se = /* @__PURE__ */ d({
	name: "StaticArea",
	setup(t, { slots: n }) {
		let r = b.use(), { points: i, clipPathId: s, layout: c, attrs: l, areaData: u, props: d, needClip: p } = Y(), m = A(r, () => i.value ?? []), h = R().offset, v = P(), y = a(() => c.value === "vertical" ? v.axis("yAxis", d.yAxisId).settings.value : v.axis("xAxis", d.xAxisId).settings.value), x = j(() => i.value, {
			key: (e, t) => {
				let n = y.value?.dataKey, r = n == null ? void 0 : g(e.payload, n);
				return r == null ? t : String(r);
			},
			baseline: () => u.value?.baseLine,
			hidden: () => !!d.hide,
			valueAxis: () => c.value === "vertical" ? "x" : "y",
			isActive: () => d.isAnimationActive !== !1,
			transition: () => d.transition,
			entrance: () => F(O(i.value ?? [])),
			onStart: () => r("animation-start"),
			onEnd: () => r("animation-end")
		}), C = x.points, w = x.baseline, T = a(() => c.value === "vertical" ? {
			start: h.value.top - 8,
			size: h.value.height + 16,
			vertical: !0
		} : {
			start: h.value.left - 8,
			size: h.value.width + 16,
			vertical: !1
		}), E = a(() => S(x.items.value.map((e) => {
			let t = d.hide ? 1 - (e.progress ?? 1) : ie(e);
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
			}, r = `animationClipPath-${s.value}`, i = u.value?.isRange, a = d.label || n.label, g = typeof d.label == "object" ? d.label : {};
			return e(o, null, [
				e("defs", null, [e(ue, {
					id: r,
					progress: x.reveal.value,
					vertical: c.value === "vertical",
					x: h.value.left - 8,
					y: h.value.top - 8,
					width: h.value.width + 16,
					height: h.value.height + 16
				}, null)]),
				e("g", { "clip-path": x.reveal.value < 1 ? `url(#${r})` : void 0 }, [C.value && C.value.length > 1 && e(_, f(m, { "clip-path": p.value ? `url(#clipPath-${s.value})` : void 0 }), { default: () => [
					e(N, f(t, {
						points: C.value,
						connectNulls: d.connectNulls,
						type: d.type,
						layout: c.value,
						baseLine: w.value,
						stroke: "none",
						class: "v-charts-area-area"
					}), null),
					d.stroke !== "none" && e(N, f(t, {
						layout: c.value,
						type: d.type,
						connectNulls: d.connectNulls,
						fill: "none",
						points: C.value,
						stroke: d.stroke,
						class: "v-charts-area-curve"
					}), null),
					d.stroke !== "none" && i && e(N, f(t, {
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
				a && e(ee, f(g, {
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
	setup(r, { slots: i }) {
		let a = r.item, s = r.svgAttrs, { shouldRender: c, areaData: l, needClip: u, clipPathId: d } = be(n({
			...t(a),
			data: r.data
		}), s, i.dot), f = A(b.use(), () => l.value?.points ?? []), p = V(), m = z("graphical");
		return () => {
			if (!c.value) return null;
			let t = e(o, null, [e(_, {
				"data-slot": "series",
				class: ["v-charts-area", a.class]
			}, { default: () => [u.value && e("defs", null, [e(T, {
				clipPathId: d.value,
				xAxisId: a.xAxisId,
				yAxisId: a.yAxisId
			}, null), e(oe, {
				clipPathId: d.value,
				dot: a.dot
			}, null)]), e(Se, null, { label: i.label })] }), e(_, f, { default: () => [!a.hide && e(M, {
				points: l.value?.points ?? [],
				mainColor: E("area", a),
				itemDataKey: a.dataKey,
				activeDot: a.activeDot,
				isAnimationActive: a.isAnimationActive
			}, { activeDot: i.activeDot })] })]);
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
		let { data: a } = te(i, "area"), o = K(Ce);
		return () => c(o, {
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
		let r = P(), i = t.item, o = t.svgAttrs, s = he(), c = R().viewBox, l = a(() => r.axis("xAxis", i.xAxisId).settings.value), u = a(() => r.axis("yAxis", i.yAxisId).settings.value), d = a(() => r.axis("xAxis", i.xAxisId).scale.value), p = a(() => r.axis("yAxis", i.yAxisId).scale.value), m = a(() => {
			let e = c.value, t = d.value, n = p.value;
			if (!e || !t || !n) return null;
			if (U(i.y)) {
				let t = Z(n, i.y);
				if (t == null || i.ifOverflow === "discard" && !Q(n, t)) return null;
				let r = u.value?.orientation, a = [{
					x: e.x + e.width,
					y: t
				}, {
					x: e.x,
					y: t
				}];
				return r === "left" ? a.reverse() : a;
			}
			if (U(i.x)) {
				let n = Z(t, i.x);
				if (n == null || i.ifOverflow === "discard" && !Q(t, n)) return null;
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
			let t = m.value;
			if (!t || t.length < 2) return null;
			let [r, a] = t;
			if (!W(r.x) || !W(r.y) || !W(a.x) || !W(a.y)) return null;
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
			}, d = i.label, p = typeof d == "object" && d ? d : {};
			return e(_, { class: ["v-charts-reference-line", i.class] }, { default: () => [n.shape ? n.shape({
				x1: r.x,
				y1: r.y,
				x2: a.x,
				y2: a.y
			}) : e("line", f(l, {
				"clip-path": c,
				x1: r.x,
				y1: r.y,
				x2: a.x,
				y2: a.y,
				class: "v-charts-reference-line-line"
			}), null), d != null && d !== !1 && e(re, f({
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
		let { lines: r } = P().references, i = a(() => ({
			xAxisId: e.xAxisId,
			yAxisId: e.yAxisId,
			ifOverflow: e.ifOverflow,
			x: e.x,
			y: e.y
		}));
		r.register(i);
		let o = K(Te);
		return () => c(o, {
			item: e,
			svgAttrs: t
		}, n);
	}
})), $ = se({
	chartName: "AreaChart",
	categoryScale: "point",
	series: ["area"]
}), De = /* @__PURE__ */ v(d({
	...$,
	props: ne,
	setup: (e, t) => $.setup(e, t)
})), Oe = /* @__PURE__ */ d({
	__name: "threshold",
	setup(t) {
		let n = [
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
		})), a = n.map((e) => e.out), o = { out: {
			label: "Выпуск в час",
			color: "var(--chart-1)"
		} };
		return (t, c) => (s(), i(u(I), {
			config: o,
			class: "mgc:aspect-auto mgc:h-64 mgc:w-full"
		}, {
			default: r(() => [e(u(De), {
				data: u(n),
				margin: {
					top: 8,
					right: 8,
					bottom: 0,
					left: 0
				}
			}, {
				default: r(() => [
					e(u(B), {
						id: "hourly",
						values: u(a),
						threshold: 150
					}, null, 8, ["values"]),
					e(u(ae), { vertical: !1 }),
					e(u(C), {
						"data-key": "hour",
						"tick-line": !1,
						"axis-line": !1
					}),
					e(u(k), {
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
					e(u(Ee), {
						y: 150,
						stroke: "var(--muted-foreground)",
						"stroke-dasharray": "4 4"
					}),
					e(u(fe), { indicator: "line" }),
					e(u(X), {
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
