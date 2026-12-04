import { S as e, at as t, it as n, nt as r, rt as i, tt as a } from "./dist-C3A6L5VY.js";
import { t as o } from "./_plugin-vue2_normalizer-BsQCPe9D.js";
var s = (/* @__PURE__ */ o({
	__name: "carousel",
	setup(o) {
		return {
			__sfc: !0,
			AspectRatio: e,
			Carousel: a,
			CarouselContent: r,
			CarouselItem: i,
			CarouselNext: n,
			CarouselPrevious: t
		};
	}
}, function() {
	var e = this, t = e._self._c, n = e._self._setupProxy;
	return t("div", { staticClass: "mgc:w-full mgc:px-12" }, [t(n.Carousel, { attrs: { "aria-label": "Фото дефекта" } }, [
		t(n.CarouselContent, e._l(5, function(r) {
			return t(n.CarouselItem, {
				key: r,
				staticClass: "mgc:basis-full mgc:sm:basis-1/2 mgc:lg:basis-1/3"
			}, [t(n.AspectRatio, {
				staticClass: "mgc:flex mgc:items-center mgc:justify-center mgc:overflow-hidden mgc:rounded-lg mgc:border mgc:bg-muted mgc:text-sm mgc:text-muted-foreground",
				attrs: { ratio: 4 / 3 }
			}, [e._v(" Фото " + e._s(r) + " ")])], 1);
		}), 1),
		t(n.CarouselPrevious),
		t(n.CarouselNext)
	], 1)], 1);
}, [], !1, null, null, null, null)).exports;
export { s as default };
