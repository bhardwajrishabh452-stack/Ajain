function Sidebar() {
  return (
    <div className="sidebar">
      <button className="new-doc-btn">
        + New Document
      </button>

      <ul>
        <li>Project Notes</li>
        <li>Meeting Notes</li>
        <li>Resume Draft</li>
      </ul>
    </div>
  );
}

export default Sidebar;