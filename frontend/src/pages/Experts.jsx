import React from "react";
import { Link } from "react-router-dom";
import { experts } from "../data/seed";
import Avatar from "../assets/avatar.svg";

export default function Experts() {
  return (
    <div>
      <h2>Experts</h2>
      <div className="cards">
        {experts.map((e) => (
          <div key={e.id} className="card">
            <div className="expert-row">
              <div className="avatar">
                <img
                  src={Avatar}
                  alt="avatar"
                  style={{ width: "100%", height: "100%" }}
                />
              </div>
              <div className="expert-meta">
                <div className="meta-top">
                  <div>
                    <h3>{e.name}</h3>
                    <div style={{ color: "#374151" }}>
                      <strong>{e.title}</strong> — {e.branch}
                    </div>
                  </div>
                  <div className="badge">{e.branch}</div>
                </div>
                <p style={{ marginTop: 8 }}>{e.bio}</p>
                <div style={{ marginTop: 10 }}>
                  {e.skills.map((s) => (
                    <span key={s} className="skill-pill">
                      {s}
                    </span>
                  ))}
                </div>
                <div style={{ marginTop: 12 }}>
                  <Link to={`/experts/${e.id}`}>View Profile</Link>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
