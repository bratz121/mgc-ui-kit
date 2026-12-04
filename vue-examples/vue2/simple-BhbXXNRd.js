import { ao as e, co as t, io as n, no as r, oo as i, ro as a, so as o, to as s } from "./dist-C3A6L5VY.js";
import { t as c } from "./_plugin-vue2_normalizer-BsQCPe9D.js";
var l = (/* @__PURE__ */ c({
	__name: "simple",
	setup(c) {
		return {
			__sfc: !0,
			rows: [{
				line: "Линия 1",
				plan: 400,
				fact: 420
			}, {
				line: "Линия 2",
				plan: 380,
				fact: 365
			}],
			Table: s,
			TableBody: r,
			TableCaption: a,
			TableCell: n,
			TableFooter: e,
			TableHead: i,
			TableHeader: o,
			TableRow: t
		};
	}
}, function() {
	var e = this, t = e._self._c, n = e._self._setupProxy;
	return t(n.Table, { attrs: { "data-density": "compact" } }, [
		t(n.TableCaption, [e._v("Выпуск за смену, шт")]),
		t(n.TableHeader, [t(n.TableRow, [
			t(n.TableHead, [e._v("Линия")]),
			t(n.TableHead, { staticClass: "mgc:text-right" }, [e._v("План")]),
			t(n.TableHead, { staticClass: "mgc:text-right" }, [e._v("Факт")])
		], 1)], 1),
		t(n.TableBody, e._l(n.rows, function(r) {
			return t(n.TableRow, { key: r.line }, [
				t(n.TableCell, [e._v(e._s(r.line))]),
				t(n.TableCell, { staticClass: "mgc:text-right mgc:tabular-nums" }, [e._v(e._s(r.plan))]),
				t(n.TableCell, { staticClass: "mgc:text-right mgc:tabular-nums" }, [e._v(e._s(r.fact))])
			], 1);
		}), 1),
		t(n.TableFooter, [t(n.TableRow, [
			t(n.TableCell, [e._v("Итого")]),
			t(n.TableCell, { staticClass: "mgc:text-right mgc:tabular-nums" }, [e._v("780")]),
			t(n.TableCell, { staticClass: "mgc:text-right mgc:tabular-nums" }, [e._v("785")])
		], 1)], 1)
	], 1);
}, [], !1, null, null, null, null)).exports;
export { l as default };
