import { Dt as e, K as t, Mt as n, _t as r, ft as i, gt as a, ht as o, mt as s, nt as c, pt as l, qt as u, yt as d } from "./PopperContent-C2PoOZ0T.js";
// packages/ui-vue2/dist/lib/vendor/reka-ui/dist/shared/useTriggerId.js
var f = /* @__PURE__ */ new WeakMap();
function p(e) {
	let t = f.get(e);
	return t || (t = u(0), f.set(e, t)), t;
}
function m(e, t) {
	for (let n of t) {
		let t = u(e[n]);
		Object.defineProperty(e, n, {
			enumerable: !0,
			get: () => t.value,
			set: (e) => {
				t.value = e;
			}
		});
	}
	return e;
}
function h(t, n, i) {
	let a = e(), s = a.id;
	typeof s == "string" && s ? t.triggerId = s : !t.triggerId && i && (t.triggerId = i()), o(() => {
		a.id !== s && (s = a.id, typeof s == "string" && s && (t.triggerId = s));
	});
	let c = () => {
		let e = n.value?.id;
		e && e !== t.triggerId && (t.triggerId = e);
	};
	r(c), d(c);
}
function g(e, t) {
	h({
		get triggerId() {
			return e.contentId;
		},
		set triggerId(t) {
			e.contentId = t;
		}
	}, t), _(e, t);
}
function _(e, t) {
	n(t, (t) => {
		t?.id && t.id !== e.contentId && (e.contentId = t.id);
	}, { flush: "post" });
}
function v(e, t) {
	let o = p(e), u = c(), d = !1, f = (e) => {
		e !== d && (d = e, o.value += e ? 1 : -1);
	}, m = !1, h = () => {
		let e = t.value;
		return !!e && (m ? e.isConnected : !!e.parentNode);
	}, g, _, v = () => {
		if (g ??= new MutationObserver(() => {
			h() ? !m && t.value.parentNode !== _ && v() : (f(!1), m ? g.disconnect() : u.proxy?.$forceUpdate());
		}), g.disconnect(), m) {
			d && g.observe(t.value.getRootNode(), {
				childList: !0,
				subtree: !0
			});
			return;
		}
		_ = t.value?.parentNode;
		let e = u.vnode.el;
		for (let t of _ ? [_] : [e, e?.parentNode]) t && g.observe(t, { childList: !0 });
	}, y = () => {
		f(h()), v();
	};
	l(() => {
		for (let e = u.parent; e && !m; e = e.parent) m = !!e.isDeactivated;
		f(!m);
	}), r(y), n(t, y, { flush: "post" }), i(() => {
		m = !1, y();
	}), a(() => {
		m = !0, y();
	}), s(() => {
		g?.disconnect(), f(!1);
	});
}
function y(e, n = e) {
	let r = p(n);
	return t(() => r.value > 0 && e.contentId || void 0);
}
export { y as a, v as i, _ as n, h as o, g as r, m as t };
