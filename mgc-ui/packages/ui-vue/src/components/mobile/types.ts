import type { Component } from "vue"

export type BottomNavItem = { id: string; label: string; icon: Component; badge?: number; badgeTone?: "default" | "overdue" }
export type ChipOption = { value: string; label: string; count?: number }
export type KpiHeroMetric = { label: string; value: number }
export type MobileTone = "success" | "warning" | "info" | "critical" | "neutral"
export type SwipeAction = { id: string; label: string; icon?: Component; tone?: "default" | "secondary" | "destructive" }
export type ChoiceTile = { value: string; label: string; icon?: Component }
