import React from "react";
import { Link } from "react-router-dom";
import { BleibNochDaUndMe } from "../../components/BleibNochDaUndMe";
import { KeyboardKeysText } from "../../components/KeyboardKeysText";
import "./style.css";

export const Screen4 = () => {
  return (
    <div className="screen-4">
      <div className="button-circle-send-3">
        <div className="icon-send-message-3">
          <img className="vector-13" alt="Vector" src="/img/vector-14.svg" />

          <img className="vector-14" alt="Vector" src="/img/vector-15.svg" />
        </div>
      </div>

      <div className="input-send-3">
        <div className="text-wrapper-22">Nachricht</div>

        <div className="vector-wrapper-2">
          <img className="vector-15" alt="Vector" src="/img/vector-16.svg" />
        </div>

        <div className="vector-wrapper-2">
          <img className="vector-16" alt="Vector" src="/img/vector-17.svg" />
        </div>

        <div className="vector-wrapper-2">
          <img className="vector-17" alt="Vector" src="/img/vector-18.svg" />
        </div>
      </div>

      <div className="discussion-bubble-15">
        <div className="text-wrapper-23">Die melden sich</div>
      </div>

      <div className="rectangle-8" />

      <div className="icon-arrow-left-3">
        <img className="vector-18" alt="Vector" src="/img/vector-19.svg" />
      </div>

      <div className="text-wrapper-24">Offline</div>

      <img
        className="call-visio-3"
        alt="Call visio"
        src="/img/call-visio-4.svg"
      />

      <div className="text-wrapper-25">Mara Hermann</div>

      <img
        className="iphone-with-notch-3"
        alt="Iphone with notch"
        src="/img/iphone-with-notch-dark-4.svg"
      />

      <div className="group-6">
        <div className="ellipse-3" />

        <img className="unnamed-3" alt="Unnamed" src="/img/unnamed-2-1-2.png" />
      </div>

      <div className="CHAT-3">
        <div className="discussion-bubble-16">
          <div className="discussion-bubble-17">
            <p className="text-wrapper-26">Wann bist du im Büro?</p>
          </div>
        </div>

        <div className="discussion-bubble-18">
          <div className="discussion-bubble-19">
            <p className="text-wrapper-27">
              Dauert noch etwas, 15 min - soll ich dir einen Kaffee mitbringen?
            </p>
          </div>
        </div>

        <div className="discussion-bubble-20">
          <p className="wollten-die-die-3">
            Wollten die die Unterlagen nicht <br />
            heute schicken?
          </p>
        </div>

        <div className="discussion-bubble-21">
          <div className="discussion-bubble-22">
            <div className="text-wrapper-28">Danke</div>
          </div>
        </div>
      </div>

      <div className="TEXTFELD-3">
        <div className="rectangle-9" />

        <div className="rectangle-10" />

        <Link className="button-circle-send-4" to="/duo-discussion-6">
          <div className="icon-send-message-3">
            <img className="vector-13" alt="Vector" src="/img/vector-14.svg" />

            <img className="vector-14" alt="Vector" src="/img/vector-15.svg" />
          </div>
        </Link>

        <div className="group-7">
          <img className="line-3" alt="Line" src="/img/line-29-1.svg" />

          <img className="line-4" alt="Line" src="/img/line-30-1.svg" />
        </div>
      </div>

      <BleibNochDaUndMe
        className="bleib-noch-da-und-me-instance"
        divClassName="bleib-noch-da-und-me-2"
        property1="zero"
      />
      <div className="rectangle-11" />

      <div className="action-2">
        <img className="icon-7" alt="Icon" src="/img/icon-6.svg" />
      </div>

      <div className="backspace-3">
        <img className="icon-8" alt="Icon" src="/img/icon-7.svg" />
      </div>

      <div className="dot-3">
        <div className="text-wrapper-29">.</div>
      </div>

      <div className="space-3" />

      <div className="comma-3">
        <div className="text-wrapper-29">,</div>
      </div>

      <div className="symbols-3">
        <div className="text-wrapper-30">?123</div>
      </div>

      <div className="shift-3">
        <img className="icon-9" alt="Icon" src="/img/icon-8.svg" />
      </div>

      <div className="letters-3">
        <KeyboardKeysText
          className="m-3"
          secondarySymbol="off"
          symbolClassName="keyboard-keys-text-5"
          text="m"
          theme="light"
        />
        <KeyboardKeysText
          className="n-3"
          secondarySymbol="off"
          symbolClassName="keyboard-keys-text-5"
          text="n"
          theme="light"
        />
        <KeyboardKeysText
          className="b-3"
          secondarySymbol="off"
          symbolClassName="keyboard-keys-text-5"
          text="b"
          theme="light"
        />
        <KeyboardKeysText
          className="v-3"
          secondarySymbol="off"
          symbolClassName="keyboard-keys-text-5"
          text="v"
          theme="light"
        />
        <KeyboardKeysText
          className="c-3"
          secondarySymbol="off"
          symbolClassName="keyboard-keys-text-5"
          text="c"
          theme="light"
        />
        <KeyboardKeysText
          className="x-3"
          secondarySymbol="off"
          symbolClassName="keyboard-keys-text-5"
          text="x"
          theme="light"
        />
        <KeyboardKeysText
          className="z-3"
          secondarySymbol="off"
          symbolClassName="keyboard-keys-text-5"
          text="z"
          theme="light"
        />
        <KeyboardKeysText
          className="l-3"
          secondarySymbol="off"
          symbolClassName="keyboard-keys-text-5"
          text="l"
          theme="light"
        />
        <KeyboardKeysText
          className="k-3"
          secondarySymbol="off"
          symbolClassName="keyboard-keys-text-5"
          text="k"
          theme="light"
        />
        <KeyboardKeysText
          className="j-3"
          secondarySymbol="off"
          symbolClassName="keyboard-keys-text-5"
          text="j"
          theme="light"
        />
        <KeyboardKeysText
          className="h-3"
          secondarySymbol="off"
          symbolClassName="keyboard-keys-text-5"
          text="h"
          theme="light"
        />
        <KeyboardKeysText
          className="g-3"
          secondarySymbol="off"
          symbolClassName="keyboard-keys-text-5"
          text="g"
          theme="light"
        />
        <KeyboardKeysText
          className="f-3"
          secondarySymbol="off"
          symbolClassName="keyboard-keys-text-5"
          text="f"
          theme="light"
        />
        <KeyboardKeysText
          className="d-3"
          secondarySymbol="off"
          symbolClassName="keyboard-keys-text-5"
          text="d"
          theme="light"
        />
        <KeyboardKeysText
          className="s-3"
          secondarySymbol="off"
          symbolClassName="keyboard-keys-text-5"
          text="s"
          theme="light"
        />
        <KeyboardKeysText
          className="a-3"
          secondarySymbol="off"
          symbolClassName="keyboard-keys-text-5"
          text="a"
          theme="light"
        />
        <KeyboardKeysText
          className="p-4"
          secondarySymbol="on"
          secondarySymbolClassName="keyboard-keys-text-7"
          symbolClassNameOverride="keyboard-keys-text-6"
          text="p"
          text1="0"
          theme="light"
        />
        <KeyboardKeysText
          className="o-3"
          secondarySymbol="on"
          secondarySymbolClassName="keyboard-keys-text-7"
          symbolClassNameOverride="keyboard-keys-text-6"
          text="o"
          text1="9"
          theme="light"
        />
        <KeyboardKeysText
          className="i-3"
          secondarySymbol="on"
          secondarySymbolClassName="keyboard-keys-text-7"
          symbolClassNameOverride="keyboard-keys-text-6"
          text="i"
          text1="8"
          theme="light"
        />
        <KeyboardKeysText
          className="u-3"
          secondarySymbol="on"
          secondarySymbolClassName="keyboard-keys-text-7"
          symbolClassNameOverride="keyboard-keys-text-6"
          text="u"
          text1="7"
          theme="light"
        />
        <KeyboardKeysText
          className="y-3"
          secondarySymbol="on"
          secondarySymbolClassName="keyboard-keys-text-7"
          symbolClassNameOverride="keyboard-keys-text-6"
          text="y"
          text1="6"
          theme="light"
        />
        <KeyboardKeysText
          className="t-3"
          secondarySymbol="on"
          secondarySymbolClassName="keyboard-keys-text-7"
          symbolClassNameOverride="keyboard-keys-text-6"
          text="t"
          text1="5"
          theme="light"
        />
        <KeyboardKeysText
          className="r-3"
          secondarySymbol="on"
          secondarySymbolClassName="keyboard-keys-text-7"
          symbolClassNameOverride="keyboard-keys-text-6"
          text="r"
          text1="4"
          theme="light"
        />
        <KeyboardKeysText
          className="e-3"
          secondarySymbol="on"
          secondarySymbolClassName="keyboard-keys-text-7"
          symbolClassNameOverride="keyboard-keys-text-6"
          text="e"
          text1="3"
          theme="light"
        />
        <KeyboardKeysText
          className="w-3"
          secondarySymbol="on"
          secondarySymbolClassName="keyboard-keys-text-7"
          symbolClassNameOverride="keyboard-keys-text-6"
          text="w"
          text1="2"
          theme="light"
        />
        <KeyboardKeysText
          className="q-3"
          secondarySymbol="on"
          secondarySymbolClassName="keyboard-keys-text-7"
          symbolClassNameOverride="keyboard-keys-text-6"
          text="q"
          text1="1"
          theme="light"
        />
      </div>
    </div>
  );
};
