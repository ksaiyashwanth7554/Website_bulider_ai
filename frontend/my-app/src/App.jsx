// App.jsx
import { useState } from "react";
import axios from "axios";
import "./App.css";

function App() {
  const [prompt, setPrompt] = useState("");
  const [siteContent, setSiteContent] = useState(null);
  const [rawResponse, setRawResponse] = useState("");
  const [lastError, setLastError] = useState(null);
  const API_URL = "http://localhost:8080/api/openai/generate";

  async function submitbutton() {
    setLastError(null);
    setSiteContent(null);
    setRawResponse("");

    try {
      const response = await axios.post(
        API_URL,
        { message: prompt },           // send JSON object
        { headers: { "Content-Type": "application/json" }, responseType: "text" } // always get text
      );

      console.log("HTTP status:", response.status);
      console.log("Response headers:", response.headers);
      console.log("Raw response (text):", response.data);
      setRawResponse(response.data);

      // Try to parse response into object safely
      const parsed = safeParseResponse(response.data);
      console.log("Parsed response:", parsed);

      // If parsed looks like the expected { files: [...], entry: "index.html" } use it
      if (parsed && parsed.files && Array.isArray(parsed.files)) {
        setSiteContent(parsed);
      } else {
        // Not the expected structure; show raw text and inform user
        setLastError("Backend returned unexpected response shape. See raw response below.");
      }
    } catch (err) {
      console.error("Error calling backend:", err);
      setLastError(err.message || "Unknown error");
      // If axios error with response body:
      if (err.response) {
        setRawResponse(err.response.data);
        console.error("Error response body:", err.response.data);
      }
    }
  }

  // robust parsing helper
  function safeParseResponse(text) {
    if (!text) return null;
    // If server already returned a JS object string like "{"files":[...]}": try parsing
    try {
      const first = text.trim();

      // If already JSON object string
      if ((first.startsWith("{") && first.endsWith("}")) || (first.startsWith("[") && first.endsWith("]"))) {
        return JSON.parse(first);
      }

      // If it's a quoted JSON string (double-encoded), try to unquote then parse
      if ((first.startsWith('"') && first.endsWith('"')) || (first.startsWith("'") && first.endsWith("'"))) {
        // remove surrounding quotes then unescape
        const unquoted = JSON.parse(first); // this will unescape sequences
        try {
          return JSON.parse(unquoted);
        } catch (e) {
          // unquoted was not JSON, return it as string
          return unquoted;
        }
      }

      // Fallback: try JSON.parse and if fails return the text itself
      try {
        return JSON.parse(text);
      } catch (e) {
        return text;
      }
    } catch (e) {
      console.error("safeParseResponse failed:", e);
      return text;
    }
  }

  // Build iframe source from siteContent
  function getIframeSrc() {
    if (!siteContent) return "";
    const entry = siteContent.entry || "index.html";
    const entryFile = siteContent.files.find((f) => f.path === entry) || siteContent.files[0];
    let html = entryFile.content;

    // Inline CSS files into the HTML (simple replacement for local href)
    siteContent.files.forEach((file) => {
      if (file.path.endsWith(".css")) {
        // replace any link tag pointing to the css filename
        const href = file.path.split("/").pop(); // filename
        const linkRegex = new RegExp(`<link[^>]*href=["'].*${escapeRegExp(href)}["'][^>]*>`, "gi");
        html = html.replace(linkRegex, `<style>${file.content}</style>`);
      }
    });

    // Create a blob URL and return it
    const blob = new Blob([html], { type: "text/html" });
    return URL.createObjectURL(blob);
  }

  function escapeRegExp(string) {
    return string.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  }

  return (
    <div style={{ padding: 20 }}>
      <h1>AI Website Builder</h1>

      <textarea
        value={prompt}
        onChange={(e) => setPrompt(e.target.value)}
        placeholder="Enter your website idea..."
        rows="5"
        cols="80"
        style={{ display: "block", marginBottom: 10 }}
      />

      <button onClick={submitbutton}>Generate Website</button>

      {lastError && (
        <div style={{ marginTop: 12, color: "crimson" }}>
          <strong>Error:</strong> {lastError}
        </div>
      )}

      <div style={{ marginTop: 18 }}>
        <h3>Raw backend response (for debugging):</h3>
        <pre style={{ maxHeight: 240, overflow: "auto", background: "#f4f4f4", padding: 10 }}>
          {rawResponse}
        </pre>
      </div>

      {siteContent && (
        <div style={{ marginTop: 18 }}>
          <h2>Preview</h2>
          <iframe
            title="generated-site"
            src={getIframeSrc()}
            style={{ width: "100%", height: "520px", border: "1px solid #ccc" }}
          />
        </div>
      )}
    </div>
  );
}

export default App;
