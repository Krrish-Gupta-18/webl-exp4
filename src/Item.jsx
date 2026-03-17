import React, { useState } from "react";

function Item({ data }) {
  const [showDetails, setShowDetails] = useState(false);

  return (
    <div style={{ border: "1px solid #ccc", margin: "10px", padding: "10px" }}>
      <h3>{data.title}</h3>

      <button onClick={() => setShowDetails(!showDetails)}>
        {showDetails ? "Hide" : "Show"} Details
      </button>

      {showDetails && <p>{data.body}</p>}
    </div>
  );
}

export default Item;