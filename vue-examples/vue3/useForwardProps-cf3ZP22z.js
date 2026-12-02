import { $t as e, K as t, rn as n, rt as r } from "./PopperRoot-B1MCp0uD.js";
// packages/ui-vue/node_modules/reka-ui/dist/shared/useForwardProps.js
function i(i) {
	let a = r(), o = Object.keys(a?.type.props ?? {}).reduce((e, t) => {
		let n = (a?.type.props[t]).default;
		return n !== void 0 && (e[t] = n), e;
	}, {}), s = e(i);
	return t(() => {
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
