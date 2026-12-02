import { br as e, da as t, ll as n, sl as r, vr as i, yt as a } from "./dist-BQobIqa8.js";
import { t as o } from "./_plugin-vue2_normalizer-BsQCPe9D.js";
var s = (/* @__PURE__ */ o({
	__name: "annotations",
	setup(o) {
		let s = n("center"), c = n([{
			id: "center",
			label: "Привод",
			x: 50,
			y: 45
		}, {
			id: "meter",
			label: "Датчик",
			x: 75,
			y: 65
		}]), l = [
			{
				label: "Сталь",
				value: "#365BA1"
			},
			{
				label: "Охра",
				value: "#92601C"
			},
			{
				label: "Зелёный",
				value: "#367349"
			}
		], u = r({
			get: () => c.value.find((e) => e.id === s.value)?.color ?? "#365BA1",
			set: (e) => {
				c.value = c.value.map((t) => t.id === s.value ? {
					...t,
					color: e
				} : t);
			}
		}), d = 1;
		function f(e) {
			let t = "mark-" + d++;
			c.value = [...c.value, {
				...e,
				id: t,
				label: "Метка " + d,
				color: u.value
			}], s.value = t;
		}
		function p(e) {
			c.value = c.value.filter((t) => t.id !== e), s.value === e && (s.value = c.value[0]?.id ?? null);
		}
		let m = n([{
			id: "first",
			name: "Осмотреть привод"
		}]);
		function h(e, t) {
			m.value = m.value.map((n) => n.id === e ? {
				...n,
				name: String(t ?? "")
			} : n);
		}
		function g() {
			m.value = [...m.value, {
				id: "work-" + d++,
				name: ""
			}];
		}
		return {
			__sfc: !0,
			selected: s,
			items: c,
			swatches: l,
			color: u,
			count: d,
			add: f,
			remove: p,
			works: m,
			setName: h,
			addWork: g,
			ColorPicker: a,
			ImageAnnotations: i,
			Input: e,
			RepeatableFieldGroup: t
		};
	}
}, function() {
	var e = this, t = e._self._c, n = e._self._setupProxy;
	return t("div", { staticClass: "mgc:grid mgc:w-full mgc:min-w-0 mgc:gap-4 mgc:lg:grid-cols-2" }, [t("div", { staticClass: "mgc:grid mgc:min-w-0 mgc:gap-3" }, [t(n.ImageAnnotations, {
		attrs: {
			items: n.items,
			editable: ""
		},
		on: {
			add: n.add,
			remove: n.remove
		},
		model: {
			value: n.selected,
			callback: function(e) {
				n.selected = e;
			},
			expression: "selected"
		}
	}, [t("svg", {
		staticClass: "mgc:h-full mgc:w-full mgc:text-muted-foreground",
		attrs: {
			viewBox: "0 0 600 180",
			preserveAspectRatio: "none",
			fill: "none",
			stroke: "currentColor",
			"aria-hidden": "true"
		}
	}, [
		t("rect", { attrs: {
			x: "80",
			y: "55",
			width: "210",
			height: "72",
			rx: "12"
		} }),
		t("rect", { attrs: {
			x: "330",
			y: "65",
			width: "140",
			height: "54",
			rx: "9"
		} }),
		t("path", { attrs: {
			d: "M100 92H500 M285 55V127 M430 65V119",
			"stroke-dasharray": "5 5"
		} })
	])]), t(n.ColorPicker, {
		attrs: {
			label: "Цвет выбранной отметки",
			swatches: n.swatches,
			disabled: !n.selected
		},
		model: {
			value: n.color,
			callback: function(e) {
				n.color = e;
			},
			expression: "color"
		}
	})], 1), t(n.RepeatableFieldGroup, {
		attrs: {
			minimum: 1,
			maximum: 5,
			label: "Работы по схеме"
		},
		on: { add: n.addWork },
		scopedSlots: e._u([{
			key: "default",
			fn: function({ item: e, index: r }) {
				return [t(n.Input, {
					attrs: {
						"aria-label": "Работа " + (r + 1),
						"model-value": e.name
					},
					on: { "update:model-value": function(t) {
						return n.setName(e.id, t);
					} }
				})];
			}
		}]),
		model: {
			value: n.works,
			callback: function(e) {
				n.works = e;
			},
			expression: "works"
		}
	})], 1);
}, [], !1, null, null, null, null)).exports;
export { s as default };
