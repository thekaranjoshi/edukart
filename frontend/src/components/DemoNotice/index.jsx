import React from "react";
import { isDemo } from "../../urlConfig";
import { resetDemo } from "../../../../shared/demo/accounts.js";
import "./style.css";

const DemoNotice = () => {
  if (!isDemo) return null;
  return (
    <div className="demoNotice">
      <span>Demo mode: data stays in your browser</span>
      <button type="button" onClick={resetDemo}>
        Reset demo data
      </button>
    </div>
  );
};

export default DemoNotice;
