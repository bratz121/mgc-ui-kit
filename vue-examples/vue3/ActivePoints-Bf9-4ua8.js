import { Aa as e, Ga as t, La as n, Na as r, Pa as i, as as a, is as o, po as s } from "./isolated-Bg_zYGkT.js";
import { $ as c, K as l, Mt as u, Ut as d, Xt as f, _t as p, dt as m, qt as h, tt as g, ut as _ } from "./PopperRoot-C2lkHtXO.js";
import { I as v, v as y, y as b } from "./chartRoot-D1MnRM_9.js";
// packages/ui-vue/node_modules/vccs/dist/es/shape/Dot.mjs
var x = /* @__PURE__ */ g({
	name: "Dot",
	props: {
		cx: { type: [Number, String] },
		cy: { type: [Number, String] },
		r: { type: [Number, String] },
		clipDot: { type: Boolean },
		class: a
	},
	inheritAttrs: !1,
	setup(e, { attrs: t }) {
		return () => {
			let { cx: n, cy: r, r: i } = e;
			return n === +n && r === +r && i === +i ? c("circle", _(o(t), {
				class: ["v-charts-dot", e.class],
				cx: n,
				cy: r,
				r: i
			}), null) : null;
		};
	}
});
// packages/ui-vue/node_modules/vccs/dist/es/events/usePointEvents.mjs
function S(e) {
	let r = n().tooltip, i = t();
	return (t, n) => {
		let a = () => ({
			configuration: i?.value,
			index: n,
			coordinate: {
				x: t.x,
				y: t.y
			}
		});
		return {
			onClick: (i) => {
				r.activate("click", {
					...a(),
					type: "item"
				}), e("click", t, n, i);
			},
			onMouseenter: (i) => {
				r.activate("hover", {
					...a(),
					type: "item"
				}), e("mouseenter", t, n, i);
			},
			onMouseleave: (i) => {
				r.clear("hover", "item"), e("mouseleave", t, n, i);
			}
		};
	};
}
function C(e, t) {
	let r = n(), i = l(() => r.tooltip.source.active.value ? r.tooltip.target.value?.index ?? null : null), a = S(e), o = (e, n) => {
		let r = i.value ?? 0, o = t()[r];
		o && a(o, r)[e](n);
	};
	return {
		onClick: (e) => o("onClick", e),
		onMouseenter: (e) => o("onMouseenter", e),
		onMouseleave: (e) => o("onMouseleave", e)
	};
}
// packages/ui-vue/node_modules/vccs/dist/es/animation/usePointTransition.mjs
function w(e) {
	let t = [];
	return l(() => {
		let n = e();
		return n.length === t.length && n.every((e, n) => e === t[n]) ? t : t = n;
	});
}
function T(e, t) {
	let n = !1, r = b(t.onStart, t.onEnd), i = (e, t, n) => e.x === t.x && e.y === t.y ? t : {
		...t,
		x: e.x == null || t.x == null ? t.x : e.x + (t.x - e.x) * n,
		y: e.y == null || t.y == null ? t.y : e.y + (t.y - e.y) * n
	}, a = f([]), { items: o, isAnimating: s } = y(() => {
		if (t.hidden?.()) return a.value;
		let n = t.baseline?.();
		return e()?.map((e, t) => ({
			point: e,
			index: t,
			reveal: 1,
			baseline: typeof n == "number" ? n : n?.[t]
		}));
	}, {
		key: ({ point: e, index: n }) => t.key(e, n),
		interpolate: (e, t, n) => e.point === t.point && e.baseline === t.baseline ? e.reveal === t.reveal ? t : {
			...t,
			reveal: e.reveal + (t.reveal - e.reveal) * n
		} : {
			...t,
			point: i(e.point, t.point, n),
			baseline: typeof e.baseline == "number" && typeof t.baseline == "number" ? e.baseline + (t.baseline - e.baseline) * n : typeof e.baseline == "object" && typeof t.baseline == "object" ? i(e.baseline, t.baseline, n) : t.baseline,
			reveal: e.reveal + (t.reveal - e.reveal) * n
		},
		enterFrom: (e, { previous: t, next: r }) => {
			let i = t ?? r;
			return !n || !i ? {
				...e,
				reveal: 0
			} : {
				...e,
				point: {
					...e.point,
					x: i.point.x,
					y: i.point.y
				},
				baseline: i.baseline
			};
		},
		exitTo: (e, { previous: t, next: n }) => {
			let r = t ?? n;
			return r ? {
				...e,
				point: {
					...e.point,
					x: r.point.x,
					y: r.point.y
				},
				baseline: r.baseline
			} : {
				...e,
				reveal: 0
			};
		},
		isActive: t.isActive,
		connected: !0,
		transition: t.transition,
		entrance: t.entrance,
		keepEntrance: (e, t) => ({
			...t,
			reveal: e.reveal
		}),
		entranceAfterHydration: t.entranceAfterHydration,
		onStart: () => {
			(e()?.length || n) && r.onStart(), e()?.length && (n = !0);
		},
		onEnd: () => {
			n && r.onEnd();
		}
	});
	u(() => t.hidden?.() ?? !1, (e) => {
		if (!e) return;
		let n = t.valueAxis?.() ?? "y";
		a.value = o.value.filter((e) => e.phase !== "exit" && e.value.baseline != null).map(({ value: e }) => ({
			...e,
			point: {
				...e.point,
				[n]: typeof e.baseline == "number" ? e.baseline : e.baseline[n]
			}
		}));
	}, { flush: "sync" });
	let c = w(() => o.value.map((e) => e.value.baseline).filter((e) => typeof e == "object" && !!e));
	return {
		items: o,
		points: w(() => o.value.map((e) => e.value.point)),
		baseline: l(() => {
			let e = o.value[0]?.value.baseline;
			return typeof e == "number" ? e : c.value;
		}),
		reveal: l(() => o.value.reduce((e, t) => Math.min(e, t.value.reveal), 1)),
		isAnimating: s
	};
}
// packages/ui-vue/node_modules/vccs/dist/es/animation/SweepClip.mjs
var E = /* @__PURE__ */ g({
	props: {
		id: {
			type: String,
			required: !0
		},
		progress: {
			type: Number,
			required: !0
		},
		vertical: Boolean,
		x: {
			type: Number,
			required: !0
		},
		y: {
			type: Number,
			required: !0
		},
		width: {
			type: Number,
			required: !0
		},
		height: {
			type: Number,
			required: !0
		}
	},
	setup: (e) => () => c("clipPath", { id: e.id }, [c("rect", {
		x: e.x,
		y: e.y,
		width: e.width * (e.vertical ? 1 : e.progress),
		height: e.height * (e.vertical ? e.progress : 1)
	}, null)])
}), D = /* @__PURE__ */ g({
	props: { isAnimationActive: {
		type: Boolean,
		default: !0
	} },
	setup(t, { slots: n }) {
		let a = h(), o = e(), l = s(), u;
		return p(() => m(() => {
			let e = a.value;
			if (!e || !t.isAnimationActive || l || o.value === "reduce") return;
			let n = e.querySelector("circle"), s = n?.getAttribute("r");
			u = i(0, 1, {
				duration: r.feedback.duration,
				ease: r.feedback.ease,
				onUpdate: (t) => {
					e.style.opacity = String(t), n && s && n.setAttribute("r", String(Number(s) * t));
				}
			}), e.style.opacity = "0", n && n.setAttribute("r", "0");
		})), d(() => u?.stop()), () => c("g", { ref: a }, [n.default?.()]);
	}
}), O = /* @__PURE__ */ g({
	name: "ActivePoints",
	props: {
		isAnimationActive: {
			type: Boolean,
			default: !0
		},
		points: {
			type: Array,
			required: !0
		},
		mainColor: {
			type: String,
			default: void 0
		},
		itemDataKey: {
			type: [
				String,
				Number,
				Function
			],
			required: !0
		},
		activeDot: {
			type: [Object, Boolean],
			required: !0
		}
	},
	slots: Object,
	setup(e, { slots: r }) {
		let i = t();
		if (!i) throw Error("vccs: ActivePoints requires its series tooltip entry.");
		let a = n().tooltip.activeIndexFor(i);
		return () => {
			let t = a.value, n = t == null ? void 0 : e.points[t];
			if (t == null || n == null || e.activeDot === !1) return null;
			let i = {
				index: t,
				dataKey: e.itemDataKey,
				cx: n.x,
				cy: n.y,
				r: 4,
				fill: e.mainColor,
				"stroke-width": 2,
				stroke: "var(--v-charts-background, #fff)",
				payload: n.payload,
				value: n.value,
				...typeof e.activeDot == "object" ? e.activeDot : {}
			};
			return c(v, { class: "v-charts-active-dot" }, { default: () => [c(D, { isAnimationActive: e.isAnimationActive }, { default: () => [r.activeDot ? r.activeDot(i) : c(x, i, null)] })] });
		};
	}
});
export { C as a, S as i, E as n, x as o, T as r, O as t };
