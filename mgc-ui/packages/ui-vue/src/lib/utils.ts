import { type ClassValue, clsx } from "clsx"
import { twMerge } from "tailwind-merge"

/** Склейка классов Tailwind (как `cn` в React-ките). */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}
