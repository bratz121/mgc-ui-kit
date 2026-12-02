import { slotComponent } from "@/lib/simple"

export { default as InputOTP } from "./InputOTP.vue"
export { default as InputOTPSlot } from "./InputOTPSlot.vue"
export { default as InputOTPSeparator } from "./InputOTPSeparator.vue"
export const InputOTPGroup = slotComponent(
  "InputOTPGroup",
  "div",
  "input-otp-group",
  "flex items-center rounded-lg has-aria-invalid:border-warning has-aria-invalid:ring-3 has-aria-invalid:ring-warning/20 dark:has-aria-invalid:ring-warning/40"
)
