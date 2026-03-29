import { useState } from "react"
import VulnerableApp from "./components/VulnerableApp"
import SecureApp from "./components/SecureApp"

export default function App() {
  const [mode, setMode] = useState("vulnerable")

  return (
    <div style={{
      minHeight: "100vh",
      background: "#0a0a0a",
      color: "#e0e0e0",
      fontFamily: "'Courier New', Courier, monospace",
      padding: "2rem"
    }}>
      <div style={{ maxWidth: "760px", margin: "0 auto" }}>

        <div style={{ borderBottom: "1px solid #222", paddingBottom: "1.5rem", marginBottom: "2rem" }}>
          <div style={{ fontSize: "11px", color: "#555", letterSpacing: "0.15em", textTransform: "uppercase", marginBottom: "0.5rem" }}>
            Security Research Tool
          </div>
          <h1 style={{ fontSize: "1.8rem", fontWeight: "700", margin: "0 0 0.4rem", color: "#fff", letterSpacing: "-0.02em" }}>
            XSS Vulnerability Demo
          </h1>
          <p style={{ margin: 0, color: "#666", fontSize: "0.85rem" }}>
            OWASP Top 10 · A03:2021 Injection · Cross-Site Scripting
          </p>
        </div>

        <div style={{ display: "flex", gap: "0", marginBottom: "2.5rem", border: "1px solid #222", borderRadius: "6px", overflow: "hidden", width: "fit-content" }}>
          <button
            onClick={() => setMode("vulnerable")}
            style={{
              padding: "0.6rem 1.4rem",
              background: mode === "vulnerable" ? "#c0392b" : "transparent",
              color: mode === "vulnerable" ? "#fff" : "#555",
              border: "none",
              borderRight: "1px solid #222",
              cursor: "pointer",
              fontSize: "0.8rem",
              letterSpacing: "0.08em",
              textTransform: "uppercase",
              transition: "all 0.15s"
            }}
          >
            ⚠ Vulnerable
          </button>
          <button
            onClick={() => setMode("secure")}
            style={{
              padding: "0.6rem 1.4rem",
              background: mode === "secure" ? "#1a6b3c" : "transparent",
              color: mode === "secure" ? "#4ade80" : "#555",
              border: "none",
              cursor: "pointer",
              fontSize: "0.8rem",
              letterSpacing: "0.08em",
              textTransform: "uppercase",
              transition: "all 0.15s"
            }}
          >
            ✓ Secure
          </button>
        </div>

        {mode === "vulnerable" ? <VulnerableApp /> : <SecureApp />}

        <div style={{ marginTop: "3rem", paddingTop: "1.5rem", borderTop: "1px solid #1a1a1a", fontSize: "11px", color: "#333", display: "flex", justifyContent: "space-between" }}>
          <span>Built by Sadaf Ahmadli · MSc Cybersecurity, ELTE Budapest</span>
          <span>github.com/Sedefehmdl</span>
        </div>

      </div>
    </div>
  )
}