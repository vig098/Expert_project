import React from "react";
import { useParams, Link } from "react-router-dom";
import { experts, knowledge } from "../data/seed";
import Avatar from "../assets/avatar.svg";

export default function ExpertProfile() {
  const { id } = useParams();
  const expert = experts.find((e) => e.id === id);
  if (!expert) return <div>Expert not found</div>;

  const authored = knowledge.filter((k) => k.author === expert.name);

  return (
    <div>
      <div className="card">
        <div className="expert-row">
          <div className="avatar">
            <img
              src={Avatar}
              alt="avatar"
              style={{ width: "100%", height: "100%" }}
            />
          </div>
          <div className="expert-meta">
            <h2 style={{ margin: 0 }}>{expert.name}</h2>
            <div style={{ color: "#374151", marginTop: 6 }}>
              <strong>{expert.title}</strong> — {expert.branch}
            </div>
            <p style={{ marginTop: 12 }}>{expert.bio}</p>
            <div style={{ marginTop: 10 }}>
              {expert.skills.map((s) => (
                <span key={s} className="skill-pill">
                  {s}
                </span>
              ))}
            </div>
            <div style={{ marginTop: 14 }} className="actions">
              <button>Follow</button>
              <button className="secondary">Message</button>
              <button className="secondary">Request Mentorship</button>
            </div>
          </div>
        </div>
      </div>

      <h3 style={{ marginTop: 18 }}>Contributions</h3>
      <ul>
        {authored.map((a) => (
          <li key={a.id}>
            <Link to="/feed">{a.title}</Link> — {a.type}
          </li>
        ))}
      </ul>
    </div>
  );
}
