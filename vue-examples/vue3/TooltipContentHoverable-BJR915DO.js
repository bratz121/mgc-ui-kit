import { Ct as e, Ft as t, J as n, b as r, bt as i, d as a, en as o, tt as s, ut as c } from "./PopperRoot-DIwaw-Cj.js";
import { t as l } from "./useForwardProps-CO7OjR_w.js";
import { t as u } from "./useGraceArea-B82q4hnr.js";
import { a as d, n as f } from "./TooltipRoot-DQZOMLo_.js";
import { t as p } from "./TooltipContentImpl-CZJ-MAJI.js";
// packages/ui-vue/node_modules/reka-ui/dist/Tooltip/TooltipContentHoverable.js
var m = /* @__PURE__ */ s({
	__name: "TooltipContentHoverable",
	props: {
		ariaLabel: {
			type: String,
			required: !1
		},
		asChild: {
			type: Boolean,
			required: !1
		},
		as: {
			type: [
				String,
				Object,
				Function
			],
			required: !1
		},
		side: {
			type: null,
			required: !1
		},
		sideOffset: {
			type: Number,
			required: !1
		},
		fallbackAxisSideDirection: {
			type: String,
			required: !1
		},
		align: {
			type: null,
			required: !1
		},
		alignOffset: {
			type: Number,
			required: !1
		},
		avoidCollisions: {
			type: Boolean,
			required: !1
		},
		collisionBoundary: {
			type: null,
			required: !1
		},
		collisionPadding: {
			type: [Number, Object],
			required: !1
		},
		arrowPadding: {
			type: Number,
			required: !1
		},
		sticky: {
			type: String,
			required: !1
		},
		hideWhenDetached: {
			type: Boolean,
			required: !1
		},
		positionStrategy: {
			type: String,
			required: !1
		},
		updatePositionStrategy: {
			type: String,
			required: !1
		}
	},
	setup(s) {
		let m = l(s), { forwardRef: h, currentElement: g } = a(), { trigger: _, onClose: v } = f(), y = d(), { isPointerInTransit: b, onPointerExit: x } = u(_, g);
		return y.isPointerInTransitRef = b, x(() => {
			v();
		}), r(g, "pointermove", (e) => {
			let t = g.value;
			t && e.pointerType !== "touch" && t.ownerDocument.elementsFromPoint?.(e.clientX, e.clientY).some((e) => {
				if (t.contains(e)) return !1;
				let n = e.closest("[data-grace-area-trigger]");
				return !!n && n !== _.value;
			}) && v();
		}), (r, a) => (i(), n(p, c({ ref: o(h) }, o(m)), {
			default: t(() => [e(r.$slots, "default")]),
			_: 3
		}, 16));
	}
});
export { m as default };
