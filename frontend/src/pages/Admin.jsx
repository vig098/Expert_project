import React from "react";
import { experts, knowledge } from "../data/seed";

export default function Admin() {
  return (
    <div>
      <h2>Admin Command Centre (Demo)</h2>
      <div className="grid">
        <div className="panel">
          <h3>Metrics</h3>
          <p>Total experts: {experts.length}</p>
          <p>Knowledge items: {knowledge.length}</p>
          <p>Branches: 3 (seeded)</p>
        </div>
        <div className="panel">
          <h3>Pending Moderation</h3>
          <ul>
            <li>
              New playbook submission by <strong>Rohit Mehra</strong>
            </li>
            <li>
              Video upload by <strong>Neha Patel</strong>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}
