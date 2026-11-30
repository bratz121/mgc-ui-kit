// packages/ui-vue/node_modules/vccs/dist/es/events/delegateItemEvents.mjs
function e(e, t = !1) {
	let n = e.currentTarget, r = e.target;
	if (!(n instanceof Element) || !(r instanceof Element)) return;
	let i = r.closest("[data-v-charts-item-index]");
	if (!i || !n.contains(i) || t && r !== i) return;
	let a = Number(i.getAttribute("data-v-charts-item-index"));
	return Number.isInteger(a) && a >= 0 ? a : void 0;
}
function t(t, n) {
	function r(r, i) {
		let a = e(i, r !== "click"), o = a == null ? void 0 : t(a);
		o !== void 0 && a !== void 0 && n[r](o, a, i);
	}
	return {
		onClick: (e) => r("click", e),
		onMouseenterCapture: (e) => r("mouseenter", e),
		onMouseleaveCapture: (e) => r("mouseleave", e)
	};
}
export { e as n, t };
