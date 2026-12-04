import { Ct as e, J as t, K as n, Kt as r, Lt as i, St as a, V as o, X as s, Zt as c, at as l, dt as u, en as d, et as f, nn as p, nt as m, st as h, xt as g } from "./PopperRoot-B1MCp0uD.js";
import { A as _, C as v, E as y, F as b, I as x, L as S, M as C, N as w, P as T, T as ee, _ as te, a as ne, b as re, c as ie, f as E, h as D, i as O, l as k, m as A, n as j, p as M, r as N, s as P, t as F } from "./chartRoot-DOZiQ-g8.js";
import { a as I, i as L, n as R, o as z, r as B, t as V } from "./ActivePoints-BeEovqOd.js";
import { As as H, Ks as U, Lc as W, Os as G, Vs as ae, bs as K, dt as q, jr as J, kc as oe, ks as se, lt as ce, ns as le, qo as ue, qs as de, ss as Y } from "./isolated-CnIcWZmI.js";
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
	class: oe
};
// packages/ui-vue/node_modules/vccs/dist/es/core/line.mjs
function me({ layout: e, xAxis: t, yAxis: n, xAxisTicks: r, yAxisTicks: i, dataKey: a, bandSize: o, displayedData: s }) {
	return s.map((s, c) => {
		let l = W(G(s, a));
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
	a(X, e);
}
function Z() {
	let e = h(X);
	if (!e) throw Error("useLineContext must be used within Line component");
	return e;
}
function ge(e, t = {}, r, i, a) {
	let o = Y(), s = K().layout, l = K().capabilities, u = U("v-charts-line"), d = n(() => e.id || u), { needClip: f } = re(() => e.xAxisId, () => e.yAxisId), p = n(() => (s.value === "horizontal" || s.value === "vertical") && l.value.series.includes("line")), m = n(() => o.axis("xAxis", e.xAxisId)), h = n(() => o.axis("yAxis", e.yAxisId)), g = n(() => {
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
	}), _ = n(() => ee(e.dot)), v = {
		clipPathId: d,
		layout: s,
		points: n(() => g.value),
		props: e,
		attrs: t,
		lineData: g,
		needClip: f,
		clipDot: _,
		shapeSlot: r,
		dotSlot: i,
		labelSlot: a,
		labelData: c(void 0)
	};
	return he(v), {
		shouldRender: p,
		needClip: f,
		lineData: g,
		points: v.points,
		clipPathId: d,
		labelData: n(() => v.labelData.value?.value)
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
	setup(e) {
		let t = _.use(), { clipPathId: n, clipDot: r, props: i, attrs: a, needClip: o, dotSlot: s } = Z(), c = L(t), l = fe((t) => {
			let n = e.points[t];
			if (n && !e.exiting[t]) return {
				point: n,
				index: e.indices[t] ?? t
			};
		}, {
			click: ({ point: e, index: t }, n, r) => c(e, t).onClick(r),
			mouseenter: ({ point: e, index: t }, n, r) => c(e, t).onMouseenter(r),
			mouseleave: ({ point: e, index: t }, n, r) => c(e, t).onMouseleave(r)
		});
		return () => {
			let { points: t } = e;
			if (!y(t, i.dot)) return null;
			let c = typeof i.dot == "object" && i.dot !== null ? i.dot : {}, d = {
				fill: "var(--v-charts-background, #fff)",
				stroke: i.stroke,
				"stroke-width": i.strokeWidth,
				...c
			};
			return f(x, u({ class: "v-charts-line-dots" }, l, { "clip-path": o.value ? `url(#clipPath-${r.value ? "" : "dots-"}${n.value})` : void 0 }), { default: () => [t?.map((t, n) => {
				let i = e.indices[n] ?? n, o = e.exiting[n];
				return f("g", {
					key: e.keys[n],
					"data-v-charts-item-index": o ? void 0 : n,
					opacity: e.opacities[n],
					"pointer-events": o ? "none" : void 0
				}, [s ? s({
					...d,
					...a,
					cx: t.x,
					cy: t.y,
					index: i,
					value: t.value,
					payload: t.payload
				}) : f(z, u({ r: 3 }, d, a, {
					cx: t.x,
					cy: t.y,
					class: "v-charts-line-dot",
					clipDot: r.value
				}), null)]);
			})] });
		};
	}
}), Q = /* @__PURE__ */ m({
	name: "StaticLine",
	setup() {
		let e = _.use(), { points: t, clipPathId: r, layout: i, attrs: a, props: s, needClip: c, shapeSlot: l, labelSlot: d, labelData: p } = Z(), m = I(e, () => t.value ?? []), h = K().offset, g = Y(), v = n(() => i.value === "vertical" ? g.axis("yAxis", s.yAxisId).settings.value : g.axis("xAxis", s.xAxisId).settings.value), y = B(() => s.hide ? [] : t.value, {
			key: (e, t) => {
				let n = v.value?.dataKey, r = n == null ? void 0 : b(e.payload, n);
				return r == null ? t : String(r);
			},
			isActive: () => s.isAnimationActive !== !1,
			transition: () => s.transition,
			entrance: () => le(D(t.value ?? [])),
			entranceAfterHydration: !0,
			onStart: () => e("animation-start"),
			onEnd: () => e("animation-end")
		}), S = n(() => A(y.points.value)), C = n(() => te(y.items.value.map((e) => {
			let t = M(e);
			return {
				...e.value.point,
				key: e.key,
				...t == null ? {} : { opacity: t }
			};
		}), y.reveal.value, (e, t) => S.value[t]));
		p.value = C;
		let T = n(() => {
			let e = y.reveal.value;
			return e >= 1 ? [] : S.value.map((t) => t == null ? 0 : Math.min(1, Math.max(0, (e - t) / .04)));
		});
		return () => {
			let e = {
				...a,
				fill: "none",
				stroke: s.stroke,
				"stroke-width": s.strokeWidth,
				points: y.points.value,
				connectNulls: s.connectNulls,
				type: s.type,
				layout: i.value === "vertical" ? "vertical" : "horizontal",
				class: "v-charts-line-curve"
			}, t = y.reveal.value, n = t < 1 && !l ? {
				...e,
				pathLength: 1,
				"stroke-dasharray": `${t} 1`
			} : e, p = `line-anim-${r.value}`, g = typeof s.label == "object" ? s.label : {};
			return f(o, null, [
				f("defs", null, [f(R, {
					id: p,
					progress: y.reveal.value,
					vertical: i.value === "vertical",
					x: h.value.left - 8,
					y: h.value.top - 8,
					width: h.value.width + 16,
					height: h.value.height + 16
				}, null)]),
				f("g", { "clip-path": t < 1 && l ? `url(#${p})` : void 0 }, [f(x, u(m, { "clip-path": c.value ? `url(#clipPath-${r.value})` : void 0 }), { default: () => [y.points.value.length > 1 && (l ? l(e) : f(de, n, null))] }), f(_e, {
					points: y.points.value,
					keys: y.items.value.map((e) => e.key),
					indices: y.items.value.map((e) => e.value.index),
					exiting: y.items.value.map((e) => e.phase === "exit"),
					opacities: T.value
				}, null)]),
				(s.label || d) && f(w, u(g, {
					data: C.value,
					dataKey: s.dataKey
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
	setup(e, { slots: t }) {
		let n = e.item, i = e.svgAttrs, a = e.data, { shouldRender: s, needClip: c, clipPathId: l, lineData: u, points: p, labelData: m } = ge(r({
			...d(n),
			data: a
		}), i, t.shape, t.dot, t.label), h = I(_.use(), () => u.value ?? []), g = se(), v = ae("graphical");
		return T(m), () => {
			if (!s.value) return null;
			let e = n.hide ? void 0 : t.default?.(), r = f(o, null, [f(x, {
				"data-slot": "series",
				class: ["v-charts-line", n.class]
			}, { default: () => [
				c.value && f("defs", null, [f(ie, {
					clipPathId: l.value,
					xAxisId: n.xAxisId,
					yAxisId: n.yAxisId
				}, null), f(P, {
					clipPathId: l.value,
					dot: n.dot
				}, null)]),
				f(Q, null, null),
				e
			] }), f(x, h, { default: () => [!n.hide && f(V, {
				points: u.value ?? [],
				mainColor: E("line", n),
				itemDataKey: n.dataKey,
				activeDot: n.activeDot,
				isAnimationActive: n.isAnimationActive
			}, { activeDot: t.activeDot })] })]);
			return g(r, v);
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
		let { data: a } = k(i, "line"), o = H(ve);
		return () => l(o, {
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
	setup(r) {
		let a = [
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
		})), c = [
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
		], l = {
			line1: { label: "Линия 1" },
			line2: { label: "Линия 2" },
			line3: { label: "Линия 3" }
		}, { hidden: u, toggle: d, only: m, reset: h, setHover: _, opacity: v } = ue(c.map((e) => e.key)), y = n(() => c.filter((e) => !u.value.has(e.key)));
		return (n, r) => (g(), s("div", xe, [f(p(J), {
			items: c,
			hidden: p(u),
			mark: "line",
			onToggle: p(d),
			onOnly: p(m),
			onHover: p(_),
			onReset: p(h)
		}, null, 8, [
			"hidden",
			"onToggle",
			"onOnly",
			"onHover",
			"onReset"
		]), f(p(ce), {
			config: l,
			class: "mgc:aspect-auto mgc:h-64 mgc:w-full"
		}, {
			default: i(() => [f(p(be), {
				data: p(a),
				margin: {
					top: 8,
					right: 8,
					bottom: 0,
					left: 0
				}
			}, {
				default: i(() => [
					f(p(N), { vertical: !1 }),
					f(p(ne), {
						"data-key": "day",
						"tick-line": !1,
						"axis-line": !1
					}),
					f(p(O), {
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
					f(p(q)),
					(g(!0), s(o, null, e(y.value, (e) => (g(), t(p(ye), {
						key: e.key,
						type: "linear",
						"data-key": e.key,
						stroke: e.color,
						"stroke-width": 2,
						"stroke-opacity": p(v)(e.key),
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
