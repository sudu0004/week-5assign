import React from "react";

export default function Tile({ letter, status }) {
  // Dynamic class assignment based on state
  const classes = `tile ${letter ? "filled" : ""} ${status || ""}`;
  return <div className={classes}>{letter}</div>;
}