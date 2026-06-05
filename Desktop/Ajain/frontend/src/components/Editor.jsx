import React, { useState } from "react";

function Editor() {
  const [content, setContent] = useState("");

  return (
    <textarea
      value={content}
      onChange={(e) => setContent(e.target.value)}
      placeholder="Start typing..."
      style={{
        width: "100%",
        height: "500px",
        padding: "15px",
        fontSize: "16px",
        border: "1px solid #ccc",
        borderRadius: "8px",
      }}
    />
  );
}

export default Editor;