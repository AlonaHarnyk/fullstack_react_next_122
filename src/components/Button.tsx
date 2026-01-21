import { BUTTON_CONFIG, type ButtonState } from "../types/example"

interface ButtonProps {
  state: ButtonState 
}

export function Button({ state }: ButtonProps) {
  const { text, disabled } = BUTTON_CONFIG[state]

  return <button disabled={disabled}>{text}</button>
}