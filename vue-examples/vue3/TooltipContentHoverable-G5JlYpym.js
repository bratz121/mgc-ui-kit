import { J as e, Lt as t, b as n, d as r, dt as i, nn as a, nt as o, wt as s, xt as c } from "./PopperRoot-B1MCp0uD.js";
import { t as l } from "./useForwardProps-cf3ZP22z.js";
import { t as u } from "./useGraceArea-1KtVmSc5.js";
import { a as d, n as f } from "./TooltipRoot-DuQg25Mj.js";
import { t as p } from "./TooltipContentImpl-bgtm7vji.js";
// packages/ui-vue/node_modules/reka-ui/dist/Tooltip/TooltipContentHoverable.js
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
		let m = l(o), { forwardRef: h, currentElement: g } = r(), { trigger: _, onClose: v } = f(), y = d(), { isPointerInTransit: b, onPointerExit: x } = u(_, g);
		return y.isPointerInTransitRef = b, x(() => {
			v();
		}), n(g, "pointermove", (e) => {
			let t = g.value;
			t && e.pointerType !== "touch" && t.ownerDocument.elementsFromPoint?.(e.clientX, e.clientY).some((e) => {
				if (t.contains(e)) return !1;
				let n = e.closest("[data-grace-area-trigger]");
				return !!n && n !== _.value;
			}) && v();
		}), (n, r) => (c(), e(p, i({ ref: a(h) }, a(m)), {
			default: t(() => [s(n.$slots, "default")]),
			_: 3
		}, 16));
	}
});
export { m as default };
