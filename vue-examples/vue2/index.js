import { Ji as e, ds as t } from "./dist-BV4JR96J.js";
// packages/ui-vue2/examples/runtime.js
t.config.productionTip = !1;
var n = /* #__PURE__ */ Object.assign({
	"../../ui-vue/examples/analytics/legend.vue": () => import("./legend-alodWyRa.js"),
	"../../ui-vue/examples/buttons/behaviour.vue": () => import("./behaviour-Cf3uxwPK.js"),
	"../../ui-vue/examples/buttons/groups.vue": () => import("./groups-Bwr6zG7Y.js"),
	"../../ui-vue/examples/buttons/variants.vue": () => import("./variants-CptLv34C.js"),
	"../../ui-vue/examples/cards/card.vue": () => import("./card-CW-Jy0ye.js"),
	"../../ui-vue/examples/cards/stat.vue": () => import("./stat-DOLTdvCh.js"),
	"../../ui-vue/examples/charts/output.vue": () => import("./output-CzbHKnnR.js"),
	"../../ui-vue/examples/charts/threshold.vue": () => import("./threshold-DX9uYIBg.js"),
	"../../ui-vue/examples/dropdowns/combobox.vue": () => import("./combobox-CyQZVAvX.js"),
	"../../ui-vue/examples/dropdowns/command.vue": () => import("./command-D7GX5PDE.js"),
	"../../ui-vue/examples/dropdowns/context-menu.vue": () => import("./context-menu-CIeOU1JQ.js"),
	"../../ui-vue/examples/dropdowns/menu.vue": () => import("./menu-V485wLLP.js"),
	"../../ui-vue/examples/dropdowns/select.vue": () => import("./select-TmuBtD38.js"),
	"../../ui-vue/examples/feedback/empty.vue": () => import("./empty-ClCS8qyd.js"),
	"../../ui-vue/examples/feedback/progress.vue": () => import("./progress-D3gZs1Py.js"),
	"../../ui-vue/examples/feedback/toast.vue": () => import("./toast-B-bGPJGu.js"),
	"../../ui-vue/examples/forms/input-group.vue": () => import("./input-group-8ffoswhB.js"),
	"../../ui-vue/examples/forms/request.vue": () => import("./request-DciDUzE1.js"),
	"../../ui-vue/examples/inputs/dates.vue": () => import("./dates-C0Kql51u.js"),
	"../../ui-vue/examples/inputs/otp.vue": () => import("./otp-Ckn9LBeX.js"),
	"../../ui-vue/examples/inputs/slider.vue": () => import("./slider-BfS9JF6S.js"),
	"../../ui-vue/examples/inputs/tags.vue": () => import("./tags-CeeJFcrM.js"),
	"../../ui-vue/examples/layout/accordion.vue": () => import("./accordion-BFS_iJ7x.js"),
	"../../ui-vue/examples/layout/carousel.vue": () => import("./carousel-B1vX3bQI.js"),
	"../../ui-vue/examples/layout/items.vue": () => import("./items-DoxaktmT.js"),
	"../../ui-vue/examples/layout/resizable.vue": () => import("./resizable-DH0L7yjR.js"),
	"../../ui-vue/examples/layout/titles.vue": () => import("./titles-Co72SfUQ.js"),
	"../../ui-vue/examples/mobile-components/actions.vue": () => import("./actions-NTO2TgI2.js"),
	"../../ui-vue/examples/mobile-components/numpad.vue": () => import("./numpad-C3jqTpAx.js"),
	"../../ui-vue/examples/mobile-components/screen.vue": () => import("./screen-KdSrhr3J.js"),
	"../../ui-vue/examples/navigation/cross.vue": () => import("./cross-CUqaGFRs.js"),
	"../../ui-vue/examples/navigation/menubar.vue": () => import("./menubar-D8OJlwn5.js"),
	"../../ui-vue/examples/navigation/navigation-menu.vue": () => import("./navigation-menu-D261ev7S.js"),
	"../../ui-vue/examples/navigation/path.vue": () => import("./path-Bzfir_if.js"),
	"../../ui-vue/examples/navigation/sidebar.vue": () => import("./sidebar-D4rOI904.js"),
	"../../ui-vue/examples/overlays/alert-dialog.vue": () => import("./alert-dialog-DfeC380f.js"),
	"../../ui-vue/examples/overlays/dialog.vue": () => import("./dialog-DLtfGY4H.js"),
	"../../ui-vue/examples/overlays/drawer.vue": () => import("./drawer-D6JMla7G.js"),
	"../../ui-vue/examples/overlays/popovers.vue": () => import("./popovers-ej-FVABz.js"),
	"../../ui-vue/examples/overlays/sheet.vue": () => import("./sheet-Cmtq-K66.js"),
	"../../ui-vue/examples/selection/checks.vue": () => import("./checks-DT-DeNL6.js"),
	"../../ui-vue/examples/selection/disclosure.vue": () => import("./disclosure-Cm3vrL6e.js"),
	"../../ui-vue/examples/selection/ok-nok.vue": () => import("./ok-nok-DonO-VHL.js"),
	"../../ui-vue/examples/statuses/alerts.vue": () => import("./alerts-u7WK5KSo.js"),
	"../../ui-vue/examples/statuses/statuses.vue": () => import("./statuses-Dkl-w1xd.js"),
	"../../ui-vue/examples/statuses/version.vue": () => import("./version-BdW6RoYW.js"),
	"../../ui-vue/examples/tables/data-table.vue": () => import("./data-table-CQk4Jcl3.js"),
	"../../ui-vue/examples/tables/simple.vue": () => import("./simple-D0ExixBo.js"),
	"../../ui-vue/examples/widgets/board.vue": () => import("./board-97SiOldp.js"),
	"../../ui-vue/examples/widgets/kanban.vue": () => import("./kanban-Dunspm35.js"),
	"../../ui-vue/examples/widgets/list.vue": () => import("./list-BaS6iXxw.js")
}), r;
async function i(i, a) {
	let o = n[`../../ui-vue/examples/${i}.vue`];
	if (!o) throw Error(`Нет примера ${i}`);
	let { default: s } = await o();
	r ||= new t({ render: (t) => t(e) }).$mount(document.body.appendChild(document.createElement("div")));
	let c = new t({ render: (e) => e(s) }).$mount(a.appendChild(document.createElement("div")));
	return () => {
		c.$destroy(), a.replaceChildren();
	};
}
export { i as mount };
