import { C as e, j as t, o as n, x as r } from "./icons-DAQqA3wV.js";
import { Do as i, Eo as a, To as o, io as s } from "./dist-BeDrfJxo.js";
import { t as c } from "./_plugin-vue2_normalizer-BsQCPe9D.js";
var l = (/* @__PURE__ */ c({
	__name: "history",
	setup(c) {
		return {
			__sfc: !0,
			CheckIcon: n,
			MessageSquareIcon: r,
			OctagonXIcon: e,
			WrenchIcon: t,
			StatusBadge: s,
			Timeline: o,
			TimelineGroup: a,
			TimelineItem: i
		};
	}
}, function() {
	var e = this, t = e._self._c, n = e._self._setupProxy;
	return t(n.Timeline, { staticClass: "mgc:max-w-xl" }, [t(n.TimelineGroup, { attrs: { title: "Сегодня" } }, [
		t(n.TimelineItem, {
			attrs: {
				title: "Ремонт начат",
				time: "14:32",
				author: "Иванов И. И., слесарь",
				current: ""
			},
			scopedSlots: e._u([{
				key: "icon",
				fn: function() {
					return [t(n.WrenchIcon)];
				},
				proxy: !0
			}, {
				key: "status",
				fn: function() {
					return [t(n.StatusBadge, { attrs: { status: "in_progress" } })];
				},
				proxy: !0
			}])
		}, [e._v(" Меняем уплотнение гидроцилиндра, запчасть на месте. ")]),
		t(n.TimelineItem, {
			attrs: {
				title: "Добавлен комментарий",
				time: "14:24",
				author: "Петрова А. С., мастер"
			},
			scopedSlots: e._u([{
				key: "icon",
				fn: function() {
					return [t(n.MessageSquareIcon)];
				},
				proxy: !0
			}])
		}, [e._v(" Течь усиливается под нагрузкой. ")]),
		t(n.TimelineItem, {
			attrs: {
				title: "Линия остановлена",
				time: "14:18",
				author: "Автоматически, датчик давления",
				tone: "critical"
			},
			scopedSlots: e._u([{
				key: "icon",
				fn: function() {
					return [t(n.OctagonXIcon)];
				},
				proxy: !0
			}])
		})
	], 1), t(n.TimelineGroup, { attrs: { title: "29.11.2026" } }, [t(n.TimelineItem, {
		attrs: {
			title: "Плановое ТО выполнено",
			time: "09:40",
			author: "Сидоров П. К., наладчик",
			tone: "success"
		},
		scopedSlots: e._u([{
			key: "icon",
			fn: function() {
				return [t(n.CheckIcon)];
			},
			proxy: !0
		}])
	}), t(n.TimelineItem, { attrs: {
		title: "Заявка создана",
		time: "08:05",
		author: "Петрова А. С., мастер"
	} })], 1)], 1);
}, [], !1, null, null, null, null)).exports;
export { l as default };
