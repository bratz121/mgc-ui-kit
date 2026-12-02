import { ll as e, yi as t } from "./dist-BQobIqa8.js";
import { t as n } from "./_plugin-vue2_normalizer-BsQCPe9D.js";
var r = (/* @__PURE__ */ n({
	__name: "login",
	setup(n) {
		let r = e(), i = e(!1);
		async function a({ login: e, password: t }) {
			r.value = void 0, await new Promise((e) => setTimeout(e, 700)), e === "demo" && t === "demo" ? i.value = !0 : r.value = "Неверное имя пользователя или пароль";
		}
		function o() {
			r.value = "Гостевой доступ недоступен";
		}
		return {
			__sfc: !0,
			error: r,
			entered: i,
			submit: a,
			guest: o,
			ModuleLogin: t
		};
	}
}, function() {
	var e = this, t = e._self._c, n = e._self._setupProxy;
	return t("div", { staticClass: "mgc:flex mgc:w-full mgc:flex-col mgc:gap-3" }, [t("div", { staticClass: "mgc:relative mgc:h-[40rem] mgc:overflow-hidden mgc:rounded-xl mgc:border" }, [t(n.ModuleLogin, {
		staticClass: "mgc:absolute mgc:inset-0 mgc:min-h-0",
		attrs: {
			"module-key": "change",
			error: n.error,
			guest: "",
			"on-submit": n.submit
		},
		on: { guest: n.guest },
		scopedSlots: e._u([{
			key: "support",
			fn: function() {
				return [t("p", { staticClass: "mgc:text-sm mgc:text-muted-foreground" }, [e._v("Служба поддержки платформы: support@example.ru · доб. 1234")])];
			},
			proxy: !0
		}])
	})], 1), t("p", {
		staticClass: "mgc:text-sm mgc:text-muted-foreground",
		attrs: { role: "status" }
	}, [e._v(e._s(n.entered ? "Вход выполнен." : "Попробуйте: логин demo, пароль demo."))])]);
}, [], !1, null, null, null, null)).exports;
export { r as default };
