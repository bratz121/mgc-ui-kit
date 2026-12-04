/** Vue 2 считает эти имена тегами SVG в любом регистре: <Switch> и <Line> в шаблоне не станут компонентами. */
export const RESERVED = new Set(["Switch", "Line", "Text", "Polygon", "Image", "Marker", "Mask", "Pattern", "Filter", "Symbol", "Circle", "Rect", "Path"])
