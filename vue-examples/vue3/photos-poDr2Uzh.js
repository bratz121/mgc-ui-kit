import { J as e, nn as t, nt as n, xt as r } from "./PopperRoot-B1MCp0uD.js";
import { xr as i } from "./isolated-CwRmNRyr.js";
// packages/ui-vue/examples/layout/photos.vue
var a = /* @__PURE__ */ n({
	__name: "photos",
	setup(n) {
		let a = (e, t) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="800" height="600"><rect width="800" height="600" fill="${t}"/><text x="400" y="320" font-size="56" font-family="sans-serif" fill="white" text-anchor="middle">${e}</text></svg>`)}`, o = [
			{
				src: a("Течь", "#46586f"),
				alt: "Течь гидроцилиндра",
				caption: "Иванов И. И., 30.11.2026, 14:21"
			},
			{
				src: a("Уплотнение", "#5f5a4c"),
				alt: "Изношенное уплотнение",
				caption: "Иванов И. И., 30.11.2026, 14:40"
			},
			{
				src: "data:image/png;base64,00",
				alt: "Повреждённый файл"
			}
		];
		return (n, a) => (r(), e(t(i), {
			images: o,
			label: "Фото заявки",
			class: "mgc:max-w-md"
		}));
	}
});
export { a as default };
