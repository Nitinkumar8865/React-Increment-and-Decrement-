import React from "react";

function Child({ value, onChange }) {
  return (
    <div>
      <input
        type="text"
        placeholder="Enter text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
    </div>
  );
}

export default Child;
