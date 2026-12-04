import { $ as e, J as t, Lt as n, et as r, nn as i, nt as a, xt as o } from "./PopperRoot-B1MCp0uD.js";
import { i as s, n as c, r as l, t as u } from "./isolated-_j-c-Yq-.js";
// packages/ui-vue/examples/layout/accordion.vue
var d = /* @__PURE__ */ a({
	__name: "accordion",
	setup(a) {
		return (a, d) => (o(), t(i(u), {
			type: "single",
			collapsible: "",
			"default-value": "create",
			class: "mgc:w-full mgc:max-w-xl"
		}, {
			default: n(() => [r(i(l), { value: "create" }, {
				default: n(() => [r(i(s), null, {
					default: n(() => [...d[0] ||= [e("Как создать заявку?", -1)]]),
					_: 1
				}), r(i(c), null, {
					default: n(() => [...d[1] ||= [e("Нажмите «Создать заявку», выберите оборудование и опишите неисправность.", -1)]]),
					_: 1
				})]),
				_: 1
			}), r(i(l), { value: "notify" }, {
				default: n(() => [r(i(s), null, {
					default: n(() => [...d[2] ||= [e("Кто получает уведомления?", -1)]]),
					_: 1
				}), r(i(c), null, {
					default: n(() => [...d[3] ||= [e("Мастер участка и назначенный исполнитель.", -1)]]),
					_: 1
				})]),
				_: 1
			})]),
			_: 1
		}));
	}
});
export { d as default };
