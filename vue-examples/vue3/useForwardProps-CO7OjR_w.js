import { K as e, Zt as t, nt as n, tn as r } from "./PopperRoot-DIwaw-Cj.js";
// packages/ui-vue/node_modules/reka-ui/dist/shared/useForwardProps.js
function i(i) {
	let a = n(), o = Object.keys(a?.type.props ?? {}).reduce((e, t) => {
		let n = (a?.type.props[t]).default;
		return n !== void 0 && (e[t] = n), e;
	}, {}), s = t(i);
	return e(() => {
		let e = {}, t = a?.vnode.props ?? {};
		return Object.keys(t).forEach((n) => {
			e[r(n)] = t[n];
		}), Object.keys({
			...o,
			...e
		}).reduce((e, t) => (s.value[t] !== void 0 && (e[t] = s.value[t]), e), {});
	});
}
export { i as t };
