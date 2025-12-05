import React, { useState, useEffect } from "react";
import "../styles/Resume.css";

export default function ResumePage({ setActivePage }) {
  const [requiredSkills, setRequiredSkills] = useState([
    "React",
    "TypeScript",
    "Node.js",
  ]);
  const [newSkill, setNewSkill] = useState("");

  const [selectedCandidate, setSelectedCandidate] = useState(null);
  const [uploading, setUploading] = useState(false);

  const skillKeywords = [
    "react", "node", "node.js", "javascript", "typescript",
    "html", "css", "mongodb", "express", "redux", "python",
    "aws", "docker", "sql", "java"
  ];

  function extractSkills(text) {
    const lower = text.toLowerCase();
    return skillKeywords.filter((word) => lower.includes(word));
  }

  function extractEmail(text) {
    const match = text.match(/[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/);
    return match ? match[0] : "N/A";
  }

  function extractExperience(text) {
    const match = text.match(/(\d+)\s+years?/i);
    return match ? match[1] + " years" : "Not Found";
  }

  // ⭐ UPDATED — NAME EXTRACTOR WITH FILE NAME FALLBACK
  function extractName(text, fileName) {
    const firstLine = text.split("\n")[0];

    // PDF unreadable → use file name as candidate name
    if (firstLine.startsWith("%PDF")) {
      return fileName
        .replace(/\.[^/.]+$/, "")      // remove extension
        .replace(/[_\-]/g, " ")        // underscores & dashes → spaces
        .replace(/\s+/g, " ")          // collapse spaces
        .replace(/\b\w/g, (c) => c.toUpperCase()); // capitalize words
    }

    return firstLine.length < 40 ? firstLine.trim() : "Unknown";
  }

  // ⭐ NEW — DEGREE DETECTION
  function extractDegree(text) {
    const lower = text.toLowerCase();

    const degreePatterns = [
      /b\.?c\.?a.*?(present|ongoing|current)?/i,
      /bachelor of computer applications.*?(present|ongoing|current)?/i,
      /b\.?sc.*?(it|computer|science).*?(present|ongoing|current)?/i,
      /b\.?tech.*?(present|ongoing|current)?/i,
      /m\.?sc.*?(present|ongoing|current)?/i,
      /m\.?tech.*?(present|ongoing|current)?/i,
      /diploma.*?(present|ongoing|current)?/i
    ];

    for (const pattern of degreePatterns) {
      const match = lower.match(pattern);
      if (match) {
        return match[0]
          .replace(/(\r\n|\n|\r)/gm, " ")
          .replace(/\s+/g, " ")
          .trim();
      }
    }

    return "Not detected";
  }

  // ⭐ UPDATED — MULTIPLE RESUME UPLOAD + NAME FIX
  async function handleResumeUpload(e) {
    const files = Array.from(e.target.files); // <-- multiple files
    if (files.length === 0) return;

    setUploading(true);

    const uploadedCandidates = [];

    for (const file of files) {
      const text = await file.text();

      const detectedSkills = extractSkills(text);
      const detectedEmail = extractEmail(text);
      const detectedExp = extractExperience(text);
      const detectedName = extractName(text, file.name); // ⭐ pass filename
      const detectedDegree = extractDegree(text);

      const required = requiredSkills.map((s) => s.toLowerCase());
      const found = detectedSkills.map((s) => s.toLowerCase());

      const matched = required.filter((s) => found.includes(s));
      const score = Math.round((matched.length / required.length) * 100);

      let strength = "Low";
      if (score >= 70) strength = "Strong";
      else if (score >= 40) strength = "Partial";

      uploadedCandidates.push({
        id: Date.now() + Math.random(),
        fullName: detectedName,
        degree: detectedDegree,
        email: detectedEmail,
        experience: detectedExp,
        skills: detectedSkills,
        score: score,
        strength: strength,
        status: "none",
      });
    }

    // Add ALL uploaded resumes
    setCandidates((prev) => [...prev, ...uploadedCandidates]);

    setUploading(false);
  }

  // 🧠 PERSIST CANDIDATES LOCALLY SO THEY STAY AFTER NAVIGATING
  const [candidates, setCandidates] = useState(() => {
    if (typeof window === "undefined") return [];
    try {
      const saved = localStorage.getItem("resumeCandidates");
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  // Save to localStorage whenever candidates change
  useEffect(() => {
    if (typeof window === "undefined") return;
    try {
      localStorage.setItem("resumeCandidates", JSON.stringify(candidates));
    } catch {
      // ignore storage errors
    }
  }, [candidates]);

  const updateStatus = (id, newStatus) => {
    setCandidates((prev) =>
      prev.map((c) => (c.id === id ? { ...c, status: newStatus } : c))
    );
  };

  const viewCandidate = (c) => {
    setSelectedCandidate(c);
    updateStatus(c.id, "viewed");
  };

  const strong = candidates.filter((c) => c.strength === "Strong");
  const partial = candidates.filter((c) => c.strength === "Partial");
  const low = candidates.filter((c) => c.strength === "Low");

  const CandidateCard = ({ c }) => (
    <div className={`card card-${c.strength.toLowerCase()}`}>
      <div className="card-header">
        <h3>{c.fullName}</h3>
        <span className={`score score-${c.strength.toLowerCase()}`}>
          {c.score}%
        </span>
      </div>

      <p className="exp">{c.experience} experience</p>

      <div className="skills">
        {c.skills.map((s) => (
          <span key={s} className="skill">{s}</span>
        ))}
      </div>

      <div className="buttons">
        <button
          className={`view-btn ${c.status === "viewed" ? "active-view" : ""}`}
          onClick={() => c.status !== "rejected" && viewCandidate(c)}
          disabled={c.status === "rejected"}
        >
          {c.status === "viewed" ? "✔ Viewed" : "👁 View Resume"}
        </button>

        <button
          className={`shortlist-btn ${c.status === "shortlisted" ? "active-shortlist" : ""}`}
          onClick={() => c.status !== "rejected" && updateStatus(c.id, "shortlisted")}
          disabled={c.status === "rejected"}
        >
          {c.status === "shortlisted" ? "⭐ Shortlisted" : "⭐ Shortlist"}
        </button>

        <button
          className={`reject-btn ${c.status === "rejected" ? "active-reject" : ""}`}
          onClick={() => updateStatus(c.id, "rejected")}
        >
          {c.status === "rejected" ? "❌ Rejected" : "❌ Reject"}
        </button>
      </div>
    </div>
  );

  return (
    <div className="resume-page">

      <button className="home-btn" onClick={() => setActivePage("dashboard")}>
        ⬅ Home
      </button>

      <h1>AI Resume Picker</h1>

      <div className="upload-box">
        <h2>Upload Resume for AI Matching</h2>

        <label className="upload-btn">
          📄 Choose Resume
          <input
            type="file"
            accept=".pdf,.txt"
            multiple
            onChange={handleResumeUpload}
          />
        </label>

        {uploading && <p>Processing resume...</p>}
      </div>

      <div className="required-box">
        <p className="label">Required Skills</p>

        <div className="skill-tags">
          {requiredSkills.map((s) => (
            <span key={s} className="tag">
              {s}
              <button onClick={() =>
                setRequiredSkills(requiredSkills.filter((x) => x !== s))
              }>✕</button>
            </span>
          ))}
        </div>

        <div className="add-skill-area">
          <input
            placeholder="Add a skill..."
            value={newSkill}
            onChange={(e) => setNewSkill(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && newSkill.trim() !== "") {
                setRequiredSkills([...requiredSkills, newSkill.trim()]);
                setNewSkill("");
              }
            }}
          />

          <button
            className="add-btn"
            onClick={() => {
              if (!newSkill.trim()) return;
              setRequiredSkills([...requiredSkills, newSkill.trim()]);
              setNewSkill("");
            }}
          >
            Add Skill
          </button>
        </div>
      </div>

      <h2 className="section-title strong">
        ✓ Strong Match <span>{strong.length}</span>
      </h2>
      <div className="grid">{strong.map((c) => <CandidateCard key={c.id} c={c} />)}</div>

      <h2 className="section-title partial">
        ⚠ Partial Match <span>{partial.length}</span>
      </h2>
      <div className="grid">{partial.map((c) => <CandidateCard key={c.id} c={c} />)}</div>

      <h2 className="section-title low">
        ⏺ Low Match <span>{low.length}</span>
      </h2>
      <div className="grid">{low.map((c) => <CandidateCard key={c.id} c={c} />)}</div>

      {selectedCandidate && (
        <div className="modal-overlay" onClick={() => setSelectedCandidate(null)}>
          <div className="modal-box" onClick={(e) => e.stopPropagation()}>
            <h2>{selectedCandidate.fullName}</h2>

            <p><strong>Degree:</strong> {selectedCandidate.degree}</p>
            <p><strong>Email:</strong> {selectedCandidate.email}</p>
            <p><strong>Experience:</strong> {selectedCandidate.experience}</p>

            <strong>Programming Skills:</strong>
            <div className="modal-skill-list">
              {selectedCandidate.skills.map((s) => (
                <span key={s} className="skill">{s}</span>
              ))}
            </div>

            <button className="close-modal" onClick={() => setSelectedCandidate(null)}>
              Close
            </button>
          </div>
        </div>
      )}

    </div>
  );
}
