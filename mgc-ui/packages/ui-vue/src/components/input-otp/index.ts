import { slotComponent } from "@/lib/simple"

import { inputOtp } from "@kit/recipes/input-otp"

export { default as InputOTP } from "./InputOTP.vue"
export { default as InputOTPSlot } from "./InputOTPSlot.vue"
export { default as InputOTPSeparator } from "./InputOTPSeparator.vue"
export const InputOTPGroup = slotComponent(
  "InputOTPGroup",
  "div",
  "input-otp-group",
  inputOtp.group
)
