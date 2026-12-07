import { Co as e, H as t, Li as n, Yo as r, as as i, es as a, gl as o, yl as s, zo as c } from "./dist-DqEHP8pP.js";
import { t as l } from "./_plugin-vue2_normalizer-BsQCPe9D.js";
var u = (/* @__PURE__ */ l({
	__name: "schedule",
	setup(l) {
		let u = {
			rule: {
				frequency: "weekly",
				interval: 1,
				days: [2, 4]
			},
			bands: [{
				id: "am",
				label: "Обход",
				start: "08:00",
				end: "09:00"
			}, {
				id: "pm",
				label: "Замеры",
				start: "10:00",
				end: "10:40"
			}]
		}, { value: d, canUndo: f, canRedo: p, push: m, undo: h, redo: g } = r(u), _ = s(null), v = o(() => !i(d.value.bands).size && (d.value.rule.frequency === "once" || !!a(d.value.rule))), y = 1;
		function b(e) {
			m((t) => ({
				...t,
				rule: e
			}));
		}
		function x(e) {
			m((t) => ({
				...t,
				bands: e
			}));
		}
		function S() {
			let e = "window-" + y++;
			x([...d.value.bands, {
				id: e,
				label: "",
				start: "11:00",
				end: "11:30"
			}]);
		}
		return {
			__sfc: !0,
			initial: u,
			plan: d,
			canUndo: f,
			canRedo: p,
			push: m,
			undo: h,
			redo: g,
			saved: _,
			valid: v,
			next: y,
			ruleChanged: b,
			bandsChanged: x,
			add: S,
			Button: t,
			OccurrencePicker: n,
			TimeBandEditor: e,
			UndoToolbar: c
		};
	}
}, function() {
	var e = this, t = e._self._c, n = e._self._setupProxy;
	return t("div", { staticClass: "mgc:grid mgc:w-full mgc:min-w-0 mgc:gap-3" }, [
		t(n.UndoToolbar, {
			attrs: {
				"can-undo": n.canUndo,
				"can-redo": n.canRedo,
				status: n.saved === n.plan ? "План зафиксирован" : n.saved ? "Есть изменения после сохранения" : void 0
			},
			on: {
				undo: n.undo,
				redo: n.redo
			}
		}),
		t(n.OccurrencePicker, {
			attrs: { "model-value": n.plan.rule },
			on: { "update:model-value": n.ruleChanged }
		}),
		t(n.TimeBandEditor, {
			attrs: { "model-value": n.plan.bands },
			on: {
				"update:model-value": n.bandsChanged,
				add: n.add
			}
		}),
		t(n.Button, {
			staticClass: "mgc:justify-self-start",
			attrs: {
				type: "button",
				size: "sm",
				disabled: !n.valid
			},
			on: { click: function(e) {
				n.saved = n.plan;
			} }
		}, [e._v("Зафиксировать план")])
	], 1);
}, [], !1, null, null, null, null)).exports;
export { u as default };
