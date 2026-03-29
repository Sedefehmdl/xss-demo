import { useState } from "react"

export default function VulnerableApp() {
  const [input, setInput] = useState("")
  const [comments, setComments] = useState([])

  const handleSubmit = () => {
    if (input.trim()) {
      setComments([...comments, { text: input, time: new Date().toLocaleTimeString() }])
      setInput("")
    }
  }

  return (
    <div>
      <div style={{ background: "#1a0a0a", border: "1px solid #4a1010", borderRadius: "6px", padding: "1rem 1.25rem", marginBottom: "1.5rem" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "6px" }}>
          <div style={{ width: "8px", height: "8px", borderRadius: "50%", background: "#c0392b" }}></div>
          <span style={{ fontSize: "11px", color: "#c0392b", letterSpacing: "0.1em", textTransform: "uppercase", fontWeight: "700" }}>Vulnerable</span>
        </div>
        <p style={{ margin: 0, color: "#888", fontSize: "0.82rem", lineHeight: "1.6" }}>
          Input is passed directly to <code style={{ color: "#e06c75", background: "#1f1f1f", padding: "1px 5px", borderRadius: "3px" }}>dangerouslySetInnerHTML</code> without sanitization. Any injected script will execute.
        </p>
      </div>

      <div style={{ background: "#111", border: "1px solid #1e1e1e", borderRadius: "6px", padding: "1rem", marginBottom: "1.5rem", fontSize: "0.8rem" }}>
        <div style={{ color: "#555", marginBottom: "6px", fontSize: "11px", textTransform: "uppercase", letterSpacing: "0.08em" }}>Attack payload</div>
        <code style={{ color: "#e06c75", wordBreak: "break-all" }}>
          {`<img src=x onerror="alert('XSS attack!')">`}
        </code>
      </div>

      <div style={{ display: "flex", gap: "0.5rem", marginBottom: "1.5rem" }}>
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleSubmit()}
          placeholder="Post a comment..."
          style={{
            flex: 1,
            padding: "0.6rem 0.9rem",
            background: "#111",
            border: "1px solid #2a2a2a",
            borderRadius: "5px",
            color: "#e0e0e0",
            fontFamily: "inherit",
            fontSize: "0.85rem",
            outline: "none"
          }}
        />
        <button
          onClick={handleSubmit}
          style={{
            padding: "0.6rem 1.2rem",
            background: "#c0392b",
            color: "white",
            border: "none",
            borderRadius: "5px",
            cursor: "pointer",
            fontFamily: "inherit",
            fontSize: "0.8rem",
            letterSpacing: "0.05em"
          }}
        >
          POST
        </button>
      </div>

      {comments.length > 0 && (
        <div>
          <div style={{ fontSize: "11px", color: "#444", textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: "0.75rem" }}>
            {comments.length} comment{comments.length > 1 ? "s" : ""}
          </div>
          {comments.map((c, i) => (
            <div key={i} style={{ padding: "0.75rem 1rem", background: "#111", border: "1px solid #1e1e1e", borderRadius: "5px", marginBottom: "0.5rem" }}>
              <div style={{ fontSize: "10px", color: "#444", marginBottom: "4px" }}>anonymous · {c.time}</div>
              <div dangerouslySetInnerHTML={{ __html: c.text }} />
            </div>
          ))}
        </div>
      )}
    </div>
  )
}