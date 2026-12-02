import { Bn as e } from "./dist-DUBfymC9.js";
import { t } from "./_plugin-vue2_normalizer-BsQCPe9D.js";
var n = (/* @__PURE__ */ t({
	__name: "photos",
	setup(t) {
		let n = (e, t) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="800" height="600"><rect width="800" height="600" fill="${t}"/><text x="400" y="320" font-size="56" font-family="sans-serif" fill="white" text-anchor="middle">${e}</text></svg>`)}`;
		return {
			__sfc: !0,
			picture: n,
			images: [
				{
					src: n("Течь", "#46586f"),
					alt: "Течь гидроцилиндра",
					caption: "Иванов И. И., 30.11.2026, 14:21"
				},
				{
					src: n("Уплотнение", "#5f5a4c"),
					alt: "Изношенное уплотнение",
					caption: "Иванов И. И., 30.11.2026, 14:40"
				},
				{
					src: "data:image/png;base64,00",
					alt: "Повреждённый файл"
				}
			],
			ImageGallery: e
		};
	}
}, function() {
	var e = this, t = e._self._c, n = e._self._setupProxy;
	return t(n.ImageGallery, {
		staticClass: "mgc:max-w-md",
		attrs: {
			images: n.images,
			label: "Фото заявки"
		}
	});
}, [], !1, null, null, null, null)).exports;
export { n as default };
