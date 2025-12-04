import { KeyboardKeysText } from ".";

export default {
  title: "Components/KeyboardKeysText",
  component: KeyboardKeysText,

  argTypes: {
    theme: {
      options: ["dark", "light"],
      control: { type: "select" },
    },
    secondarySymbol: {
      options: ["off", "on"],
      control: { type: "select" },
    },
  },
};

export const Default = {
  args: {
    theme: "dark",
    secondarySymbol: "off",
    className: {},
    symbolClassName: {},
    text: "q",
    symbolClassNameOverride: {},
    secondarySymbolClassName: {},
    text1: "1",
  },
};
