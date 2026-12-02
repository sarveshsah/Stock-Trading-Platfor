import { useState } from "react";
import "../Css/Brokerage.css";
const TABS = ["equity", "currency", "commodity"];
export default function Brokerage() {
  const [activeTab, setActiveTab] = useState("equity");
  const { columns, rows } = data[activeTab];
  return (
    <div className=" container mt-5 table-style">
      {/* Tabs */}
      <div className="row col-lg-12 col-md-6" >
      <nav className="container" style={{ display:"flex",justifyContent:"center",alignItems:"center",}}>
      <div style={{ display: "flex", borderBottom: "2px solid #e0e0e0", marginBottom: 20, }}>
        {TABS.map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            style={{
              padding: "50px 80px",
              background: "none",
              border: "none",
              borderBottom: activeTab === tab ? "2px solid #1a73e8" : "2px solid transparent",
              marginBottom: -2,
              color: activeTab === tab ? "#1a73e8" : "#666",
              fontWeight: activeTab === tab ? 600 : 400,
              fontSize: 20,
              cursor: "pointer",
              textTransform: "capitalize",
            }}
          >
            {tab}
          </button>
        ))}
      </div>
</nav>
</div>
      {/* Table */}
      <div className=" mb-5"style={{ border: "1px solid #e0e0e0", }}>
        <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13.5, }}>
          <thead>
            <tr>
              <th style={thStyle}></th>
              {columns.map((col) => (
                <th key={col} style={thStyle}>{col}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row, i) => (
              <tr key={i}>
                <td style={{ ...tdStyle, color: "#888", width: 130 }}>{row.label}</td>
                {row.values.map((val, j) => (
                  <td key={j} style={tdStyle}>
                    {val.split("\n").map((line, k) => (
                      <div key={k}>{line}</div>
                    ))}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
        </div>
        </div>
  );
}

const data = {
  equity: {
    columns: ["Equity delivery", "Equity intraday", "F&O – Futures", "F&O – Options"],
    rows: [
      {
        label: "Brokerage",
        values: [
          "Zero brokerage",
          "0.03% or ₹20/order, whichever is lower",
          "0.03% or ₹20/order, whichever is lower",
          "Flat ₹20 per executed order",
        ],
      },
      {
        label: "STT/CTT",
        values: [
          "0.1% on buy & sell",
          "0.025% on sell side",
          "0.05% on sell side",
          "• 0.15% of intrinsic value (exercised)\n• 0.15% on sell side (on premium)",
        ],
      },
      {
        label: "Transaction charges",
        values: [
          "NSE: 0.00307%\nBSE: 0.00375%",
          "NSE: 0.00307%\nBSE: 0.00375%",
          "NSE: 0.00183%\nBSE: 0",
          "NSE: 0.03553%\nBSE: 0.0325% (on premium)",
        ],
      },
      {
        label: "GST",
        values: Array(4).fill("18% on (brokerage + SEBI charges + transaction charges)"),
      },
      {
        label: "SEBI charges",
        values: Array(4).fill("₹10 / crore"),
      },
      {
        label: "Stamp charges",
        values: [
          "0.015% or ₹1500/crore on buy side",
          "0.003% or ₹300/crore on buy side",
          "0.002% or ₹200/crore on buy side",
          "0.003% or ₹300/crore on buy side",
        ],
      },
    ],
  },
  currency: {
    columns: ["Currency futures", "Currency options"],
    rows: [
      { label: "Brokerage", values: ["0.03% or ₹20/order, whichever is lower", "Flat ₹20 per order"] },
      { label: "STT/CTT", values: ["No STT", "No STT"] },
      { label: "Transaction charges", values: ["NSE: 0.00035%\nBSE: 0.00045%", "NSE: 0.03553%"] },
      { label: "GST", values: Array(2).fill("18% on (brokerage + SEBI + transaction charges)") },
      { label: "SEBI charges", values: Array(2).fill("₹10 / crore") },
      { label: "Stamp charges", values: Array(2).fill("0.0001% or ₹10/crore on buy side") },
    ],
  },
  commodity: {
    columns: ["Commodity futures", "Commodity options"],
    rows: [
      { label: "Brokerage", values: ["0.03% or ₹20/order, whichever is lower", "Flat ₹20 per order"] },
      { label: "STT/CTT", values: ["0.05% on sell side (non-agri)", "0.05% on sell side"] },
      { label: "Transaction charges", values: ["MCX: 0.0021%", "MCX: 0.05% (on premium)"] },
      { label: "GST", values: Array(2).fill("18% on (brokerage + SEBI + transaction charges)") },
      { label: "SEBI charges", values: Array(2).fill("₹10 / crore") },
      { label: "Stamp charges", values: ["0.002% or ₹200/crore on buy side", "0.003% or ₹300/crore on buy side"] },
    ],
  },
};
const thStyle = {
  textAlign: "left",
  padding: "10px 14px",
  fontWeight: 500,
  color: "#666",
  borderBottom: "1px solid #e0e0e0",
  fontSize: 13,
};

const tdStyle = {
  padding: "12px 14px",
  borderBottom: "1px solid #f0f0f0",
  verticalAlign: "top",
  lineHeight: 1.55,
};