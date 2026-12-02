import { SplitterPanel } from "reka-ui"

import { slotComponent } from "@/lib/simple"

export { default as ResizablePanelGroup } from "./ResizablePanelGroup.vue"
export { default as ResizableHandle } from "./ResizableHandle.vue"
/** Панель: :default-size, :min-size, :max-size — в процентах. */
export const ResizablePanel = slotComponent("ResizablePanel", SplitterPanel, "resizable-panel", "")
