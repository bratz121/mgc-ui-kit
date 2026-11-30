import { Ho as e, Uo as t, Za as n, _a as r, ka as i, ma as a, va as o, xa as s } from "./isolated-S2RZvPgx.js";
import { $ as c, Ht as l, K as u, Kt as d, Yt as f, _t as p, dt as m, jt as h, tt as g, ut as _ } from "./PopperRoot-DIwaw-Cj.js";
import { I as v, v as y, y as b } from "./chartRoot-DnV-sqM_.js";
// packages/ui-vue/node_modules/vccs/dist/es/shape/Dot.mjs
var x = /* @__PURE__ */ g({
	name: "Dot",
	props: {
		cx: { type: [Number, String] },
		cy: { type: [Number, String] },
		r: { type: [Number, String] },
		clipDot: { type: Boolean },
		class: t
	},
	inheritAttrs: !1,
	setup(t, { attrs: n }) {
		return () => {
			let { cx: r, cy: i, r: a } = t;
			return r === +r && i === +i && a === +a ? c("circle", _(e(n), {
				class: ["v-charts-dot", t.class],
				cx: r,
				cy: i,
				r: a
			}), null) : null;
		};
	}
});
// packages/ui-vue/node_modules/vccs/dist/es/events/usePointEvents.mjs
function S(e) {
	let t = s().tooltip, n = i();
	return (r, i) => {
		let a = () => ({
			configuration: n?.value,
			index: i,
			coordinate: {
				x: r.x,
				y: r.y
			}
		});
		return {
			onClick: (n) => {
				t.activate("click", {
					...a(),
					type: "item"
				}), e("click", r, i, n);
			},
			onMouseenter: (n) => {
				t.activate("hover", {
					...a(),
					type: "item"
				}), e("mouseenter", r, i, n);
			},
			onMouseleave: (n) => {
				t.clear("hover", "item"), e("mouseleave", r, i, n);
			}
		};
	};
}
function C(e, t) {
	let n = s(), r = u(() => n.tooltip.source.active.value ? n.tooltip.target.value?.index ?? null : null), i = S(e), a = (e, n) => {
		let a = r.value ?? 0, o = t()[a];
		o && i(o, a)[e](n);
	};
	return {
		onClick: (e) => a("onClick", e),
		onMouseenter: (e) => a("onMouseenter", e),
		onMouseleave: (e) => a("onMouseleave", e)
	};
}
// packages/ui-vue/node_modules/vccs/dist/es/animation/usePointTransition.mjs
function w(e) {
	let t = [];
	return u(() => {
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
	h(() => t.hidden?.() ?? !1, (e) => {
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
		baseline: u(() => {
			let e = o.value[0]?.value.baseline;
			return typeof e == "number" ? e : c.value;
		}),
		reveal: u(() => o.value.reduce((e, t) => Math.min(e, t.value.reveal), 1)),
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
	setup(e, { slots: t }) {
		let i = d(), s = a(), u = n(), f;
		return p(() => m(() => {
			let t = i.value;
			if (!t || !e.isAnimationActive || u || s.value === "reduce") return;
			let n = t.querySelector("circle"), a = n?.getAttribute("r");
			f = o(0, 1, {
				duration: r.feedback.duration,
				ease: r.feedback.ease,
				onUpdate: (e) => {
					t.style.opacity = String(e), n && a && n.setAttribute("r", String(Number(a) * e));
				}
			}), t.style.opacity = "0", n && n.setAttribute("r", "0");
		})), l(() => f?.stop()), () => c("g", { ref: i }, [t.default?.()]);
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
	setup(e, { slots: t }) {
		let n = i();
		if (!n) throw Error("vccs: ActivePoints requires its series tooltip entry.");
		let r = s().tooltip.activeIndexFor(n);
		return () => {
			let n = r.value, i = n == null ? void 0 : e.points[n];
			if (n == null || i == null || e.activeDot === !1) return null;
			let a = {
				index: n,
				dataKey: e.itemDataKey,
				cx: i.x,
				cy: i.y,
				r: 4,
				fill: e.mainColor,
				"stroke-width": 2,
				stroke: "var(--v-charts-background, #fff)",
				payload: i.payload,
				value: i.value,
				...typeof e.activeDot == "object" ? e.activeDot : {}
			};
			return c(v, { class: "v-charts-active-dot" }, { default: () => [c(D, { isAnimationActive: e.isAnimationActive }, { default: () => [t.activeDot ? t.activeDot(a) : c(x, a, null)] })] });
		};
	}
});
export { C as a, S as i, E as n, x as o, T as r, O as t };
