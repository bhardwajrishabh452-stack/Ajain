import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import Editor from "../components/Editor";
function Dashboard() {
  return (
    <div className="dashboard">
  <Navbar />

  <div className="main-layout">

    <Sidebar />

    <div className="editor-section">

      <div className="document-header">
        <input
          placeholder="Untitled Document"
          className="document-title"
        />

        <button>Save</button>
      </div>

      <Editor />

    </div>

  </div>
</div>
  );
}

export default Dashboard;