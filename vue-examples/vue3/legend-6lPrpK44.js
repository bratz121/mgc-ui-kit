import { $ as e, $t as t, Gt as n, It as r, J as i, K as a, St as o, V as s, X as c, Xt as l, bt as u, it as d, ot as f, tn as p, tt as m, ut as h, xt as g } from "./PopperRoot-C2lkHtXO.js";
import { A as _, C as v, E as y, F as b, I as x, L as S, M as C, N as w, P as T, T as E, _ as ee, a as te, b as ne, c as re, f as D, h as O, i as k, l as A, m as j, n as M, p as N, r as P, s as F, t as I } from "./chartRoot-D1MnRM_9.js";
import { a as L, i as R, n as z, o as B, r as V, t as H } from "./ActivePoints-Bf9-4ua8.js";
import { Co as U, La as W, Ma as G, Q as K, Qn as ie, So as q, Xa as J, _o as Y, ao as ae, as as oe, et as se, io as ce, oo as le, ps as ue, wa as de } from "./isolated-Bg_zYGkT.js";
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
		let l = ue(ce(s, a));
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
	let e = f(X);
	if (!e) throw Error("useLineContext must be used within Line component");
	return e;
}
function ge(e, t = {}, n, r, i) {
	let o = W(), s = J().layout, c = J().capabilities, u = q("v-charts-line"), d = a(() => e.id || u), { needClip: f } = ne(() => e.xAxisId, () => e.yAxisId), p = a(() => (s.value === "horizontal" || s.value === "vertical") && c.value.series.includes("line")), m = a(() => o.axis("xAxis", e.xAxisId)), h = a(() => o.axis("yAxis", e.yAxisId)), g = a(() => {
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
	}), _ = a(() => E(e.dot)), v = {
		clipPathId: d,
		layout: s,
		points: a(() => g.value),
		props: e,
		attrs: t,
		lineData: g,
		needClip: f,
		clipDot: _,
		shapeSlot: n,
		dotSlot: r,
		labelSlot: i,
		labelData: l(void 0)
	};
	return he(v), {
		shouldRender: p,
		needClip: f,
		lineData: g,
		points: v.points,
		clipPathId: d,
		labelData: a(() => v.labelData.value?.value)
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
		let n = _.use(), { clipPathId: r, clipDot: i, props: a, attrs: o, needClip: s, dotSlot: c } = Z(), l = R(n), u = fe((e) => {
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
				}) : e(B, h({ r: 3 }, d, o, {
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
		let t = _.use(), { points: n, clipPathId: r, layout: i, attrs: o, props: c, needClip: l, shapeSlot: u, labelSlot: d, labelData: f } = Z(), p = L(t, () => n.value ?? []), m = J().offset, g = W(), v = a(() => i.value === "vertical" ? g.axis("yAxis", c.yAxisId).settings.value : g.axis("xAxis", c.xAxisId).settings.value), y = V(() => c.hide ? [] : n.value, {
			key: (e, t) => {
				let n = v.value?.dataKey, r = n == null ? void 0 : b(e.payload, n);
				return r == null ? t : String(r);
			},
			isActive: () => c.isAnimationActive !== !1,
			transition: () => c.transition,
			entrance: () => G(O(n.value ?? [])),
			entranceAfterHydration: !0,
			onStart: () => t("animation-start"),
			onEnd: () => t("animation-end")
		}), S = a(() => j(y.points.value)), C = a(() => ee(y.items.value.map((e) => {
			let t = N(e);
			return {
				...e.value.point,
				key: e.key,
				...t == null ? {} : { opacity: t }
			};
		}), y.reveal.value, (e, t) => S.value[t]));
		f.value = C;
		let T = a(() => {
			let e = y.reveal.value;
			return e >= 1 ? [] : S.value.map((t) => t == null ? 0 : Math.min(1, Math.max(0, (e - t) / .04)));
		});
		return () => {
			let t = {
				...o,
				fill: "none",
				stroke: c.stroke,
				"stroke-width": c.strokeWidth,
				points: y.points.value,
				connectNulls: c.connectNulls,
				type: c.type,
				layout: i.value === "vertical" ? "vertical" : "horizontal",
				class: "v-charts-line-curve"
			}, n = y.reveal.value, a = n < 1 && !u ? {
				...t,
				pathLength: 1,
				"stroke-dasharray": `${n} 1`
			} : t, f = `line-anim-${r.value}`, g = typeof c.label == "object" ? c.label : {};
			return e(s, null, [
				e("defs", null, [e(z, {
					id: f,
					progress: y.reveal.value,
					vertical: i.value === "vertical",
					x: m.value.left - 8,
					y: m.value.top - 8,
					width: m.value.width + 16,
					height: m.value.height + 16
				}, null)]),
				e("g", { "clip-path": n < 1 && u ? `url(#${f})` : void 0 }, [e(x, h(p, { "clip-path": l.value ? `url(#clipPath-${r.value})` : void 0 }), { default: () => [y.points.value.length > 1 && (u ? u(t) : e(U, a, null))] }), e(_e, {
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
	setup(r, { slots: i }) {
		let a = r.item, o = r.svgAttrs, c = r.data, { shouldRender: l, needClip: u, clipPathId: d, lineData: f, points: p, labelData: m } = ge(n({
			...t(a),
			data: c
		}), o, i.shape, i.dot, i.label), h = L(_.use(), () => f.value ?? []), g = ae(), v = Y("graphical");
		return T(m), () => {
			if (!l.value) return null;
			let t = a.hide ? void 0 : i.default?.(), n = e(s, null, [e(x, {
				"data-slot": "series",
				class: ["v-charts-line", a.class]
			}, { default: () => [
				u.value && e("defs", null, [e(re, {
					clipPathId: d.value,
					xAxisId: a.xAxisId,
					yAxisId: a.yAxisId
				}, null), e(F, {
					clipPathId: d.value,
					dot: a.dot
				}, null)]),
				e(Q, null, null),
				t
			] }), e(x, h, { default: () => [!a.hide && e(H, {
				points: f.value ?? [],
				mainColor: D("line", a),
				itemDataKey: a.dataKey,
				activeDot: a.activeDot,
				isAnimationActive: a.isAnimationActive
			}, { activeDot: i.activeDot })] })]);
			return g(n, v);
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
		let { data: a } = A(i, "line"), o = le(ve);
		return () => d(o, {
			item: i,
			svgAttrs: t,
			data: a
		}, n);
	}
})), $ = I({
	chartName: "LineChart",
	categoryScale: "point",
	series: ["line"],
	defaultTooltipEventType: "axis",
	validateTooltipEventTypes: ["axis", "item"]
}), be = /* @__PURE__ */ S(m({
	...$,
	props: M,
	setup: (e, t) => $.setup(e, t)
})), xe = { class: "mgc:flex mgc:w-full mgc:flex-col mgc:gap-3" }, Se = /* @__PURE__ */ m({
	__name: "legend",
	setup(t) {
		let n = [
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
		], d = {
			line1: { label: "Линия 1" },
			line2: { label: "Линия 2" },
			line3: { label: "Линия 3" }
		}, { hidden: f, toggle: m, only: h, reset: g, setHover: _, opacity: v } = de(l.map((e) => e.key)), y = a(() => l.filter((e) => !f.value.has(e.key)));
		return (t, a) => (u(), c("div", xe, [e(p(ie), {
			items: l,
			hidden: p(f),
			mark: "line",
			onToggle: p(m),
			onOnly: p(h),
			onHover: p(_),
			onReset: p(g)
		}, null, 8, [
			"hidden",
			"onToggle",
			"onOnly",
			"onHover",
			"onReset"
		]), e(p(K), {
			config: d,
			class: "mgc:aspect-auto mgc:h-64 mgc:w-full"
		}, {
			default: r(() => [e(p(be), {
				data: p(n),
				margin: {
					top: 8,
					right: 8,
					bottom: 0,
					left: 0
				}
			}, {
				default: r(() => [
					e(p(P), { vertical: !1 }),
					e(p(te), {
						"data-key": "day",
						"tick-line": !1,
						"axis-line": !1
					}),
					e(p(k), {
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
					e(p(se)),
					(u(!0), c(s, null, o(y.value, (e) => (u(), i(p(ye), {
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
