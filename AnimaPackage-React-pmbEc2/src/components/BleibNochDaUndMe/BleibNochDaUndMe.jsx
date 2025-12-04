/*
We're constantly improving the code you see. 
Please share your feedback here: https://form.asana.com/?k=uvp-HPgd3_hyoXRBw1IcNg&d=1152665201300829
*/

import PropTypes from "prop-types";
import React from "react";
import "./style.css";

export const BleibNochDaUndMe = ({ property1, className, divClassName }) => {
  return (
    <div className={`bleib-noch-da-und-me ${property1} ${className}`}>
      <div className={`b ${divClassName}`}>
        {property1 === "zero" && <>B</>}

        {property1 === "one" && <>Bl</>}

        {property1 === "two" && <>Ble</>}

        {property1 === "three" && <>Blei</>}

        {["five", "four"].includes(property1) && <>Bleib</>}

        {property1 === "six" && <>Bleib n</>}

        {property1 === "seven" && <>Bleib no</>}

        {property1 === "eight" && <>Bleib noc</>}

        {["nine", "ten"].includes(property1) && <>Bleib noch</>}

        {property1 === "eleven" && <>Bleib noch d</>}

        {["thirteen", "twelve"].includes(property1) && <>Bleib noch da</>}

        {property1 === "fourteen" && <>Bleib noch da u</>}

        {property1 === "fifteen" && <>Bleib noch da un</>}

        {["seventeen", "sixteen"].includes(property1) && <>Bleib noch da und</>}

        {property1 === "eighteen" && (
          <p className="text-wrapper-42">Bleib noch da und m</p>
        )}

        {property1 === "nineteen" && (
          <p className="text-wrapper-42">Bleib noch da und me</p>
        )}

        {property1 === "twenty" && (
          <p className="text-wrapper-42">Bleib noch da und mel</p>
        )}

        {property1 === "twenty-one" && (
          <p className="text-wrapper-42">Bleib noch da und meld</p>
        )}

        {["twenty-three", "twenty-two"].includes(property1) && (
          <p className="text-wrapper-42">Bleib noch da und melde</p>
        )}

        {property1 === "twenty-four" && (
          <p className="text-wrapper-42">Bleib noch da und melde d</p>
        )}

        {property1 === "twenty-five" && (
          <p className="text-wrapper-42">Bleib noch da und melde di</p>
        )}

        {property1 === "twenty-six" && (
          <p className="text-wrapper-42">Bleib noch da und melde dic</p>
        )}

        {property1 === "twenty-seven" && (
          <p className="text-wrapper-42">Bleib noch da und melde dich</p>
        )}

        {["twenty-eight", "twenty-nine"].includes(property1) && (
          <p className="text-wrapper-42">Bleib noch da und melde dich,</p>
        )}

        {property1 === "thirty" && (
          <p className="text-wrapper-42">Bleib noch da und melde dich, f</p>
        )}

        {property1 === "thirty-one" && (
          <p className="text-wrapper-42">Bleib noch da und melde dich, fa</p>
        )}

        {property1 === "thirty-two" && (
          <p className="text-wrapper-42">Bleib noch da und melde dich, fal</p>
        )}

        {property1 === "thirty-three" && (
          <p className="text-wrapper-42">Bleib noch da und melde dich, fall</p>
        )}

        {["thirty-five", "thirty-four"].includes(property1) && (
          <p className="text-wrapper-42">Bleib noch da und melde dich, falls</p>
        )}

        {property1 === "thirty-six" && (
          <p className="text-wrapper-42">
            Bleib noch da und melde dich, falls C
          </p>
        )}

        {property1 === "thirty-seven" && (
          <p className="text-wrapper-42">
            Bleib noch da und melde dich, falls Ch
          </p>
        )}

        {property1 === "thirty-eight" && (
          <p className="text-wrapper-42">
            Bleib noch da und melde dich, falls Chr
          </p>
        )}

        {property1 === "thirty-nine" && (
          <p className="text-wrapper-42">
            Bleib noch da und melde dich, falls Chri
          </p>
        )}

        {["forty-one", "forty"].includes(property1) && (
          <p className="text-wrapper-42">
            Bleib noch da und melde dich, falls Chris
          </p>
        )}

        {property1 === "forty-two" && (
          <p className="text-wrapper-42">
            Bleib noch da und melde dich, falls Chris a
          </p>
        )}

        {property1 === "forty-three" && (
          <p className="text-wrapper-42">
            Bleib noch da und melde dich, falls Chris au
          </p>
        )}

        {property1 === "forty-four" && (
          <p className="text-wrapper-42">
            Bleib noch da und melde dich, falls Chris auf
          </p>
        )}

        {property1 === "forty-five" && (
          <p className="text-wrapper-42">
            Bleib noch da und melde dich, falls Chris auft
          </p>
        )}

        {property1 === "forty-six" && (
          <p className="text-wrapper-42">
            Bleib noch da und melde dich, falls Chris aufta
          </p>
        )}

        {property1 === "forty-seven" && (
          <p className="text-wrapper-42">
            Bleib noch da und melde dich, falls Chris auftau
          </p>
        )}

        {property1 === "forty-eight" && (
          <p className="text-wrapper-42">
            Bleib noch da und melde dich, falls Chris auftauc
          </p>
        )}

        {property1 === "forty-nine" && (
          <p className="text-wrapper-42">
            Bleib noch da und melde dich, falls Chris auftauch
          </p>
        )}

        {property1 === "fifty" && (
          <p className="text-wrapper-42">
            Bleib noch da und melde dich, falls Chris auftaucht
          </p>
        )}

        {property1 === "default" && (
          <p className="text-wrapper-42">
            Bleib noch da und melde dich, falls Chris auftaucht.
          </p>
        )}
      </div>
    </div>
  );
};

BleibNochDaUndMe.propTypes = {
  property1: PropTypes.oneOf([
    "sixteen",
    "twenty-five",
    "thirty-nine",
    "thirty-four",
    "forty-seven",
    "forty-eight",
    "zero",
    "forty-two",
    "seventeen",
    "ten",
    "twelve",
    "twenty-one",
    "five",
    "eight",
    "forty-one",
    "forty-four",
    "forty-six",
    "twenty-two",
    "twenty-seven",
    "twenty-eight",
    "default",
    "twenty-three",
    "four",
    "eighteen",
    "one",
    "twenty-nine",
    "thirteen",
    "twenty-four",
    "thirty",
    "thirty-three",
    "twenty",
    "thirty-five",
    "thirty-seven",
    "forty",
    "three",
    "nine",
    "thirty-eight",
    "fourteen",
    "twenty-six",
    "thirty-six",
    "seven",
    "forty-five",
    "forty-nine",
    "fifteen",
    "two",
    "fifty",
    "thirty-two",
    "nineteen",
    "eleven",
    "thirty-one",
    "six",
    "forty-three",
  ]),
};
