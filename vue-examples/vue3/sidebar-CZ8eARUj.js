import { $ as e, It as t, Sn as n, V as r, X as i, Y as a, bt as o, q as s, qt as c, tn as l, tt as u } from "./PopperRoot-C2lkHtXO.js";
import { Fi as d, Pi as f, Xr as p, Yr as m } from "./isolated-Bg_zYGkT.js";
// packages/ui-vue/examples/navigation/sidebar.vue?vue&type=script&setup=true&lang.ts
var h = { class: "mgc:h-[40rem] mgc:w-full mgc:overflow-hidden mgc:rounded-xl mgc:border" }, g = { class: "mgc:p-6 mgc:text-sm mgc:text-muted-foreground" }, _ = /* @__PURE__ */ u({
	__name: "sidebar",
	setup(u) {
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
		}, x = c("requests"), S = c("light");
		return (c, u) => (o(), i(r, null, [a(" collapsible=\"none\" — меню внутри примера; в приложении этот проп не нужен "), s("div", h, [e(l(d), { class: "mgc:h-full mgc:min-h-0" }, {
			default: t(() => [e(l(p), {
				theme: S.value,
				"onUpdate:theme": u[0] ||= (e) => S.value = e,
				collapsible: "none",
				"location-name": "Площадка Липецк",
				"current-module": "maintenance",
				modules: _,
				pages: v,
				"active-page-id": x.value,
				user: y,
				version: b,
				onNavigate: u[1] ||= (e) => x.value = e
			}, null, 8, ["theme", "active-page-id"]), e(l(f), { class: "mgc:max-md:hidden" }, {
				default: t(() => [e(l(m), { title: "Техобслуживание" }), s("p", g, "Открыт раздел: " + n(x.value), 1)]),
				_: 1
			})]),
			_: 1
		})])], 2112));
	}
});
export { _ as default };
