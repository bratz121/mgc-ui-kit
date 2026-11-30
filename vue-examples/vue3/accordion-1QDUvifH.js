import { $ as e, Ft as t, J as n, Q as r, bt as i, en as a, tt as o } from "./PopperRoot-DIwaw-Cj.js";
import { i as s, n as c, r as l, t as u } from "./isolated-S2RZvPgx.js";
// packages/ui-vue/examples/layout/accordion.vue
var d = /* @__PURE__ */ o({
	__name: "accordion",
	setup(o) {
		return (o, d) => (i(), n(a(u), {
			type: "single",
			collapsible: "",
			"default-value": "create",
			class: "mgc:w-full mgc:max-w-xl"
		}, {
			default: t(() => [e(a(l), { value: "create" }, {
				default: t(() => [e(a(s), null, {
					default: t(() => [...d[0] ||= [r("Как создать заявку?", -1)]]),
					_: 1
				}), e(a(c), null, {
					default: t(() => [...d[1] ||= [r("Нажмите «Создать заявку», выберите оборудование и опишите неисправность.", -1)]]),
					_: 1
				})]),
				_: 1
			}), e(a(l), { value: "notify" }, {
				default: t(() => [e(a(s), null, {
					default: t(() => [...d[2] ||= [r("Кто получает уведомления?", -1)]]),
					_: 1
				}), e(a(c), null, {
					default: t(() => [...d[3] ||= [r("Мастер участка и назначенный исполнитель.", -1)]]),
					_: 1
				})]),
				_: 1
			})]),
			_: 1
		}));
	}
});
export { d as default };
