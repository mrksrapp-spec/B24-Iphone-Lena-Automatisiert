/*
We're constantly improving the code you see. 
Please share your feedback here: https://form.asana.com/?k=uvp-HPgd3_hyoXRBw1IcNg&d=1152665201300829
*/

import PropTypes from "prop-types";
import React from "react";
import "./style.css";

export const KeyboardKeysText = ({
  theme,
  secondarySymbol,
  className,
  symbolClassName,
  text = "q",
  symbolClassNameOverride,
  secondarySymbolClassName,
  text1 = "1",
}) => {
  return (
    <div
      className={`keyboard-keys-text ${secondarySymbol} ${theme} ${className}`}
    >
      {secondarySymbol === "off" && (
        <div className={`symbol ${symbolClassName}`}>{text}</div>
      )}

      {secondarySymbol === "on" && (
        <>
          <div className={`text-wrapper ${symbolClassNameOverride}`}>
            {text}
          </div>

          <div className={`secondary-symbol ${secondarySymbolClassName}`}>
            {text1}
          </div>
        </>
      )}
    </div>
  );
};

KeyboardKeysText.propTypes = {
  theme: PropTypes.oneOf(["dark", "light"]),
  secondarySymbol: PropTypes.oneOf(["off", "on"]),
  text: PropTypes.string,
  text1: PropTypes.string,
};
