import React from "react";
import { Link } from "react-router-dom";
import "./style.css";

export const DuoDiscussionWrapper = () => {
  return (
    <Link className="duo-discussion-wrapper" to="/duo-discussion-1">
      <div className="recent">
        <img className="group-3" alt="Group" src="/img/group-9.png" />

        <div className="group-4">
          <div className="text-wrapper-10">JOHANNA STERN</div>

          <div className="text-wrapper-11">ANRUF</div>
        </div>

        <div className="fluent-call-end-wrapper">
          <div className="fluent-call-end">
            <img className="vector-6" alt="Vector" src="/img/vector-22.svg" />
          </div>
        </div>
      </div>
    </Link>
  );
};
