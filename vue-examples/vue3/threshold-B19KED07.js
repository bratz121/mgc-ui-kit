import { J as e, K as t, Kt as n, Lt as r, St as i, V as a, at as o, dt as s, en as c, et as l, nn as u, nt as d, st as f, xt as p } from "./PopperRoot-B1MCp0uD.js";
import { C as m, E as h, F as g, I as _, L as v, M as y, N as ee, O as b, T as x, _ as S, a as C, b as w, c as T, f as E, g as D, h as O, i as k, l as A, n as te, o as ne, p as re, r as ie, s as ae, t as oe, w as se } from "./chartRoot-D3rYftnB.js";
import { a as j, i as ce, n as le, o as ue, r as M, t as N } from "./ActivePoints-C8WSu5Hn.js";
import { Co as P, Gc as F, Hc as I, Kc as L, Ls as R, Qs as z, Rc as B, Rs as V, Vc as H, Xs as U, ds as de, dt as fe, gs as W, ks as G, lt as pe, nc as K, rc as me, tc as he, zs as q } from "./isolated-B8xG9IF4.js";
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
	class: B
};
// packages/ui-vue/node_modules/vccs/dist/es/core/area.mjs
function _e(e, t, n, r, i) {
	let a = n ?? t;
	if (I(a)) return a;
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
		p ? a = r[l + i] : (a = R(t, n), Array.isArray(a) ? _ = !0 : a = [h, a]);
		let c = L(a[0]) == null || L(a[1]) == null || p && !e && L(R(t, n)) == null;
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
	i(J, e);
}
function Y() {
	let e = f(J);
	if (!e) throw Error("useAreaContext must be used within Area component");
	return e;
}
function be(e, n = {}, r) {
	let i = W(), a = G().layout, o = G().capabilities, s = he("v-charts-area"), c = t(() => e.id || s), { needClip: l } = w(() => e.xAxisId, () => e.yAxisId), u = t(() => (a.value === "horizontal" || a.value === "vertical") && o.value.series.includes("area")), d = t(() => ({
		baseValue: e.baseValue,
		stackId: e.stackId,
		connectNulls: e.connectNulls,
		data: e.data,
		dataKey: e.dataKey
	})), f = t(() => i.axis("xAxis", e.xAxisId)), p = t(() => i.axis("yAxis", e.yAxisId)), m = t(() => {
		let t = a.value === "horizontal" ? p.value : f.value, n = se(e.stackId);
		return n == null ? void 0 : t.stackGroups.value[n]?.stackedData.find((t) => t.key === e.dataKey);
	}), h = t(() => {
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
		points: t(() => h.value?.points),
		props: e,
		attrs: n,
		needClip: l,
		dotSlot: r,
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
	setup(e) {
		let t = b.use(), { props: n, attrs: r, dotSlot: i, needClip: a, clipPathId: o } = Y(), c = ce(t);
		return () => {
			let { points: t } = e;
			if (!h(t, n.dot)) return null;
			let u = x(n.dot), d = typeof n.dot == "object" && n.dot !== null ? n.dot : {}, f = {
				fill: n.fill,
				"fill-opacity": n.fillOpacity,
				"stroke-width": n.strokeWidth,
				stroke: n.stroke
			};
			return l(_, {
				class: "v-charts-area-dots",
				"clip-path": a.value ? `url(#clipPath-${u ? "" : "dots-"}${o.value})` : void 0
			}, { default: () => [t?.map((t, n) => {
				let a = e.indices[n] ?? n, o = e.exiting[n], p = o ? {} : c(t, a), m = {
					...f,
					...r,
					r: 3,
					...d,
					cx: t.x,
					cy: t.y,
					class: "v-charts-area-dot",
					clipDot: u
				};
				return i ? l("g", s({
					key: e.keys[n],
					"pointer-events": o ? "none" : void 0
				}, p), [i(m)]) : l("g", s({
					key: e.keys[n],
					"pointer-events": o ? "none" : void 0
				}, p), [l(ue, m, null)]);
			})] });
		};
	}
}), Se = /* @__PURE__ */ d({
	name: "StaticArea",
	setup(e, { slots: n }) {
		let r = b.use(), { points: i, clipPathId: o, layout: c, attrs: u, areaData: d, props: f, needClip: p } = Y(), m = j(r, () => i.value ?? []), h = G().offset, v = W(), y = t(() => c.value === "vertical" ? v.axis("yAxis", f.yAxisId).settings.value : v.axis("xAxis", f.xAxisId).settings.value), x = M(() => i.value, {
			key: (e, t) => {
				let n = y.value?.dataKey, r = n == null ? void 0 : g(e.payload, n);
				return r == null ? t : String(r);
			},
			baseline: () => d.value?.baseLine,
			hidden: () => !!f.hide,
			valueAxis: () => c.value === "vertical" ? "x" : "y",
			isActive: () => f.isAnimationActive !== !1,
			transition: () => f.transition,
			entrance: () => de(O(i.value ?? [])),
			onStart: () => r("animation-start"),
			onEnd: () => r("animation-end")
		}), C = x.points, w = x.baseline, T = t(() => c.value === "vertical" ? {
			start: h.value.top - 8,
			size: h.value.height + 16,
			vertical: !0
		} : {
			start: h.value.left - 8,
			size: h.value.width + 16,
			vertical: !1
		}), E = t(() => S(x.items.value.map((e) => {
			let t = f.hide ? 1 - (e.progress ?? 1) : re(e);
			return {
				...e.value.point,
				key: e.key,
				...t == null ? {} : { opacity: t }
			};
		}), x.reveal.value, (e) => D(T.value.vertical ? e.y : e.x, T.value.start, T.value.size)));
		return () => {
			if (f.hide && !x.isAnimating.value) return null;
			let e = {
				...u,
				fill: f.fill,
				"fill-opacity": f.fillOpacity,
				height: h.value.height,
				width: h.value.width,
				"stroke-width": f.strokeWidth
			}, t = `animationClipPath-${o.value}`, r = d.value?.isRange, i = f.label || n.label, g = typeof f.label == "object" ? f.label : {};
			return l(a, null, [
				l("defs", null, [l(le, {
					id: t,
					progress: x.reveal.value,
					vertical: c.value === "vertical",
					x: h.value.left - 8,
					y: h.value.top - 8,
					width: h.value.width + 16,
					height: h.value.height + 16
				}, null)]),
				l("g", { "clip-path": x.reveal.value < 1 ? `url(#${t})` : void 0 }, [C.value && C.value.length > 1 && l(_, s(m, { "clip-path": p.value ? `url(#clipPath-${o.value})` : void 0 }), { default: () => [
					l(K, s(e, {
						points: C.value,
						connectNulls: f.connectNulls,
						type: f.type,
						layout: c.value,
						baseLine: w.value,
						stroke: "none",
						class: "v-charts-area-area"
					}), null),
					f.stroke !== "none" && l(K, s(e, {
						layout: c.value,
						type: f.type,
						connectNulls: f.connectNulls,
						fill: "none",
						points: C.value,
						stroke: f.stroke,
						class: "v-charts-area-curve"
					}), null),
					f.stroke !== "none" && r && l(K, s(e, {
						class: "v-charts-area-curve",
						layout: c.value,
						type: f.type,
						connectNulls: f.connectNulls,
						fill: "none",
						points: typeof w.value == "number" ? [] : w.value,
						stroke: f.stroke
					}), null)
				] }), l(xe, {
					points: C.value,
					keys: x.items.value.map((e) => e.key),
					indices: x.items.value.map((e) => e.value.index),
					exiting: x.items.value.map((e) => e.phase === "exit")
				}, null)]),
				i && l(ee, s(g, {
					data: E.value,
					dataKey: f.dataKey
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
	setup(e, { slots: t }) {
		let r = e.item, i = e.svgAttrs, { shouldRender: o, areaData: s, needClip: u, clipPathId: d } = be(n({
			...c(r),
			data: e.data
		}), i, t.dot), f = j(b.use(), () => s.value?.points ?? []), p = V(), m = U("graphical");
		return () => {
			if (!o.value) return null;
			let e = l(a, null, [l(_, {
				"data-slot": "series",
				class: ["v-charts-area", r.class]
			}, { default: () => [u.value && l("defs", null, [l(T, {
				clipPathId: d.value,
				xAxisId: r.xAxisId,
				yAxisId: r.yAxisId
			}, null), l(ae, {
				clipPathId: d.value,
				dot: r.dot
			}, null)]), l(Se, null, { label: t.label })] }), l(_, f, { default: () => [!r.hide && l(N, {
				points: s.value?.points ?? [],
				mainColor: E("area", r),
				itemDataKey: r.dataKey,
				activeDot: r.activeDot,
				isAnimationActive: r.isAnimationActive
			}, { activeDot: t.activeDot })] })]);
			return p(e, m);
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
		let { data: a } = A(i, "area"), s = q(Ce);
		return () => o(s, {
			item: i,
			data: a,
			svgAttrs: t
		}, n);
	}
}));
// packages/ui-vue/node_modules/vccs/dist/es/utils/scale.mjs
function Z(e, t) {
	let n = e(t);
	if (F(n)) return n + (e.bandwidth?.() ?? 0) / 2;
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
	class: B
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
	setup(e, { slots: n }) {
		let r = W(), i = e.item, a = e.svgAttrs, o = z(), c = G().viewBox, u = t(() => r.axis("xAxis", i.xAxisId).settings.value), d = t(() => r.axis("yAxis", i.yAxisId).settings.value), f = t(() => r.axis("xAxis", i.xAxisId).scale.value), p = t(() => r.axis("yAxis", i.yAxisId).scale.value), m = t(() => {
			let e = c.value, t = f.value, n = p.value;
			if (!e || !t || !n) return null;
			if (H(i.y)) {
				let t = Z(n, i.y);
				if (t == null || i.ifOverflow === "discard" && !Q(n, t)) return null;
				let r = d.value?.orientation, a = [{
					x: e.x + e.width,
					y: t
				}, {
					x: e.x,
					y: t
				}];
				return r === "left" ? a.reverse() : a;
			}
			if (H(i.x)) {
				let n = Z(t, i.x);
				if (n == null || i.ifOverflow === "discard" && !Q(t, n)) return null;
				let r = u.value?.orientation, a = [{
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
			let e = m.value;
			if (!e || e.length < 2) return null;
			let [t, r] = e;
			if (!F(t.x) || !F(t.y) || !F(r.x) || !F(r.y)) return null;
			let c = i.ifOverflow === "hidden" ? `url(#${o})` : void 0, u = {
				...a,
				stroke: i.stroke,
				"stroke-width": i.strokeWidth,
				fill: i.fill
			}, d = {
				x: Math.min(t.x, r.x),
				y: Math.min(t.y, r.y),
				width: Math.abs(r.x - t.x),
				height: Math.abs(r.y - t.y)
			}, f = i.label, p = typeof f == "object" && f ? f : {};
			return l(_, { class: ["v-charts-reference-line", i.class] }, { default: () => [n.shape ? n.shape({
				x1: t.x,
				y1: t.y,
				x2: r.x,
				y2: r.y
			}) : l("line", s(u, {
				"clip-path": c,
				x1: t.x,
				y1: t.y,
				x2: r.x,
				y2: r.y,
				class: "v-charts-reference-line-line"
			}), null), f != null && f !== !1 && l(ne, s({
				viewBox: d,
				value: typeof f == "string" || typeof f == "number" ? f : void 0
			}, p), null)] });
		};
	}
}), Ee = /* @__PURE__ */ v(/* @__PURE__ */ d({
	name: "ReferenceLine",
	props: we,
	inheritAttrs: !1,
	slots: Object,
	setup(e, { attrs: n, slots: r }) {
		let { lines: i } = W().references, a = t(() => ({
			xAxisId: e.xAxisId,
			yAxisId: e.yAxisId,
			ifOverflow: e.ifOverflow,
			x: e.x,
			y: e.y
		}));
		i.register(a);
		let s = q(Te);
		return () => o(s, {
			item: e,
			svgAttrs: n
		}, r);
	}
})), $ = oe({
	chartName: "AreaChart",
	categoryScale: "point",
	series: ["area"]
}), De = /* @__PURE__ */ v(d({
	...$,
	props: te,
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
		})), i = n.map((e) => e.out), a = { out: {
			label: "Выпуск в час",
			color: "var(--chart-1)"
		} };
		return (t, o) => (p(), e(u(pe), {
			config: a,
			class: "mgc:aspect-auto mgc:h-64 mgc:w-full"
		}, {
			default: r(() => [l(u(De), {
				data: u(n),
				margin: {
					top: 8,
					right: 8,
					bottom: 0,
					left: 0
				}
			}, {
				default: r(() => [
					l(u(P), {
						id: "hourly",
						values: u(i),
						threshold: 150
					}, null, 8, ["values"]),
					l(u(ie), { vertical: !1 }),
					l(u(C), {
						"data-key": "hour",
						"tick-line": !1,
						"axis-line": !1
					}),
					l(u(k), {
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
					l(u(Ee), {
						y: 150,
						stroke: "var(--muted-foreground)",
						"stroke-dasharray": "4 4"
					}),
					l(u(fe), { indicator: "line" }),
					l(u(X), {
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
