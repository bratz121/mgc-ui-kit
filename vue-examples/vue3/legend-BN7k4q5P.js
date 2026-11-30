import { $ as e, Ft as t, J as n, K as r, Qt as i, St as a, V as o, Wt as s, X as c, Yt as l, bt as u, en as d, it as f, ot as p, tt as m, ut as h, xt as g } from "./PopperRoot-DIwaw-Cj.js";
import { A as _, C as v, E as y, F as b, I as x, L as S, M as C, N as w, P as T, T as ee, _ as te, a as ne, b as re, c as ie, f as E, h as D, i as O, l as k, m as A, n as j, p as M, r as N, s as P, t as F } from "./chartRoot-DnV-sqM_.js";
import { a as I, i as L, n as R, o as z, r as B, t as V } from "./ActivePoints-CIX3IC1A.js";
import { Gn as H, Ha as U, Pa as W, Q as G, Ua as ae, Uo as K, Wa as q, Zo as J, ca as oe, et as se, ga as ce, oo as le, so as ue, to as de, xa as Y } from "./isolated-S2RZvPgx.js";
import { t as fe } from "./delegateItemEvents-JbnNll3h.js";
// packages/ui-vue/node_modules/vccs/dist/es/cartesian/line/type.mjs
var pe = {
	activeDot: {
		type: [Boolean, Object],
		default: !0
	},
	isAnimationActive: {
		type: Boolean,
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
		default: !0
	},
	hide: {
		type: Boolean,
		default: !1
	},
	label: { type: [Boolean, Object] },
	legendType: {
		type: String,
		default: "line"
	},
	stroke: {
		type: String,
		default: void 0
	},
	strokeWidth: {
		type: Number,
		default: 1
	},
	tooltipType: { type: String },
	transition: {
		type: Object,
		default: void 0
	},
	type: { type: [String, Function] },
	unit: { type: [String, Number] },
	xAxisId: {
		type: [String, Number],
		default: 0
	},
	yAxisId: {
		type: [String, Number],
		default: 0
	},
	id: { type: String },
	name: { type: [String, Number] },
	class: K
};
// packages/ui-vue/node_modules/vccs/dist/es/core/line.mjs
function me({ layout: e, xAxis: t, yAxis: n, xAxisTicks: r, yAxisTicks: i, dataKey: a, bandSize: o, displayedData: s }) {
	return s.map((s, c) => {
		let l = J(U(s, a));
		return e === "horizontal" ? {
			x: v({
				axis: t,
				ticks: r,
				bandSize: o,
				entry: s,
				index: c
			}),
			y: l == null ? null : n.scale(l),
			value: l,
			payload: s
		} : {
			x: l == null ? null : t.scale(l),
			y: v({
				axis: n,
				ticks: i,
				bandSize: o,
				entry: s,
				index: c
			}),
			value: l,
			payload: s
		};
	});
}
// packages/ui-vue/node_modules/vccs/dist/es/cartesian/line/hooks/useLine.mjs
var X = Symbol("LineContext");
function he(e) {
	g(X, e);
}
function Z() {
	let e = p(X);
	if (!e) throw Error("useLineContext must be used within Line component");
	return e;
}
function ge(e, t = {}, n, i, a) {
	let o = Y(), s = W().layout, c = W().capabilities, u = le("v-charts-line"), d = r(() => e.id || u), { needClip: f } = re(() => e.xAxisId, () => e.yAxisId), p = r(() => (s.value === "horizontal" || s.value === "vertical") && c.value.series.includes("line")), m = r(() => o.axis("xAxis", e.xAxisId)), h = r(() => o.axis("yAxis", e.yAxisId)), g = r(() => {
		let t = m.value.withScale.value, n = h.value.withScale.value, r = m.value.graphicalTicks.value, i = h.value.graphicalTicks.value, a = o.dataRange.displayedData(e);
		if (t && n && r?.length && i?.length && a) return me({
			layout: s.value,
			xAxis: t,
			yAxis: n,
			xAxisTicks: r,
			yAxisTicks: i,
			dataKey: e.dataKey,
			bandSize: (s.value === "horizontal" ? m.value : h.value).bandSize.value,
			displayedData: a
		});
	}), _ = r(() => ee(e.dot)), v = {
		clipPathId: d,
		layout: s,
		points: r(() => g.value),
		props: e,
		attrs: t,
		lineData: g,
		needClip: f,
		clipDot: _,
		shapeSlot: n,
		dotSlot: i,
		labelSlot: a,
		labelData: l(void 0)
	};
	return he(v), {
		shouldRender: p,
		needClip: f,
		lineData: g,
		points: v.points,
		clipPathId: d,
		labelData: r(() => v.labelData.value?.value)
	};
}
// packages/ui-vue/node_modules/vccs/dist/es/cartesian/line/StaticLine.mjs
var _e = /* @__PURE__ */ m({
	name: "LineDots",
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
		opacities: {
			type: Array,
			default: () => []
		},
		points: {
			type: Array,
			default: () => []
		}
	},
	setup(t) {
		let n = _.use(), { clipPathId: r, clipDot: i, props: a, attrs: o, needClip: s, dotSlot: c } = Z(), l = L(n), u = fe((e) => {
			let n = t.points[e];
			if (n && !t.exiting[e]) return {
				point: n,
				index: t.indices[e] ?? e
			};
		}, {
			click: ({ point: e, index: t }, n, r) => l(e, t).onClick(r),
			mouseenter: ({ point: e, index: t }, n, r) => l(e, t).onMouseenter(r),
			mouseleave: ({ point: e, index: t }, n, r) => l(e, t).onMouseleave(r)
		});
		return () => {
			let { points: n } = t;
			if (!y(n, a.dot)) return null;
			let l = typeof a.dot == "object" && a.dot !== null ? a.dot : {}, d = {
				fill: "var(--v-charts-background, #fff)",
				stroke: a.stroke,
				"stroke-width": a.strokeWidth,
				...l
			};
			return e(x, h({ class: "v-charts-line-dots" }, u, { "clip-path": s.value ? `url(#clipPath-${i.value ? "" : "dots-"}${r.value})` : void 0 }), { default: () => [n?.map((n, r) => {
				let a = t.indices[r] ?? r, s = t.exiting[r];
				return e("g", {
					key: t.keys[r],
					"data-v-charts-item-index": s ? void 0 : r,
					opacity: t.opacities[r],
					"pointer-events": s ? "none" : void 0
				}, [c ? c({
					...d,
					...o,
					cx: n.x,
					cy: n.y,
					index: a,
					value: n.value,
					payload: n.payload
				}) : e(z, h({ r: 3 }, d, o, {
					cx: n.x,
					cy: n.y,
					class: "v-charts-line-dot",
					clipDot: i.value
				}), null)]);
			})] });
		};
	}
}), Q = /* @__PURE__ */ m({
	name: "StaticLine",
	setup() {
		let t = _.use(), { points: n, clipPathId: i, layout: a, attrs: s, props: c, needClip: l, shapeSlot: u, labelSlot: d, labelData: f } = Z(), p = I(t, () => n.value ?? []), m = W().offset, g = Y(), v = r(() => a.value === "vertical" ? g.axis("yAxis", c.yAxisId).settings.value : g.axis("xAxis", c.xAxisId).settings.value), y = B(() => c.hide ? [] : n.value, {
			key: (e, t) => {
				let n = v.value?.dataKey, r = n == null ? void 0 : b(e.payload, n);
				return r == null ? t : String(r);
			},
			isActive: () => c.isAnimationActive !== !1,
			transition: () => c.transition,
			entrance: () => ce(D(n.value ?? [])),
			entranceAfterHydration: !0,
			onStart: () => t("animation-start"),
			onEnd: () => t("animation-end")
		}), S = r(() => A(y.points.value)), C = r(() => te(y.items.value.map((e) => {
			let t = M(e);
			return {
				...e.value.point,
				key: e.key,
				...t == null ? {} : { opacity: t }
			};
		}), y.reveal.value, (e, t) => S.value[t]));
		f.value = C;
		let T = r(() => {
			let e = y.reveal.value;
			return e >= 1 ? [] : S.value.map((t) => t == null ? 0 : Math.min(1, Math.max(0, (e - t) / .04)));
		});
		return () => {
			let t = {
				...s,
				fill: "none",
				stroke: c.stroke,
				"stroke-width": c.strokeWidth,
				points: y.points.value,
				connectNulls: c.connectNulls,
				type: c.type,
				layout: a.value === "vertical" ? "vertical" : "horizontal",
				class: "v-charts-line-curve"
			}, n = y.reveal.value, r = n < 1 && !u ? {
				...t,
				pathLength: 1,
				"stroke-dasharray": `${n} 1`
			} : t, f = `line-anim-${i.value}`, g = typeof c.label == "object" ? c.label : {};
			return e(o, null, [
				e("defs", null, [e(R, {
					id: f,
					progress: y.reveal.value,
					vertical: a.value === "vertical",
					x: m.value.left - 8,
					y: m.value.top - 8,
					width: m.value.width + 16,
					height: m.value.height + 16
				}, null)]),
				e("g", { "clip-path": n < 1 && u ? `url(#${f})` : void 0 }, [e(x, h(p, { "clip-path": l.value ? `url(#clipPath-${i.value})` : void 0 }), { default: () => [y.points.value.length > 1 && (u ? u(t) : e(ue, r, null))] }), e(_e, {
					points: y.points.value,
					keys: y.items.value.map((e) => e.key),
					indices: y.items.value.map((e) => e.value.index),
					exiting: y.items.value.map((e) => e.phase === "exit"),
					opacities: T.value
				}, null)]),
				(c.label || d) && e(w, h(g, {
					data: C.value,
					dataKey: c.dataKey
				}), d ? { label: d } : void 0)
			]);
		};
	}
}), ve = /* @__PURE__ */ m({
	name: "LineView",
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
		let r = t.item, a = t.svgAttrs, c = t.data, { shouldRender: l, needClip: u, clipPathId: d, lineData: f, points: p, labelData: m } = ge(s({
			...i(r),
			data: c
		}), a, n.shape, n.dot, n.label), h = I(_.use(), () => f.value ?? []), g = ae(), v = de("graphical");
		return T(m), () => {
			if (!l.value) return null;
			let t = r.hide ? void 0 : n.default?.(), i = e(o, null, [e(x, {
				"data-slot": "series",
				class: ["v-charts-line", r.class]
			}, { default: () => [
				u.value && e("defs", null, [e(ie, {
					clipPathId: d.value,
					xAxisId: r.xAxisId,
					yAxisId: r.yAxisId
				}, null), e(P, {
					clipPathId: d.value,
					dot: r.dot
				}, null)]),
				e(Q, null, null),
				t
			] }), e(x, h, { default: () => [!r.hide && e(V, {
				points: f.value ?? [],
				mainColor: E("line", r),
				itemDataKey: r.dataKey,
				activeDot: r.activeDot,
				isAnimationActive: r.isAnimationActive
			}, { activeDot: n.activeDot })] })]);
			return g(i, v);
		};
	}
}), ye = /* @__PURE__ */ S(/* @__PURE__ */ m({
	name: "Line",
	emits: _.emits,
	props: pe,
	inheritAttrs: !1,
	slots: Object,
	setup(e, { attrs: t, slots: n, emit: r }) {
		let i = C(e, ["stroke"]);
		_.provide(r);
		let { data: a } = k(i, "line"), o = q(ve);
		return () => f(o, {
			item: i,
			svgAttrs: t,
			data: a
		}, n);
	}
})), $ = F({
	chartName: "LineChart",
	categoryScale: "point",
	series: ["line"],
	defaultTooltipEventType: "axis",
	validateTooltipEventTypes: ["axis", "item"]
}), be = /* @__PURE__ */ S(m({
	...$,
	props: j,
	setup: (e, t) => $.setup(e, t)
})), xe = { class: "mgc:flex mgc:w-full mgc:flex-col mgc:gap-3" }, Se = /* @__PURE__ */ m({
	__name: "legend",
	setup(i) {
		let s = [
			"Пн",
			"Вт",
			"Ср",
			"Чт",
			"Пт"
		].map((e, t) => ({
			day: e,
			line1: 78 + t,
			line2: 84 - t * 2,
			line3: 70 + t * 5 % 9
		})), l = [
			{
				key: "line1",
				label: "Линия 1",
				color: "var(--chart-1)"
			},
			{
				key: "line2",
				label: "Линия 2",
				color: "var(--chart-2)"
			},
			{
				key: "line3",
				label: "Линия 3",
				color: "var(--chart-3)"
			}
		], f = {
			line1: { label: "Линия 1" },
			line2: { label: "Линия 2" },
			line3: { label: "Линия 3" }
		}, { hidden: p, toggle: m, only: h, reset: g, setHover: _, opacity: v } = oe(l.map((e) => e.key)), y = r(() => l.filter((e) => !p.value.has(e.key)));
		return (r, i) => (u(), c("div", xe, [e(d(H), {
			items: l,
			hidden: d(p),
			mark: "line",
			onToggle: d(m),
			onOnly: d(h),
			onHover: d(_),
			onReset: d(g)
		}, null, 8, [
			"hidden",
			"onToggle",
			"onOnly",
			"onHover",
			"onReset"
		]), e(d(G), {
			config: f,
			class: "mgc:aspect-auto mgc:h-64 mgc:w-full"
		}, {
			default: t(() => [e(d(be), {
				data: d(s),
				margin: {
					top: 8,
					right: 8,
					bottom: 0,
					left: 0
				}
			}, {
				default: t(() => [
					e(d(N), { vertical: !1 }),
					e(d(ne), {
						"data-key": "day",
						"tick-line": !1,
						"axis-line": !1
					}),
					e(d(O), {
						"tick-line": !1,
						"axis-line": !1,
						width: 40,
						domain: [60, 90],
						ticks: [
							60,
							70,
							80,
							90
						]
					}),
					e(d(se)),
					(u(!0), c(o, null, a(y.value, (e) => (u(), n(d(ye), {
						key: e.key,
						type: "linear",
						"data-key": e.key,
						stroke: e.color,
						"stroke-width": 2,
						"stroke-opacity": d(v)(e.key),
						dot: !1
					}, null, 8, [
						"data-key",
						"stroke",
						"stroke-opacity"
					]))), 128))
				]),
				_: 1
			}, 8, ["data"])]),
			_: 1
		})]));
	}
});
export { Se as default };
