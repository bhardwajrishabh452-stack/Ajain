import React from "react";
import "./DocumentList.css";

const DocumentList = () => {
  const docs = ["Doc 1", "Doc 2", "Doc 3"];

  return (
    <div className="doc-list">
      <h3>Your Documents</h3>
      <ul>
        {docs.map((doc, i) => (
          <li key={i}>{doc}</li>
        ))}
      </ul>
    </div>
  );
};

export default DocumentList;