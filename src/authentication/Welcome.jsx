import React from "react";
import { Link } from "react-router-dom";
import "./Welcome.css";

const Welcome = () => {
  return (
    <section className="welcome-root">
      <div className="welcome-card">
        <div className="welcome-left">
          <h1>Welcome to the User Management Dashboard</h1>
          <p className="welcome-sub">
            Manage users quickly and easily. Please <strong>Login</strong> if you
            already have an account, or <strong>Register</strong> to get started.
          </p>

          <div className="cta-row">
            <Link to="/login" className="btn btn-primary">
              Login
            </Link>
            <Link to="/register" className="btn btn-outline">
              Register
            </Link>
          </div>

          <ul className="welcome-features">
            <li>Create, edit and delete users</li>
            <li>Fast search across users</li>
            <li>Secure access — only after login</li>
          </ul>
        </div>

        <div className="welcome-right">
          <div className="hero">
            <div className="hero-circle" />
            <div className="hero-card">
              <h2>Real-time Dashboard</h2>
              <p>Start by logging in — your workspace will be visible here.</p>
            </div>
          </div>
        </div>
      </div>

      <footer className="welcome-footer">
        <p>Built with care ❤️ — stay focused, keep learning.</p>
      </footer>
    </section>
  );
};

export default Welcome;
