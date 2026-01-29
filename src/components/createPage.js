import { useState } from "react";

export default function CreatePaste() {
  const [content, setContent] = useState("");
  const [expiresIn, setExpiresIn] = useState("");
  const [maxViews, setMaxViews] = useState("");
  const [url, setUrl] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function submit() {
    if (!content.trim()) {
      setError("Please enter some content");
      return;
    }

    setLoading(true);
    setError("");
    setUrl("");
    
    try {
      // Use the FULL URL (not relative)
      const res = await fetch("http://localhost:5000/paste", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          content: content.trim(),
          expiresIn: expiresIn ? Number(expiresIn) : null,
          maxViews: maxViews ? Number(maxViews) : null
        })
      });

      if (!res.ok) {
        throw new Error(`HTTP error ${res.status}`);
      }

      const data = await res.json();
      
      if (!data.url) {
        throw new Error("No URL returned from server");
      }
      
      setUrl(data.url);
      setContent(""); // Clear form
      
    } catch (err) {
      console.error("Create paste error:", err);
      setError(`
        Failed to create paste: ${err.message}
        
        💡 Make sure:
        1. Backend server is running
        2. Open a terminal and run: cd backend && node index.js
        3. You should see: "Backend running on port 5000"
        4. Test in browser: http://localhost:5000/
      `);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div style={{ padding: 20 }}>
      <h1>Create Paste</h1>
      
      {error && (
        <div style={{ 
          background: '#fff3cd', 
          color: '#856404', 
          padding: 15, 
          borderRadius: 4,
          marginBottom: 15,
          border: '1px solid #ffeaa7'
        }}>
          <strong>⚠️ Connection Error</strong>
          <div style={{ whiteSpace: 'pre-line', marginTop: 5 }}>
            {error}
          </div>
        </div>
      )}

      <textarea
        rows="8"
        style={{ width: "100%" }}
        value={content}
        onChange={(e) => setContent(e.target.value)}
        placeholder="Enter your paste content here..."
      />

      <br /><br />

      <input
        placeholder="Expire in seconds (optional)"
        value={expiresIn}
        onChange={(e) => setExpiresIn(e.target.value)}
        type="number"
      />

      <br /><br />

      <input
        placeholder="Max views (optional)"
        value={maxViews}
        onChange={(e) => setMaxViews(e.target.value)}
        type="number"
      />

      <br /><br />

      <button onClick={submit} disabled={loading} style={{ padding: '10px 20px' }}>
        {loading ? "Creating..." : "Create Paste"}
      </button>

      {url && (
        <div style={{ 
          marginTop: 20, 
          padding: 15, 
          background: '#d4edda', 
          borderRadius: 4,
          border: '1px solid #c3e6cb'
        }}>
          <h3 style={{ color: '#155724', marginTop: 0 }}>✅ Paste Created Successfully!</h3>
          <p>
            <strong>Share this link:</strong><br />
            <a href={url} target="_blank" rel="noopener noreferrer">{url}</a>
          </p>
          <button 
            onClick={() => {
              navigator.clipboard.writeText(url);
              alert("✅ Link copied to clipboard!");
            }}
            style={{ 
              marginTop: 10, 
              padding: '8px 16px',
              background: '#28a745',
              color: 'white',
              border: 'none',
              borderRadius: 4,
              cursor: 'pointer'
            }}
          >
            📋 Copy Link
          </button>
        </div>
      )}
    </div>
  );
}