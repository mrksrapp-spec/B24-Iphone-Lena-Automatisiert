import React from "react";
import { Link } from "react-router-dom";
import { KeyboardKeysText } from "../../components/KeyboardKeysText";
import "./style.css";

export const DuoDiscussionScreen = () => {
  return (
    <div className="duo-discussion-screen">
      <div className="button-circle-send">
        <div className="icon-send-message">
          <img className="vector" alt="Vector" src="/img/vector-14.svg" />

          <img className="img" alt="Vector" src="/img/vector-15.svg" />
        </div>
      </div>

      <div className="input-send">
        <div className="div">Nachricht</div>

        <div className="vector-wrapper">
          <img className="vector-2" alt="Vector" src="/img/vector-16.svg" />
        </div>

        <div className="vector-wrapper">
          <img className="vector-3" alt="Vector" src="/img/vector-17.svg" />
        </div>

        <div className="vector-wrapper">
          <img className="vector-4" alt="Vector" src="/img/vector-18.svg" />
        </div>
      </div>

      <div className="discussion-bubble">
        <div className="text-wrapper-2">Die melden sich</div>
      </div>

      <div className="rectangle-2" />

      <div className="icon-arrow-left">
        <img className="vector-5" alt="Vector" src="/img/vector-19.svg" />
      </div>

      <div className="text-wrapper-3">Offline</div>

      <img
        className="call-visio"
        alt="Call visio"
        src="/img/call-visio-2.svg"
      />

      <div className="text-wrapper-4">Mara Hermann</div>

      <img
        className="iphone-with-notch"
        alt="Iphone with notch"
        src="/img/iphone-with-notch-dark-2.svg"
      />

      <div className="group">
        <div className="ellipse" />

        <img className="unnamed" alt="Unnamed" src="/img/unnamed-2-1-2.png" />
      </div>

      <div className="CHAT">
        <div className="discussion-bubble-wrapper">
          <div className="discussion-bubble-2">
            <p className="p">Wann bist du im Büro?</p>
          </div>
        </div>

        <div className="discussion-bubble-3">
          <div className="discussion-bubble-4">
            <p className="text-wrapper-5">
              Dauert noch etwas, 15 min - soll ich dir einen Kaffee mitbringen?
            </p>
          </div>
        </div>

        <div className="wollten-die-die-wrapper">
          <p className="wollten-die-die">
            Wollten die die Unterlagen nicht <br />
            heute schicken?
          </p>
        </div>

        <div className="discussion-bubble-5">
          <div className="discussion-bubble-6">
            <div className="text-wrapper-6">Danke</div>
          </div>
        </div>
      </div>

      <Link className="TEXTFELD" to="/duo-discussion-4">
        <div className="rectangle-3" />

        <div className="rectangle-4" />

        <div className="icon-send-message-wrapper">
          <div className="icon-send-message">
            <img className="vector" alt="Vector" src="/img/vector-14.svg" />

            <img className="img" alt="Vector" src="/img/vector-15.svg" />
          </div>
        </div>

        <div className="group-2">
          <img className="line" alt="Line" src="/img/line-29-1.svg" />

          <img className="line-2" alt="Line" src="/img/line-30-1.svg" />
        </div>
      </Link>

      <div className="text-wrapper-7">Nachricht</div>

      <div className="rectangle-5" />

      <div className="action">
        <img className="icon" alt="Icon" src="/img/icon-6.svg" />
      </div>

      <div className="backspace">
        <img className="icon-2" alt="Icon" src="/img/icon-7.svg" />
      </div>

      <div className="dot">
        <div className="text-wrapper-8">.</div>
      </div>

      <div className="space" />

      <div className="comma">
        <div className="text-wrapper-8">,</div>
      </div>

      <div className="symbols">
        <div className="text-wrapper-9">?123</div>
      </div>

      <div className="shift">
        <img className="icon-3" alt="Icon" src="/img/icon-8.svg" />
      </div>

      <div className="letters">
        <KeyboardKeysText
          className="m"
          secondarySymbol="off"
          symbolClassName="keyboard-keys-text-key"
          text="m"
          theme="light"
        />
        <KeyboardKeysText
          className="n"
          secondarySymbol="off"
          symbolClassName="keyboard-keys-text-key"
          text="n"
          theme="light"
        />
        <KeyboardKeysText
          className="keyboard-keys-text-instance"
          secondarySymbol="off"
          symbolClassName="keyboard-keys-text-key"
          text="b"
          theme="light"
        />
        <KeyboardKeysText
          className="v"
          secondarySymbol="off"
          symbolClassName="keyboard-keys-text-key"
          text="v"
          theme="light"
        />
        <KeyboardKeysText
          className="c"
          secondarySymbol="off"
          symbolClassName="keyboard-keys-text-key"
          text="c"
          theme="light"
        />
        <KeyboardKeysText
          className="x"
          secondarySymbol="off"
          symbolClassName="keyboard-keys-text-key"
          text="x"
          theme="light"
        />
        <KeyboardKeysText
          className="z"
          secondarySymbol="off"
          symbolClassName="keyboard-keys-text-key"
          text="z"
          theme="light"
        />
        <KeyboardKeysText
          className="l"
          secondarySymbol="off"
          symbolClassName="keyboard-keys-text-key"
          text="l"
          theme="light"
        />
        <KeyboardKeysText
          className="k"
          secondarySymbol="off"
          symbolClassName="keyboard-keys-text-key"
          text="k"
          theme="light"
        />
        <KeyboardKeysText
          className="j"
          secondarySymbol="off"
          symbolClassName="keyboard-keys-text-key"
          text="j"
          theme="light"
        />
        <KeyboardKeysText
          className="h"
          secondarySymbol="off"
          symbolClassName="keyboard-keys-text-key"
          text="h"
          theme="light"
        />
        <KeyboardKeysText
          className="g"
          secondarySymbol="off"
          symbolClassName="keyboard-keys-text-key"
          text="g"
          theme="light"
        />
        <KeyboardKeysText
          className="f"
          secondarySymbol="off"
          symbolClassName="keyboard-keys-text-key"
          text="f"
          theme="light"
        />
        <KeyboardKeysText
          className="d"
          secondarySymbol="off"
          symbolClassName="keyboard-keys-text-key"
          text="d"
          theme="light"
        />
        <KeyboardKeysText
          className="s"
          secondarySymbol="off"
          symbolClassName="keyboard-keys-text-key"
          text="s"
          theme="light"
        />
        <KeyboardKeysText
          className="a"
          secondarySymbol="off"
          symbolClassName="keyboard-keys-text-key"
          text="a"
          theme="light"
        />
        <KeyboardKeysText
          className="p-2"
          secondarySymbol="on"
          secondarySymbolClassName="design-component-instance-node"
          symbolClassNameOverride="keyboard-keys-text-key-instance"
          text="p"
          text1="0"
          theme="light"
        />
        <KeyboardKeysText
          className="o"
          secondarySymbol="on"
          secondarySymbolClassName="design-component-instance-node"
          symbolClassNameOverride="keyboard-keys-text-key-instance"
          text="o"
          text1="9"
          theme="light"
        />
        <KeyboardKeysText
          className="i"
          secondarySymbol="on"
          secondarySymbolClassName="design-component-instance-node"
          symbolClassNameOverride="keyboard-keys-text-key-instance"
          text="i"
          text1="8"
          theme="light"
        />
        <KeyboardKeysText
          className="u"
          secondarySymbol="on"
          secondarySymbolClassName="design-component-instance-node"
          symbolClassNameOverride="keyboard-keys-text-key-instance"
          text="u"
          text1="7"
          theme="light"
        />
        <KeyboardKeysText
          className="y"
          secondarySymbol="on"
          secondarySymbolClassName="design-component-instance-node"
          symbolClassNameOverride="keyboard-keys-text-key-instance"
          text="y"
          text1="6"
          theme="light"
        />
        <KeyboardKeysText
          className="t"
          secondarySymbol="on"
          secondarySymbolClassName="design-component-instance-node"
          symbolClassNameOverride="keyboard-keys-text-key-instance"
          text="t"
          text1="5"
          theme="light"
        />
        <KeyboardKeysText
          className="r"
          secondarySymbol="on"
          secondarySymbolClassName="design-component-instance-node"
          symbolClassNameOverride="keyboard-keys-text-key-instance"
          text="r"
          text1="4"
          theme="light"
        />
        <KeyboardKeysText
          className="e"
          secondarySymbol="on"
          secondarySymbolClassName="design-component-instance-node"
          symbolClassNameOverride="keyboard-keys-text-key-instance"
          text="e"
          text1="3"
          theme="light"
        />
        <KeyboardKeysText
          className="w"
          secondarySymbol="on"
          secondarySymbolClassName="design-component-instance-node"
          symbolClassNameOverride="keyboard-keys-text-key-instance"
          text="w"
          text1="2"
          theme="light"
        />
        <KeyboardKeysText
          className="q"
          secondarySymbol="on"
          secondarySymbolClassName="design-component-instance-node"
          symbolClassNameOverride="keyboard-keys-text-key-instance"
          text="q"
          text1="1"
          theme="light"
        />
      </div>
    </div>
  );
};
