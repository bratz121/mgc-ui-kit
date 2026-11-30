import { $ as e, Ft as t, Kt as n, V as r, X as i, Y as a, bt as o, en as s, q as c, tt as l, xn as u } from "./PopperRoot-DIwaw-Cj.js";
import { Br as d, Ei as f, Ti as p, Vr as m } from "./isolated-CWv4uJsU.js";
// packages/ui-vue/examples/navigation/sidebar.vue?vue&type=script&setup=true&lang.ts
var h = { class: "mgc:h-[40rem] mgc:w-full mgc:overflow-hidden mgc:rounded-xl mgc:border" }, g = { class: "mgc:p-6 mgc:text-sm mgc:text-muted-foreground" }, _ = /* @__PURE__ */ l({
	__name: "sidebar",
	setup(l) {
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
		}, x = n("requests"), S = n("light");
		return (n, l) => (o(), i(r, null, [a(" collapsible=\"none\" — меню внутри примера; в приложении этот проп не нужен "), c("div", h, [e(s(f), { class: "mgc:h-full mgc:min-h-0" }, {
			default: t(() => [e(s(m), {
				theme: S.value,
				"onUpdate:theme": l[0] ||= (e) => S.value = e,
				collapsible: "none",
				"location-name": "Площадка Липецк",
				"current-module": "maintenance",
				modules: _,
				pages: v,
				"active-page-id": x.value,
				user: y,
				version: b,
				onNavigate: l[1] ||= (e) => x.value = e
			}, null, 8, ["theme", "active-page-id"]), e(s(p), { class: "mgc:max-md:hidden" }, {
				default: t(() => [e(s(d), { title: "Техобслуживание" }), c("p", g, "Открыт раздел: " + u(x.value), 1)]),
				_: 1
			})]),
			_: 1
		})])], 2112));
	}
});
export { _ as default };
