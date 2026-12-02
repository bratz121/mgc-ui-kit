import { K as e, Qt as t, nn as n, nt as r } from "./PopperContent-C2PoOZ0T.js";
// packages/ui-vue2/dist/lib/vendor/reka-ui/dist/shared/useForwardProps.js
function i(i) {
	let a = r(), o = Object.keys(a?.type.props ?? {}).reduce((e, t) => {
		let n = (a?.type.props[t]).default;
		return n !== void 0 && (e[t] = n), e;
	}, {}), s = t(i);
	return e(() => {
		let e = {}, t = a?.vnode.props ?? {};
		return Object.keys(t).forEach((r) => {
			e[n(r)] = t[r];
		}), Object.keys({
			...o,
			...e
		}).reduce((e, t) => (s.value[t] !== void 0 && (e[t] = s.value[t]), e), {});
	});
}
export { i as t };
