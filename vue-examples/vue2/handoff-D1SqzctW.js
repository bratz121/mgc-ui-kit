import { Ba as e, Bt as t, Ka as n, Xr as r, sn as i, ul as a } from "./dist-CgV6gopk.js";
import { t as o } from "./_plugin-vue2_normalizer-BsQCPe9D.js";
var s = (/* @__PURE__ */ o({
	__name: "handoff",
	setup(o) {
		let s = a(50), c = a(184), l = Date.UTC(2026, 10, 30, 10), u = a([]), d = [{
			id: "lock",
			label: "Проверить блокировку",
			required: !0
		}, {
			id: "measure",
			label: "Сверить показания",
			required: !0
		}], f = [{
			id: "lock",
			label: "Блокировка"
		}, {
			id: "measure",
			label: "Замер",
			requires: ["lock"]
		}], p = a([]), m = a(!1);
		function h(e) {
			u.value.includes(e) || (u.value = [...u.value, e]);
		}
		function g(e) {
			c.value = e.currentTarget.valueAsNumber;
		}
		return {
			__sfc: !0,
			position: s,
			reading: c,
			now: l,
			completed: u,
			tasks: d,
			steps: f,
			checked: p,
			accepted: m,
			complete: h,
			read: g,
			ComparisonSlider: t,
			DependencyBoard: i,
			MeasurementGauge: r,
			ShiftHandoff: e,
			SlaTimer: n
		};
	}
}, function() {
	var e = this, t = e._self._c, n = e._self._setupProxy;
	return t("div", { staticClass: "mgc:grid mgc:w-full mgc:min-w-0 mgc:gap-4 mgc:lg:grid-cols-2" }, [t("div", { staticClass: "mgc:grid mgc:min-w-0 mgc:content-start mgc:gap-3" }, [
		t(n.ComparisonSlider, {
			scopedSlots: e._u([{
				key: "before",
				fn: function() {
					return [t("div", { staticClass: "mgc:grid mgc:h-full mgc:place-items-center mgc:bg-muted mgc:text-sm" }, [e._v("До настройки · 184 мс")])];
				},
				proxy: !0
			}, {
				key: "after",
				fn: function() {
					return [t("div", { staticClass: "mgc:grid mgc:h-full mgc:place-items-center mgc:bg-success-soft mgc:text-sm mgc:text-success" }, [e._v("После настройки · 110 мс")])];
				},
				proxy: !0
			}]),
			model: {
				value: n.position,
				callback: function(e) {
					n.position = e;
				},
				expression: "position"
			}
		}),
		t("label", { staticClass: "mgc:grid mgc:gap-1 mgc:text-sm" }, [e._v("Тестовый замер: " + e._s(n.reading) + " мс"), t("input", {
			staticClass: "mgc:w-full mgc:accent-primary",
			attrs: {
				type: "range",
				min: "0",
				max: "250"
			},
			domProps: { value: n.reading },
			on: { input: n.read }
		})]),
		t(n.MeasurementGauge, { attrs: {
			value: n.reading,
			min: 0,
			max: 250,
			"target-min": 50,
			"target-max": 150,
			label: "Задержка линии",
			unit: "мс"
		} }),
		t(n.SlaTimer, { attrs: {
			"deadline-ms": n.now + 54e4,
			"now-ms": n.now
		} })
	], 1), t("div", { staticClass: "mgc:grid mgc:min-w-0 mgc:content-start mgc:gap-3" }, [t(n.DependencyBoard, { attrs: {
		steps: n.steps,
		completed: n.completed,
		"on-complete": n.complete
	} }), t(n.ShiftHandoff, {
		attrs: {
			outgoing: "Утренняя смена",
			incoming: "Вечерняя смена",
			note: "Продолжить наблюдение за шлюзом.",
			tasks: n.tasks,
			accepted: n.accepted
		},
		on: { accept: function(e) {
			n.accepted = !0;
		} },
		model: {
			value: n.checked,
			callback: function(e) {
				n.checked = e;
			},
			expression: "checked"
		}
	})], 1)]);
}, [], !1, null, null, null, null)).exports;
export { s as default };
