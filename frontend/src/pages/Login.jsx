import React from "react";

export default function Login() {
  return (
    <div>
      <h2>Login (Demo)</h2>
      <p>For the demo, use these seeded credentials:</p>
      <ul>
        <li>
          Employee: <strong>employee@example.com</strong> / password:{" "}
          <em>employee</em>
        </li>
        <li>
          Admin: <strong>admin@example.com</strong> / password: <em>admin</em>
        </li>
      </ul>
      <p>
        This page is a placeholder; authentication integration with PHP backend
        will be added later.
      </p>
    </div>
  );
}
