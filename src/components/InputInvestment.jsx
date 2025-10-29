import React, { useState } from "react";
// import "./InputInvestment.css"; // optional: style file in your project

export default function InutInvestment() {
  const [values, setValues] = useState({
    InitialInvestment: "",
    AnnualInvestment: "",
    expectedReturn: "",
    duration: "",
  });

  // helper to allow numeric input (optional leading -, one decimal)
  const numericFilter = (raw, allowNegative = true) => {
    if (raw === "") return "";
    // allow only digits and at most one dot, optionally a leading minus
    const regex = allowNegative ? /^-?\d*\.?\d*$/ : /^\d*\.?\d*$/;
    const match = raw.match(regex);
    // If full value matches allowed pattern return it; otherwise try to strip invalid chars
    if (match) return raw;
    // strip all except digits and dot and optional leading minus
    let filtered = raw.replace(/[^\d.-]/g, "");
    // ensure at most one dot
    const parts = filtered.split(".");
    if (parts.length > 1) filtered = parts.shift() + "." + parts.join("");
    // ensure at most one leading minus and only at start
    filtered = filtered.replace(/-/g, "");
    if (allowNegative && raw[0] === "-") filtered = "-" + filtered;
    return filtered;
  };

  const handleChange = (key, raw) => {
    // expectedReturn and duration must not be negative
    const allowNegative = !(key === "expectedReturn" || key === "duration");
    const value = numericFilter(raw, allowNegative);

    // If user typed a leading '-' for a field that disallows negatives, drop it
    const normalized =
      (key === "expectedReturn" || key === "duration") && value.startsWith("-")
        ? value.replace(/-/g, "")
        : value;

    setValues((s) => ({ ...s, [key]: normalized }));
  };

  return (
    <div className="input-investment-wrapper" style={wrapperStyle}>
      <div className="row" style={rowStyle}>
        <label style={labelStyle}>InitialInvestment</label>
        <textarea
          rows={1}
          inputMode="decimal"
          value={values.InitialInvestment}
          onChange={(e) => handleChange("InitialInvestment", e.target.value)}
          style={textareaStyle}
          aria-label="Initial Investment"
        />
      </div>

      <div className="row" style={rowStyle}>
        <label style={labelStyle}>AnnualInvestment</label>
        <textarea
          rows={1}
          inputMode="decimal"
          value={values.AnnualInvestment}
          onChange={(e) => handleChange("AnnualInvestment", e.target.value)}
          style={textareaStyle}
          aria-label="Annual Investment"
        />
      </div>

      <div className="row" style={rowStyle}>
        <label style={labelStyle}>expectedReturn</label>
        <textarea
          rows={1}
          inputMode="decimal"
          value={values.expectedReturn}
          onChange={(e) => handleChange("expectedReturn", e.target.value)}
          style={textareaStyle}
          aria-label="Expected Return"
        />
      </div>

      <div className="row" style={rowStyle}>
        <label style={labelStyle}>duration</label>
        <textarea
          rows={1}
          inputMode="numeric"
          value={values.duration}
          onChange={(e) => handleChange("duration", e.target.value)}
          style={textareaStyle}
          aria-label="Duration"
        />
      </div>
    </div>
  );
}

/*
 Inline fallback styles to ensure green background and alignment out-of-the-box.
 You can remove these if you add styling in InputInvestment.css in your project.
*/
const wrapperStyle = {
  backgroundColor: "#e6f9e6", // pale green
  padding: "16px",
  borderRadius: "8px",
  maxWidth: "520px",
};

const rowStyle = {
  display: "flex",
  alignItems: "center",
  gap: "12px",
  marginBottom: "10px",
};

const labelStyle = {
  minWidth: "150px",
  fontWeight: 600,
  color: "#054d09",
};

const textareaStyle = {
  flex: 1,
  padding: "8px 10px",
  borderRadius: "6px",
  border: "1px solid #bfe6bf",
  background: "white",
  resize: "none",
  fontSize: "14px",
  lineHeight: "18px",
};
