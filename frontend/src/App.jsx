// import { useState } from "react";
// import axios from "axios";
// import "./App.css";

// export default function App() {
//   const [draft, setDraft] = useState(""); // current input
//   const [tags, setTags] = useState([]); // email chips
//   const [results, setResults] = useState([]); // API results
//   const [busy, setBusy] = useState(false);

//   // add tag (called on Enter or programmatically)
//   const addTag = (raw) => {
//     const v = String(raw).trim();
//     if (!v) return;
//     // allow multiple separators (comma/space/newline) inside raw
//     const parts = v
//       .split(/[\s,;]+/)
//       .map((p) => p.trim())
//       .filter(Boolean);
//     const uniq = [...tags];
//     for (const p of parts) {
//       if (!uniq.includes(p)) uniq.push(p);
//     }
//     setTags(uniq);
//   };

//   // handle Enter key or comma
//   const onKeyDown = (e) => {
//     if (e.key === "Enter") {
//       e.preventDefault();
//       addTag(draft);
//       setDraft("");
//     }
//     // optional: also create tag on comma
//     if (e.key === ",") {
//       e.preventDefault();
//       addTag(draft);
//       setDraft("");
//     }
//   };

//   const removeTag = (value) => {
//     setTags(tags.filter((t) => t !== value));
//   };

//   const clearAll = () => {
//     setTags([]);
//     setResults([]);
//     setDraft("");
//   };

//   // Validate -> call backend
//   const handleValidate = async () => {
//     if (tags.length === 0) return;
//     setBusy(true);
//     try {
//       const res = await axios.post("http://localhost:3000/validate-bulk", {
//         emails: tags,
//       });
//       setResults(res.data.results || []);
//     } catch (err) {
//       console.error("Validation error", err);
//       setResults([]);
//     } finally {
//       setBusy(false);
//     }
//   };

//   const validItems = results.filter((r) => r.valid === true);
//   const invalidItems = results.filter((r) => r.valid === false);

//   return (
//     <div className="page">
//       <header className="hero">
//         <h1 className="hero-title">
//           <span className="accent">Validate Emails</span>
//           <br />
//           Check If They Exist
//         </h1>
//         <p className="hero-sub">
//           Deep email verification — check format, MX records, and mailbox
//           patterns to find which emails are actually in use.
//         </p>
//       </header>

//       {/* INPUT AREA (looks like large textarea but supports tag chips) */}
//       <section className="input-area">
//         <div className="input-meta">
//           <label>Enter Email Addresses</label>
//           <span className="hint">Separate with comma, space, or new line</span>
//         </div>

//         <div className="chip-input">
//           <div className="chips">
//             {tags.map((t, i) => (
//               <div className="chip" key={i}>
//                 <span className="chip-text">{t}</span>
//                 <button
//                   className="chip-x"
//                   onClick={() => removeTag(t)}
//                   aria-label={`Remove ${t}`}
//                 >
//                   ×
//                 </button>
//               </div>
//             ))}

//             <input
//               className="chip-input-field"
//               value={draft}
//               placeholder={
//                 tags.length === 0 ? "john@example.com, jane@company.org..." : ""
//               }
//               onChange={(e) => setDraft(e.target.value)}
//               onKeyDown={onKeyDown}
//               onBlur={() => {
//                 /* optional: create on blur */
//               }}
//             />
//           </div>
//         </div>

//         {tags.length > 0 && (
//           <div className="ready-count">
//             {tags.length} emails ready to validate
//           </div>
//         )}

//         {/* BUTTON ROW */}
//         <div className="button-row">
//           <button
//             className={`verify-btn ${busy ? "disabled" : ""}`}
//             onClick={handleValidate}
//             disabled={busy}
//           >
//             <span className="mail-ico">📩</span>
//             {busy ? "Validating..." : "Verify Emails"}
//           </button>

//           {/* Clear All button appears when there are tags OR results */}
//           {(tags.length > 0 || results.length > 0) && (
//             <button className="clear-btn" onClick={clearAll}>
//               🗑️ Clear All
//             </button>
//           )}
//         </div>
//       </section>

//       {/* RESULTS: hidden until verify is clicked (results length > 0) */}
//       {results.length > 0 && (
//         <section className="results-area">
//           <div className="result-card valid-card">
//             <div className="card-header">
//               <div className="card-title">✔️ Valid Emails</div>
//               <div className="card-count">{validItems.length}</div>
//             </div>

//             <div className="card-body">
//               {validItems.length === 0 ? (
//                 <div className="empty">No valid emails found</div>
//               ) : (
//                 validItems.map((r, idx) => (
//                   <div className="result-line" key={idx}>
//                     {r.email}
//                   </div>
//                 ))
//               )}
//             </div>
//           </div>

//           <div className="result-card invalid-card">
//             <div className="card-header">
//               <div className="card-title">❌ Invalid Emails</div>
//               <div className="card-count">{invalidItems.length}</div>
//             </div>

//             <div className="card-body">
//               {invalidItems.length === 0 ? (
//                 <div className="empty">No invalid emails found</div>
//               ) : (
//                 invalidItems.map((r, idx) => (
//                   <div className="result-line" key={idx}>
//                     {r.email}
//                   </div>
//                 ))
//               )}
//             </div>
//           </div>
//         </section>
//       )}

//       {/* FEATURE CARDS (always visible under results) */}
//       <section className="features">
//         <div className="feature">
//           <div className="icon">🛡️</div>
//           <h4>Deep Verification</h4>
//           <p>
//             Checks format, domain validity, MX records, and mailbox patterns to
//             verify real usage.
//           </p>
//         </div>

//         <div className="feature">
//           <div className="icon">⚡</div>
//           <h4>Pattern Detection</h4>
//           <p>
//             Detects fake patterns, keyboard walks, and suspicious email
//             constructions.
//           </p>
//         </div>

//         <div className="feature">
//           <div className="icon">✉️</div>
//           <h4>Disposable Detection</h4>
//           <p>
//             Identifies temporary and disposable email addresses to protect your
//             lists.
//           </p>
//         </div>
//       </section>

//       <footer className="footer">
//         <img
//           className="footer-logo"
//           src="/ZenThink_Icon.png"
//           alt="Zenthink Logo"
//         />
//         <span className="footer-text">Zenthink Technologies</span>
//       </footer>
//     </div>
//   );
// }


import React, { useState } from "react";
import axios from "axios";
import "./App.css";
const BACKEND_URL = import.meta.env.VITE_BACKEND_URL;

function Navbar() {
  return (
    <nav className="navbar">
      <div className="nav-left">
        <img src="/ZenThink_Icon.png" className="nav-logo" alt="Zenthink" />
        <div className="brand">
        </div>
      </div>

      <div className="nav-right">
        <span className="nav-badge">⚡ Free & Fast</span>
        <span className="nav-badge green">🔒 Privacy First</span>
      </div>
    </nav>
  );
}

export default function App() {
  // tag input
  const [draft, setDraft] = useState("");
  const [tags, setTags] = useState([]);
  // results from API
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);

  // add one or multiple tags from raw input
  const addTagsFrom = (raw) => {
    if (!raw) return;
    const parts = raw
      .split(/[\n,;]+/)
      .map((p) => p.trim())
      .filter(Boolean);
    setTags((prev) => {
      const out = Array.from(new Set([...prev, ...parts]));
      return out;
    });
  };

  // handle Enter or comma
  const onKeyDown = (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      addTagsFrom(draft);
      setDraft("");
    }
    if (e.key === ",") {
      e.preventDefault();
      addTagsFrom(draft);
      setDraft("");
    }
  };

  const removeTag = (tag) => setTags((s) => s.filter((t) => t !== tag));

  const clearAll = () => {
    setTags([]);
    setResults([]);
    setDraft("");
  };

  const handleValidate = async () => {
    if (tags.length === 0) return;
    setLoading(true);
    try {
      const res = await axios.post(`${BACKEND_URL}/validate-bulk`, {
        emails: tags,
      });
      setResults(res.data.results || []);
    } catch (err) {
      console.error("Validation error", err);
      setResults([]);
    } finally {
      setLoading(false);
    }
  };

  const validItems = results.filter((r) => r.valid === true);
  const invalidItems = results.filter((r) => r.valid === false);

  return (
    <div className="page">
      <Navbar />

      <header className="hero">
        <h1 className="hero-title">
          <span className="accent">Validate Emails</span>
          <br />
          Check If They Exist
        </h1>
        <p className="hero-sub">
          Deep email verification — check format, MX records, and mailbox
          patterns to find which emails are actually in use.
        </p>
      </header>

      <main className="container">
        {/* input label */}
        <div className="input-header">
          <label className="label">Enter Email Addresses</label>
          <span className="hint">Separate with comma, space, or new line</span>
        </div>

        {/* chip-like input area (looks like textarea) */}
        <div className="chip-box">
          <div className="chips">
            {tags.map((t, i) => (
              <div className="chip" key={t + i}>
                <span className="chip-text">{t}</span>
                <button
                  className="chip-x"
                  onClick={() => removeTag(t)}
                  aria-label="remove"
                >
                  ×
                </button>
              </div>
            ))}

            <input
              className="chip-input"
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              onKeyDown={onKeyDown}
              placeholder={
                tags.length === 0 ? "john@example.com, jane@company.org..." : ""
              }
            />
          </div>
        </div>

        {/* ready count */}
        {tags.length > 0 && (
          <div className="ready-count">
            {tags.length} emails ready to validate
          </div>
        )}

        {/* action row */}
        <div className="action-row">
          <button
            className={`verify ${loading ? "disabled" : ""}`}
            onClick={handleValidate}
            disabled={loading}
          >
            <span className="mail-icon"></span>
            {loading ? "Validating..." : "Verify Emails"}
          </button>

          {(tags.length > 0 || results.length > 0) && (
            <button className="clear" onClick={clearAll}>
              🗑️ Clear All
            </button>
          )}
        </div>

        {/* results appear only after validation */}
        {results.length > 0 && (
          <section className="results">
            <div className="card valid">
              <div className="card-head">
                <div className="card-title">✔️ Valid Emails</div>
                <div className="pill">{validItems.length}</div>
              </div>
              <div className="card-body">
                {validItems.length === 0 ? (
                  <div className="empty">No valid emails found</div>
                ) : (
                  validItems.map((r, i) => (
                    <div key={i} className="result-line">
                      {r.email}
                    </div>
                  ))
                )}
              </div>
            </div>

            <div className="card invalid">
              <div className="card-head">
                <div className="card-title">❌ Invalid Emails</div>
                <div className="pill">{invalidItems.length}</div>
              </div>
              <div className="card-body">
                {invalidItems.length === 0 ? (
                  <div className="empty">No invalid emails found</div>
                ) : (
                  invalidItems.map((r, i) => (
                    <div key={i} className="result-line">
                      {r.email}
                    </div>
                  ))
                )}
              </div>
            </div>
          </section>
        )}

        {/* feature cards */}
        <section className="features">
          <div className="feature">
            <div className="feature-icon">🛡️</div>
            <h4>Deep Verification</h4>
            <p>
              Checks format, domain validity, MX records, and mailbox patterns
              to verify real usage.
            </p>
          </div>

          <div className="feature">
            <div className="feature-icon">⚡</div>
            <h4>Pattern Detection</h4>
            <p>
              Detects fake patterns, keyboard walks, and suspicious email
              constructions.
            </p>
          </div>

          <div className="feature">
            <div className="feature-icon">✉️</div>
            <h4>Disposable Detection</h4>
            <p>
              Identifies temporary and disposable email addresses to protect
              your lists.
            </p>
          </div>
        </section>
      </main>

      <footer className="footerSmall">
        © Zenthink Technologies · 100% Free · Privacy focused
      </footer>
    </div>
  );
}
