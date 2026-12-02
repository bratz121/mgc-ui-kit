import type { Component } from "vue"

export type BottomNavItem = { id: string; label: string; icon: Component; badge?: number; badgeTone?: "default" | "overdue" }
export type ChipOption = { value: string; label: string; count?: number }
