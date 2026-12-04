import { Cn as e, Jt as t, Lt as n, V as r, X as i, Y as a, et as o, nn as s, nt as c, q as l, xt as u } from "./PopperRoot-B1MCp0uD.js";
import { Gi as d, Ha as f, Ki as p, Ua as m } from "./isolated-B96tTngu.js";
// packages/ui-vue/examples/navigation/sidebar.vue?vue&type=script&setup=true&lang.ts
var h = { class: "mgc:h-[40rem] mgc:w-full mgc:overflow-hidden mgc:rounded-xl mgc:border" }, g = { class: "mgc:p-6 mgc:text-sm mgc:text-muted-foreground" }, _ = /* @__PURE__ */ c({
	__name: "sidebar",
	setup(c) {
		let _ = [
			{
				key: "andon",
				url: "#navigation",
				badge: 3,
				badgeTone: "overdue"
			},
			{ key: "maintenance" },
			{
				key: "qrci",
				url: "#navigation"
			}
		], v = [
			{
				id: "summary",
				title: "Сводка"
			},
			{
				id: "requests",
				title: "Заявки",
				group: "Работа",
				badge: 12
			},
			{
				id: "plan",
				title: "План ППР",
				group: "Работа"
			}
		], y = {
			login: "i.ivanov",
			name: "Иван Иванов",
			role: "Мастер участка"
		}, b = {
			version: "2.4.1",
			appName: "Техобслуживание"
		}, x = t("requests"), S = t("light");
		return (t, c) => (u(), i(r, null, [a(" collapsible=\"none\" — меню внутри примера; в приложении этот проп не нужен "), l("div", h, [o(s(m), { class: "mgc:h-full mgc:min-h-0" }, {
			default: n(() => [o(s(p), {
				theme: S.value,
				"onUpdate:theme": c[0] ||= (e) => S.value = e,
				collapsible: "none",
				"location-name": "Площадка Липецк",
				"current-module": "maintenance",
				modules: _,
				pages: v,
				"active-page-id": x.value,
				user: y,
				version: b,
				onNavigate: c[1] ||= (e) => x.value = e
			}, null, 8, ["theme", "active-page-id"]), o(s(f), { class: "mgc:max-md:hidden" }, {
				default: n(() => [o(s(d), { title: "Техобслуживание" }), l("p", g, "Открыт раздел: " + e(x.value), 1)]),
				_: 1
			})]),
			_: 1
		})])], 2112));
	}
});
export { _ as default };
