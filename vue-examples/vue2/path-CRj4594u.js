import { B as e, Bi as t, F as n, Gi as r, Hi as i, I as a, Ki as o, L as s, R as c, Ui as l, Vi as u, Wi as d, _o as f, go as p, ho as m, vo as h, z as g } from "./dist-DqEHP8pP.js";
import { t as _ } from "./_plugin-vue2_normalizer-BsQCPe9D.js";
var v = (/* @__PURE__ */ _({
	__name: "path",
	setup(_) {
		return {
			__sfc: !0,
			Breadcrumb: n,
			BreadcrumbItem: a,
			BreadcrumbLink: s,
			BreadcrumbList: c,
			BreadcrumbPage: g,
			BreadcrumbSeparator: e,
			Pagination: t,
			PaginationContent: u,
			PaginationEllipsis: i,
			PaginationItem: l,
			PaginationLink: d,
			PaginationNext: r,
			PaginationPrevious: o,
			Tabs: m,
			TabsContent: p,
			TabsList: f,
			TabsTrigger: h
		};
	}
}, function() {
	var e = this, t = e._self._c, n = e._self._setupProxy;
	return t("div", { staticClass: "mgc:flex mgc:w-full mgc:flex-col mgc:items-start mgc:gap-6" }, [
		t(n.Breadcrumb, [t(n.BreadcrumbList, [
			t(n.BreadcrumbItem, [t(n.BreadcrumbLink, { attrs: { href: "#navigation" } }, [e._v("Оборудование")])], 1),
			t(n.BreadcrumbSeparator),
			t(n.BreadcrumbItem, [t(n.BreadcrumbPage, [e._v("Пресс П-400")])], 1)
		], 1)], 1),
		t(n.Tabs, { attrs: { "default-value": "shift" } }, [
			t(n.TabsList, { attrs: { variant: "line" } }, [t(n.TabsTrigger, { attrs: { value: "shift" } }, [e._v("Смена")]), t(n.TabsTrigger, { attrs: { value: "day" } }, [e._v("Сутки")])], 1),
			t(n.TabsContent, {
				staticClass: "mgc:pt-2 mgc:text-sm",
				attrs: { value: "shift" }
			}, [e._v("Выпуск за смену: 1 284 шт.")]),
			t(n.TabsContent, {
				staticClass: "mgc:pt-2 mgc:text-sm",
				attrs: { value: "day" }
			}, [e._v("Выпуск за сутки: 3 902 шт.")])
		], 1),
		t(n.Pagination, { staticClass: "mgc:mx-0 mgc:w-auto" }, [t(n.PaginationContent, [
			t(n.PaginationItem, [t(n.PaginationPrevious)], 1),
			t(n.PaginationItem, [t(n.PaginationLink, [e._v("1")])], 1),
			t(n.PaginationItem, [t(n.PaginationLink, { attrs: { "is-active": "" } }, [e._v("2")])], 1),
			t(n.PaginationItem, [t(n.PaginationEllipsis)], 1),
			t(n.PaginationItem, [t(n.PaginationNext)], 1)
		], 1)], 1)
	], 1);
}, [], !1, null, null, null, null)).exports;
export { v as default };
