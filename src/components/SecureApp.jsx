import { useState } from "react"
import DOMPurify from "dompurify"

export default function SecureApp() {
  const [input, setInput] = useState("")
  const [comments, setComments] = useState([])

  const handleSubmit = () => {
    if (input.trim()) {
      const sanitized = DOMPurify.sanitize(input)
      setComments([...comments, { text: sanitized, raw: input, time: new Date().toLocaleTimeString() }])
      setInput("")
    }
  }

  return (
    <div>
      <div style={{ background: "#091a10", border: "1px solid #1a4a2a", borderRadius: "6px", padding: "1rem 1.25rem", marginBottom: "1.5rem" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "6px" }}>
          <div style={{ width: "8px", height: "8px", borderRadius: "50%", background: "#4ade80" }}></div>
          <span style={{ fontSize: "11px", color: "#4ade80", letterSpacing: "0.1em", textTransform: "uppercase", fontWeight: "700" }}>Secure</span>
        </div>
        <p style={{ margin: 0, color: "#888", fontSize: "0.82rem", lineHeight: "1.6" }}>
          Input is passed through <code style={{ color: "#4ade80", background: "#0d1f14", padding: "1px 5px", borderRadius: "3px" }}>DOMPurify.sanitize()</code> before rendering. Malicious attributes and scripts are stripped.
        </p>
      </div>

      <div style={{ background: "#111", border: "1px solid #1e1e1e", borderRadius: "6px", padding: "1rem", marginBottom: "1.5rem", fontSize: "0.8rem" }}>
        <div style={{ color: "#555", marginBottom: "6px", fontSize: "11px", textTransform: "uppercase", letterSpacing: "0.08em" }}>Same payload — neutralized</div>
        <code style={{ color: "#4ade80", wordBreak: "break-all" }}>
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
            background: "#1a6b3c",
            color: "#4ade80",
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
            <div key={i} style={{ padding: "0.75rem 1rem", background: "#111", border: "1px solid #1a3a22", borderRadius: "5px", marginBottom: "0.5rem" }}>
              <div style={{ fontSize: "10px", color: "#444", marginBottom: "4px" }}>anonymous · {c.time}</div>
              <div dangerouslySetInnerHTML={{ __html: c.text }} />
              {c.raw !== c.text && (
                <div style={{ marginTop: "8px", padding: "6px 8px", background: "#0d1f14", borderRadius: "4px", fontSize: "11px", color: "#4ade80" }}>
                  ✓ Payload sanitized — {c.raw.length - c.text.length} characters removed
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  )
}