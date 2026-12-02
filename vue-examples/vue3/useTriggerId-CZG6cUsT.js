import { Jt as e, K as t, Nt as n, Ot as r, _t as i, bt as a, gt as o, ht as s, mt as c, pt as l, rt as u, vt as d } from "./PopperRoot-B1MCp0uD.js";
// packages/ui-vue/node_modules/reka-ui/dist/shared/useTriggerId.js
var f = /* @__PURE__ */ new WeakMap();
function p(t) {
	let n = f.get(t);
	return n || (n = e(0), f.set(t, n)), n;
}
function m(t, n) {
	for (let r of n) {
		let n = e(t[r]);
		Object.defineProperty(t, r, {
			enumerable: !0,
			get: () => n.value,
			set: (e) => {
				n.value = e;
			}
		});
	}
	return t;
}
function h(e, t, n) {
	let i = r(), s = i.id;
	typeof s == "string" && s ? e.triggerId = s : !e.triggerId && n && (e.triggerId = n()), o(() => {
		i.id !== s && (s = i.id, typeof s == "string" && s && (e.triggerId = s));
	});
	let c = () => {
		let n = t.value?.id;
		n && n !== e.triggerId && (e.triggerId = n);
	};
	d(c), a(c);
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
	let r = p(e), a = u(), o = !1, f = (e) => {
		e !== o && (o = e, r.value += e ? 1 : -1);
	}, m = !1, h = () => {
		let e = t.value;
		return !!e && (m ? e.isConnected : !!e.parentNode);
	}, g, _, v = () => {
		if (g ??= new MutationObserver(() => {
			h() ? !m && t.value.parentNode !== _ && v() : (f(!1), m ? g.disconnect() : a.proxy?.$forceUpdate());
		}), g.disconnect(), m) {
			o && g.observe(t.value.getRootNode(), {
				childList: !0,
				subtree: !0
			});
			return;
		}
		_ = t.value?.parentNode;
		let e = a.vnode.el;
		for (let t of _ ? [_] : [e, e?.parentNode]) t && g.observe(t, { childList: !0 });
	}, y = () => {
		f(h()), v();
	};
	c(() => {
		for (let e = a.parent; e && !m; e = e.parent) m = !!e.isDeactivated;
		f(!m);
	}), d(y), n(t, y, { flush: "post" }), l(() => {
		m = !1, y();
	}), i(() => {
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
