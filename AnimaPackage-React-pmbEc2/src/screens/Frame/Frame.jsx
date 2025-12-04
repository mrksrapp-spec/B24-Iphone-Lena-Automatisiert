import React from "react";
import { Link } from "react-router-dom";
import "./style.css";

export const Frame = () => {
  return (
    <div className="frame">
      <div className="ANRUF-wrapper">
        <div className="ANRUF">
          <div className="rectangle-33" />

          <div className="group-9">
            <div className="text-wrapper-40">JOHANNA STERN</div>

            <div className="text-wrapper-41">EINGEHENDER ANRUF</div>
          </div>

          <div className="group-10">
            <div className="fluent-call-end-2">
              <img
                className="vector-27"
                alt="Vector"
                src="/img/vector-45.svg"
              />
            </div>
          </div>

          <Link className="group-11" to="/duo-discussion-3">
            <div className="fluent-call-end-2">
              <img
                className="vector-28"
                alt="Vector"
                src="/img/vector-46.svg"
              />
            </div>
          </Link>
        </div>
      </div>
    </div>
  );
};
