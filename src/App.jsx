
import { useState } from "react";
import "./App.css";

function App() {
  const [files, setFiles] = useState([
    { id: 1, name: "Project Proposal", type: "Word", date: "Today" },
    { id: 2, name: "Budget Report", type: "Excel", date: "Yesterday" },
    { id: 3, name: "Presentation", type: "PowerPoint", date: "Dec 20" },
    { id: 4, name: "Research Paper", type: "PDF", date: "Dec 18" },
  ]);

  const [search, setSearch] = useState("");
  const [activeFilter, setActiveFilter] = useState("All Files");

  // Microsoft Office links
 const officeLinks = {
  Word: "https://word.cloud.microsoft/",
  Excel: "https://excel.cloud.microsoft/",
  PowerPoint: "https://powerpoint.cloud.microsoft/",
  PDF: "https://onedrive.live.com/",
};
  // Open Microsoft Office applications
  const openOffice = (type) => {
    const url = officeLinks[type];

    if (url) {
      window.open(url, "_blank", "noopener,noreferrer");
    } else {
      alert("This application is not connected yet.");
    }
  };

  // Document types
  const documentTypes = [
    { name: "Word", icon: "📝", color: "word" },
    { name: "Excel", icon: "📊", color: "excel" },
    { name: "PowerPoint", icon: "📽️", color: "powerpoint" },
    { name: "PDF", icon: "📕", color: "pdf" },
  ];

  // Upload documents
  const uploadFile = (event) => {
    const selectedFiles = Array.from(event.target.files || []);

    const newFiles = selectedFiles.map((file) => {
      const extension = file.name.split(".").pop().toLowerCase();

      let type = "Other";

      if (["doc", "docx"].includes(extension)) type = "Word";
      if (["xls", "xlsx", "csv"].includes(extension)) type = "Excel";
      if (["ppt", "pptx"].includes(extension)) type = "PowerPoint";
      if (extension === "pdf") type = "PDF";

      return {
        id: Date.now() + Math.random(),
        name: file.name,
        type,
        date: "Just now",
      };
    });

    setFiles((previous) => [...newFiles, ...previous]);

    event.target.value = "";
  };

  // Create a document
  const createDocument = (type) => {
    if (officeLinks[type]) {
      openOffice(type);
    } else {
      alert("PDF creation will be added later.");
    }
  };

  // Search and filter documents
  const filteredFiles = files.filter((file) => {
    const matchesSearch = file.name
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesFilter =
      activeFilter === "All Files" || file.type === activeFilter;

    return matchesSearch && matchesFilter;
  });

  // Get document icon
  const getDocument = (type) =>
    documentTypes.find((document) => document.name === type) ||
    { icon: "📄", color: "other" };

  return (
    <div className="app-container">

      {/* SIDEBAR */}
      <aside className="sidebar">

        <div className="brand">
          <div className="brand-icon">O</div>
          <div>
            <h2>ONEHUB</h2>
            <span>OFFICE SUITE</span>
          </div>
        </div>

        <div className="sidebar-section">
          <p className="section-label">WORKSPACE</p>

          <button
            className={`nav-item ${
              activeFilter === "All Files" ? "active" : ""
            }`}
            onClick={() => setActiveFilter("All Files")}
          >
            <span>▦</span> All Files
          </button>

          {documentTypes.map((document) => (
            <button
              key={document.name}
              className={`nav-item ${
                activeFilter === document.name ? "active" : ""
              }`}
              onClick={() => setActiveFilter(document.name)}
            >
              <span>{document.icon}</span>
              {document.name}
            </button>
          ))}
        </div>

        <div className="sidebar-bottom">

          <div className="storage-card">
            <span>☁️</span>
            <h4>Your Workspace</h4>
            <p>Manage all your documents in one place.</p>
          </div>

          <button className="nav-item settings">
            ⚙️ Settings
          </button>

          <div className="profile">
            <div className="avatar">U</div>
            <div>
              <strong>My Account</strong>
              <span>Personal Workspace</span>
            </div>
          </div>

        </div>
      </aside>

      {/* MAIN CONTENT */}
      <main className="main-content">

        {/* TOPBAR */}
        <header className="topbar">

          <div>
            <span className="breadcrumb">
              Workspace / Documents
            </span>
          </div>

          <div className="top-actions">
            <span className="online-status">
              <span className="status-dot"></span>
              All systems ready
            </span>

            <div className="top-avatar">U</div>
          </div>

        </header>

        {/* WELCOME SECTION */}
        <section className="welcome-section">

          <div>
            <p className="eyebrow">
              YOUR DIGITAL WORKSPACE
            </p>

            <h1>
              Welcome to <span>ONEHUB.</span>
            </h1>

            <p className="subtitle">
              Create, organize and manage all your documents from one place.
            </p>
          </div>

          <label className="upload-button">
            + Upload Document

            <input
              type="file"
              accept=".doc,.docx,.xls,.xlsx,.csv,.ppt,.pptx,.pdf"
              multiple
              onChange={uploadFile}
              hidden
            />
          </label>

        </section>

        {/* STATISTICS */}
        <section className="stats-grid">

          <div className="stat-card">
            <span className="stat-icon">📁</span>
            <p>Total Documents</p>
            <h2>{files.length}</h2>
          </div>

          <div className="stat-card">
            <span className="stat-icon">📝</span>
            <p>Word Documents</p>
            <h2>
              {files.filter((file) => file.type === "Word").length}
            </h2>
          </div>

          <div className="stat-card">
            <span className="stat-icon">📊</span>
            <p>Spreadsheets</p>
            <h2>
              {files.filter((file) => file.type === "Excel").length}
            </h2>
          </div>

          <div className="stat-card">
            <span className="stat-icon">📕</span>
            <p>PDF Documents</p>
            <h2>
              {files.filter((file) => file.type === "PDF").length}
            </h2>
          </div>

        </section>

        {/* CREATE DOCUMENT */}
        <section className="create-section">

          <div className="section-heading">
            <div>
              <h2>Create a document</h2>
              <p>Start working on something new.</p>
            </div>
          </div>

          <div className="document-grid">

            {documentTypes.map((document) => (
              <button
                className="document-card"
                key={document.name}
                onClick={() => createDocument(document.name)}
              >

                <div className={`document-icon ${document.color}`}>
                  {document.icon}
                </div>

                <div>
                  <h3>{document.name}</h3>
                  <p>
                    {document.name === "PDF"
                      ? "Open PDF workspace"
                      : `Create new ${document.name} document`}
                  </p>
                </div>

                <span className="card-arrow">↗</span>

              </button>
            ))}

          </div>
        </section>

        {/* RECENT DOCUMENTS */}
        <section className="files-section">

          <div className="section-heading files-heading">

            <div>
              <h2>Recent Documents</h2>
              <p>Your recently added documents.</p>
            </div>

            <input
              className="search-input"
              type="text"
              placeholder="⌕ Search documents..."
              value={search}
              onChange={(event) => setSearch(event.target.value)}
            />

          </div>

          <div className="file-table">

            <div className="file-row file-header">
              <span>NAME</span>
              <span>TYPE</span>
              <span>MODIFIED</span>
              <span>ACTION</span>
            </div>

            {filteredFiles.map((file) => {
              const document = getDocument(file.type);

              return (
                <div className="file-row" key={file.id}>

                  <div className="file-name">

                    <span className={`small-file-icon ${document.color}`}>
                      {document.icon}
                    </span>

                    <strong>{file.name}</strong>

                  </div>

                  <span className="file-type">
                    {file.type}
                  </span>

                  <span className="file-date">
                    {file.date}
                  </span>

                  <button
                    className="open-button"
                    onClick={() => openOffice(file.type)}
                  >
                    Open ↗
                  </button>

                </div>
              );
            })}

            {filteredFiles.length === 0 && (
              <div className="empty-state">
                No documents found.
              </div>
            )}

          </div>
        </section>

        {/* FOOTER */}
        <footer className="footer">
          <span>© 2026 ONEHUB OFFICE</span>
          <span>One Workspace. Every Document.</span>
        </footer>

      </main>
    </div>
  );
}

export default App;
