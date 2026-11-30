import { C as e, Ct as t, Ft as n, J as r, bt as i, en as a, tt as o, ut as s, y as c } from "./PopperContent-DU5zgYLn.js";
import { t as l } from "./useForwardProps-BZfjlfom.js";
import { t as u } from "./useGraceArea-YzI_0DR3.js";
import { a as d, n as f } from "./TooltipRoot-BNKz8WCO.js";
import { t as p } from "./TooltipContentImpl-BZBcbDi3.js";
// packages/ui-vue2/dist/lib/vendor/reka-ui/dist/Tooltip/TooltipContentHoverable.js
var m = /* @__PURE__ */ o({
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
	setup(o) {
		let m = l(o), { forwardRef: h, currentElement: g } = c(), { trigger: _, onClose: v } = f(), y = d(), { isPointerInTransit: b, onPointerExit: x } = u(_, g);
		return y.isPointerInTransitRef = b, x(() => {
			v();
		}), e(g, "pointermove", (e) => {
			let t = g.value;
			t && e.pointerType !== "touch" && t.ownerDocument.elementsFromPoint?.(e.clientX, e.clientY).some((e) => {
				if (t.contains(e)) return !1;
				let n = e.closest("[data-grace-area-trigger]");
				return !!n && n !== _.value;
			}) && v();
		}), (e, o) => (i(), r(p, s({ ref: a(h) }, a(m)), {
			default: n(() => [t(e.$slots, "default")]),
			_: 3
		}, 16));
	}
});
export { m as default };
