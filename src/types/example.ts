export type ButtonState = "default" | "loading" | "disabled";

interface ButtonConfig {
  text: string;
  disabled: boolean;
}

export const BUTTON_CONFIG: Record<ButtonState, ButtonConfig> = {
  default: {
    text: "Submit",
    disabled: false,
  },
  loading: {
    text: "Loading...",
    disabled: true,
  },
  disabled: {
    text: "Disabled",
    disabled: true,
  },
};
