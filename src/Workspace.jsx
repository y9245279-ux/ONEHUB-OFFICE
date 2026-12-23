
import {
  ArrowLeft,
  Save,
  Download,
  Share2,
  Settings,
  Search,
  Plus,
  FileText,
  Table2,
  Presentation,
  File,
  Bold,
  Italic,
  Underline,
  AlignLeft,
  List,
  Undo2,
  Redo2
} from "lucide-react";

function Workspace({ docType, docName, onBack }) {
  const icons = {
    Word: FileText,
    Excel: Table2,
    PowerPoint: Presentation,
    PDF: File
  };

  const DocumentIcon = icons[docType] || FileText;

  const colors = {
    Word: "#3988ff",
    Excel: "#20b875",
    PowerPoint: "#ff914d",
    PDF: "#ff5c65"
  };

  const color = colors[docType] || "#8b7cff";

  return (
    <div style={styles.page}>
      <header style={styles.topbar}>
        <div style={styles.brand}>
          <button onClick={onBack} style={styles.backButton}>
            <ArrowLeft size={20} />
          </button>

          <div style={{ ...styles.logo, background: color }}>
            <DocumentIcon size={21} />
          </div>

          <div>
            <h2 style={styles.title}>ONEHUB OFFICE</h2>
            <p style={styles.subtitle}>{docType} Workspace</p>
          </div>
        </div>

        <div style={styles.actions}>
          <span style={styles.saved}>Local workspace</span>
          <button style={styles.actionButton}>
            <Save size={17} /> Save
          </button>
          <button style={styles.actionButton}>
            <Share2 size={17} /> Share
          </button>
          <button style={styles.iconButton}>
            <Settings size={19} />
          </button>
        </div>
      </header>

      <main style={styles.main}>
        <div style={styles.documentHeader}>
          <div>
            <p style={styles.label}>{docType.toUpperCase()} DOCUMENT</p>
            <h1 style={styles.documentTitle}>{docName}</h1>
            <p style={styles.description}>
              Your document workspace is ready.
            </p>
          </div>

          <button style={styles.downloadButton}>
            <Download size={17} /> Export
          </button>
        </div>

        <section style={styles.editor}>
          <div style={styles.toolbar}>
            <button style={styles.toolButton}><Undo2 size={17} /></button>
            <button style={styles.toolButton}><Redo2 size={17} /></button>
            <span style={styles.separator}></span>
            <button style={styles.toolButton}><Bold size={17} /></button>
            <button style={styles.toolButton}><Italic size={17} /></button>
            <button style={styles.toolButton}><Underline size={17} /></button>
            <span style={styles.separator}></span>
            <button style={styles.toolButton}><AlignLeft size={17} /></button>
            <button style={styles.toolButton}><List size={17} /></button>
            <button style={styles.toolButton}><Plus size={17} /></button>
          </div>

          <div style={styles.canvas}>
            <div style={styles.paper}>
              <h2 style={{ color: color, marginTop: 0 }}>
                {docName}
              </h2>

              <p style={styles.placeholder}>
                Your {docType} editing area will be added in the next steps.
              </p>
            </div>
          </div>
        </section>

        <p style={styles.footer}>
          ONEHUB OFFICE · {docType} Workspace
        </p>
      </main>
    </div>
  );
}

const styles = {
  page: {
    minHeight: "100vh",
    background: "#080d18",
    color: "#f1f5ff",
    fontFamily: "Inter, Arial, sans-serif"
  },
  topbar: {
    minHeight: "76px",
    padding: "12px 4%",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    gap: "16px",
    flexWrap: "wrap",
    borderBottom: "1px solid #202a3d",
    background: "#101827"
  },
  brand: {
    display: "flex",
    alignItems: "center",
    gap: "12px"
  },
  backButton: {
    background: "#202b40",
    color: "white",
    border: "none",
    borderRadius: "10px",
    padding: "10px",
    cursor: "pointer"
  },
  logo: {
    width: "40px",
    height: "40px",
    borderRadius: "11px",
    display: "grid",
    placeItems: "center",
    color: "white"
  },
  title: {
    fontSize: "15px",
    margin: 0,
    letterSpacing: "1px"
  },
  subtitle: {
    fontSize: "12px",
    color: "#94a3b8",
    margin: "4px 0 0"
  },
  actions: {
    display: "flex",
    alignItems: "center",
    gap: "10px",
    flexWrap: "wrap"
  },
  saved: {
    color: "#35d69a",
    fontSize: "12px",
    marginRight: "8px"
  },
  actionButton: {
    display: "flex",
    alignItems: "center",
    gap: "7px",
    background: "#202b40",
    color: "white",
    border: "1px solid #344158",
    borderRadius: "9px",
    padding: "10px 13px",
    cursor: "pointer"
  },
  iconButton: {
    background: "transparent",
    color: "white",
    border: "none",
    padding: "10px",
    cursor: "pointer"
  },
  main: {
    maxWidth: "1200px",
    margin: "auto",
    padding: "35px 4%"
  },
  documentHeader: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    gap: "15px",
    flexWrap: "wrap",
    marginBottom: "25px"
  },
  label: {
    color: "#8998b2",
    fontSize: "11px",
    letterSpacing: "2px"
  },
  documentTitle: {
    fontSize: "28px",
    margin: "8px 0"
  },
  description: {
    color: "#94a3b8",
    fontSize: "13px"
  },
  downloadButton: {
    display: "flex",
    alignItems: "center",
    gap: "8px",
    background: "#635bdb",
    color: "white",
    border: "none",
    borderRadius: "9px",
    padding: "11px 16px",
    cursor: "pointer"
  },
  editor: {
    border: "1px solid #29364d",
    borderRadius: "14px",
    overflow: "hidden",
    background: "#111c2e"
  },
  toolbar: {
    display: "flex",
    alignItems: "center",
    gap: "8px",
    padding: "12px",
    borderBottom: "1px solid #29364d",
    flexWrap: "wrap"
  },
  toolButton: {
    display: "grid",
    placeItems: "center",
    background: "#202c41",
    color: "#dce6f7",
    border: "none",
    borderRadius: "7px",
    width: "34px",
    height: "34px",
    cursor: "pointer"
  },
  separator: {
    width: "1px",
    height: "23px",
    background: "#3a4860",
    margin: "0 5px"
  },
  canvas: {
    minHeight: "480px",
    padding: "35px",
    display: "flex",
    justifyContent: "center",
    background: "#182438"
  },
  paper: {
    background: "#ffffff",
    color: "#172033",
    width: "100%",
    maxWidth: "750px",
    minHeight: "390px",
    padding: "55px",
    borderRadius: "4px",
    boxShadow: "0 10px 35px #0005"
  },
  placeholder: {
    color: "#64748b",
    fontSize: "14px",
    marginTop: "25px"
  },
  footer: {
    textAlign: "center",
    color: "#64748b",
    fontSize: "11px",
    marginTop: "25px"
  }
};

export default Workspace;
