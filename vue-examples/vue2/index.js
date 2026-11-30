import { Ji as e, ds as t } from "./dist-DuoICDEY.js";
// packages/ui-vue2/examples/runtime.js
t.config.productionTip = !1;
var n = /* #__PURE__ */ Object.assign({
	"../../ui-vue/examples/analytics/legend.vue": () => import("./legend-S8QoeUx_.js"),
	"../../ui-vue/examples/buttons/behaviour.vue": () => import("./behaviour-bm0aWMJM.js"),
	"../../ui-vue/examples/buttons/groups.vue": () => import("./groups-CptFtJzb.js"),
	"../../ui-vue/examples/buttons/variants.vue": () => import("./variants-CJZVF4Pg.js"),
	"../../ui-vue/examples/cards/card.vue": () => import("./card-bg_N2gXM.js"),
	"../../ui-vue/examples/cards/stat.vue": () => import("./stat-CD2UsU7g.js"),
	"../../ui-vue/examples/charts/output.vue": () => import("./output-CdAt9X6v.js"),
	"../../ui-vue/examples/charts/threshold.vue": () => import("./threshold-Ckje8q2f.js"),
	"../../ui-vue/examples/dropdowns/combobox.vue": () => import("./combobox-C_gVphJf.js"),
	"../../ui-vue/examples/dropdowns/command.vue": () => import("./command-BGJ1i5Wc.js"),
	"../../ui-vue/examples/dropdowns/context-menu.vue": () => import("./context-menu-DHMJ9oZH.js"),
	"../../ui-vue/examples/dropdowns/menu.vue": () => import("./menu-BcoUjrxi.js"),
	"../../ui-vue/examples/dropdowns/select.vue": () => import("./select-C5eTD_PA.js"),
	"../../ui-vue/examples/feedback/empty.vue": () => import("./empty-BmKCwaxr.js"),
	"../../ui-vue/examples/feedback/progress.vue": () => import("./progress-BxLZEueJ.js"),
	"../../ui-vue/examples/feedback/toast.vue": () => import("./toast-TIYIZ9G1.js"),
	"../../ui-vue/examples/forms/input-group.vue": () => import("./input-group-D1SOCbCC.js"),
	"../../ui-vue/examples/forms/request.vue": () => import("./request-x41b3nfT.js"),
	"../../ui-vue/examples/inputs/dates.vue": () => import("./dates-DTDL0Q0_.js"),
	"../../ui-vue/examples/inputs/otp.vue": () => import("./otp-vrpROTxT.js"),
	"../../ui-vue/examples/inputs/slider.vue": () => import("./slider-Do6RPjG9.js"),
	"../../ui-vue/examples/inputs/tags.vue": () => import("./tags-CpSJ7X3-.js"),
	"../../ui-vue/examples/layout/accordion.vue": () => import("./accordion-BG_9gQOC.js"),
	"../../ui-vue/examples/layout/carousel.vue": () => import("./carousel-E7p0No9R.js"),
	"../../ui-vue/examples/layout/items.vue": () => import("./items-k6NNGWNh.js"),
	"../../ui-vue/examples/layout/resizable.vue": () => import("./resizable-DfxJ49Wh.js"),
	"../../ui-vue/examples/layout/titles.vue": () => import("./titles-DytSTTsI.js"),
	"../../ui-vue/examples/mobile-components/actions.vue": () => import("./actions-DArfH0go.js"),
	"../../ui-vue/examples/mobile-components/numpad.vue": () => import("./numpad-CcsLNPVQ.js"),
	"../../ui-vue/examples/mobile-components/screen.vue": () => import("./screen-CGRIZTQ5.js"),
	"../../ui-vue/examples/navigation/cross.vue": () => import("./cross-BsranLHs.js"),
	"../../ui-vue/examples/navigation/menubar.vue": () => import("./menubar-C9BAygaS.js"),
	"../../ui-vue/examples/navigation/navigation-menu.vue": () => import("./navigation-menu-CPV6FEne.js"),
	"../../ui-vue/examples/navigation/path.vue": () => import("./path-BGixoPru.js"),
	"../../ui-vue/examples/navigation/sidebar.vue": () => import("./sidebar-BKP7B22o.js"),
	"../../ui-vue/examples/overlays/alert-dialog.vue": () => import("./alert-dialog-BvSY6I3I.js"),
	"../../ui-vue/examples/overlays/dialog.vue": () => import("./dialog-BC3FE8UG.js"),
	"../../ui-vue/examples/overlays/drawer.vue": () => import("./drawer-D3-66XwD.js"),
	"../../ui-vue/examples/overlays/popovers.vue": () => import("./popovers-CjWpgnk_.js"),
	"../../ui-vue/examples/overlays/sheet.vue": () => import("./sheet-DEreFhbb.js"),
	"../../ui-vue/examples/selection/checks.vue": () => import("./checks-Bo2en4G2.js"),
	"../../ui-vue/examples/selection/disclosure.vue": () => import("./disclosure-6iKBIp1f.js"),
	"../../ui-vue/examples/selection/ok-nok.vue": () => import("./ok-nok-DluMH3HL.js"),
	"../../ui-vue/examples/statuses/alerts.vue": () => import("./alerts-ByboFTne.js"),
	"../../ui-vue/examples/statuses/statuses.vue": () => import("./statuses-B8uEKQmA.js"),
	"../../ui-vue/examples/statuses/version.vue": () => import("./version-LB3SVE_g.js"),
	"../../ui-vue/examples/tables/data-table.vue": () => import("./data-table-DAwdSBnI.js"),
	"../../ui-vue/examples/tables/simple.vue": () => import("./simple-CDYVWC-A.js"),
	"../../ui-vue/examples/widgets/board.vue": () => import("./board-CsQX-jIr.js"),
	"../../ui-vue/examples/widgets/kanban.vue": () => import("./kanban-3at2bJDm.js"),
	"../../ui-vue/examples/widgets/list.vue": () => import("./list-a7b2wUz6.js")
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
