import React from "react";
import { Link } from "react-router-dom";
import { experts, knowledge } from "../data/seed";
import Avatar from "../assets/avatar.svg";

function Feature({ title, desc, icon }) {
  return (
    <div className="card feature">
      <div className="feature-icon">{icon}</div>
      <h4>{title}</h4>
      <p className="muted">{desc}</p>
    </div>
  );
}

export default function Home() {
  const topExperts = experts.slice(0, 3);
  const topKnowledge = knowledge.slice(0, 3);

  return (
    <div>
      <section className="hero card">
        <div>
          <h1>Make expertise discoverable across your organisation</h1>
          <p className="muted">
            Connect people, playbooks and practical experience. Find subject
            matter experts, follow topics and learn from real project outcomes.
          </p>
          <div style={{ marginTop: 16 }}>
            <Link to="/experts" className="cta">
              Find Experts
            </Link>
            <Link
              to="/feed"
              className="cta secondary"
              style={{ marginLeft: 10 }}
            >
              Browse Knowledge
            </Link>
          </div>
        </div>
        <div className="hero-ill">
          <img src={Avatar} alt="illustration" style={{ width: 220 }} />
        </div>
      </section>

      <section style={{ marginTop: 18 }} className="features">
        <Feature
          title="Discover Experts"
          desc="Search by skills, branch and experience to find who knows what."
          icon={<span className="badge">E</span>}
        />
        <Feature
          title="Share Knowledge"
          desc="Publish playbooks, articles and videos with templates for consistent quality."
          icon={<span className="badge">K</span>}
        />
        <Feature
          title="Mentorship & Recognition"
          desc="Match mentors and give contributors visibility and badges."
          icon={<span className="badge">M</span>}
        />
      </section>

      <section style={{ marginTop: 22 }}>
        <h3>Featured experts</h3>
        <div className="cards" style={{ marginTop: 10 }}>
          {topExperts.map((e) => (
            <div key={e.id} className="card">
              <div className="expert-row">
                <div className="avatar">
                  <img
                    src={Avatar}
                    alt="av"
                    style={{ width: "100%", height: "100%" }}
                  />
                </div>
                <div className="expert-meta">
                  <div className="meta-top">
                    <div>
                      <strong>{e.name}</strong>
                      <div className="muted">
                        {e.title} — {e.branch}
                      </div>
                    </div>
                    <div className="badge">Top</div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section style={{ marginTop: 22 }}>
        <h3>Latest knowledge</h3>
        <div className="cards" style={{ marginTop: 10 }}>
          {topKnowledge.map((k) => (
            <div key={k.id} className="card">
              <h4>{k.title}</h4>
              <div className="muted">
                {k.type} — by {k.author}
              </div>
              <p style={{ marginTop: 8 }}>{k.summary}</p>
              <div style={{ marginTop: 8 }}>
                {k.tags.map((t) => (
                  <span key={t} className="skill-pill">
                    {t}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
