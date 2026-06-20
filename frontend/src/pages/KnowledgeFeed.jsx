import React, { useState } from "react";
import { knowledge } from "../data/seed";

export default function KnowledgeFeed() {
  const [query, setQuery] = useState("");
  const items = knowledge.filter(
    (k) =>
      k.title.toLowerCase().includes(query.toLowerCase()) ||
      k.tags.join(" ").toLowerCase().includes(query.toLowerCase()) ||
      k.author.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div>
      <h2>Knowledge Feed</h2>
      <div className="search">
        <input
          placeholder="Search by title, tag or author"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
      </div>
      <div className="cards">
        {items.map((i) => (
          <div key={i.id} className="card">
            <h3>{i.title}</h3>
            <p>
              <em>{i.type}</em> — by {i.author}
            </p>
            <p>{i.summary}</p>
            <p>Tags: {i.tags.join(", ")}</p>
            <div className="card-actions">
              <button>Open</button>
              <button>Save</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
