import React, { useState } from "react";
import Child from "./child.js";

function Parent() {
  const [childValue, setChildValue] = useState("");

  return (
    <div>
      <h2>Parent Component</h2>
      <Child value={childValue} onChange={setChildValue} />
      <p>Value from Child: {childValue}</p>
    </div>
  );
}

export default Parent;
