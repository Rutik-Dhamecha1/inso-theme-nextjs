"use client";

import React, { useState } from "react";
import Link from "next/link";
import { AdminShell } from "./AdminShell";
import { clientMd5 } from "@/lib/client-hash";

export function AdminLoginClient() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const res = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          username: username.trim(),
          passwordHash: clientMd5(password),
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.success) {
        setError(data.error || "Invalid credentials. Please try again.");
        setLoading(false);
        return;
      }
      window.location.assign("/admin/dashboard");
    } catch {
      setError("Login failed. Please try again.");
      setLoading(false);
    }
  };

  return (
    <AdminShell page="adminlogin">
      <div className="login-split-screen">
        {/* Left Full-Height Architectural Visual Panel */}
        <div className="login-visual-pane">
          <div className="login-visual-frame">
            <div className="login-visual-top">
              <div className="admin-login-logo-box">
                <img src="/images/admin/logo.png" alt="insomniacs Logo" />
              </div>
              <span className="login-live-pill">
                <span className="login-live-dot"></span>
                <span>Microsite OS</span>
              </span>
            </div>

            <div className="login-visual-content">
              <span className="login-eyebrow">Real Estate Control Suite</span>
              <h2 className="login-hero-title">
                Command Your Microsite Experience.
              </h2>
              <p className="login-hero-subtitle">
                Monitor incoming leads, manage responsive banners, and configure
                live tracking &amp; SEO from one unified portal.
              </p>

              <div className="login-feature-pills">
                <div className="login-feature-pill">
                  <i className="fas fa-chart-line"></i>
                  <span>Live Analytics</span>
                </div>
                <div className="login-feature-pill">
                  <i className="fas fa-images"></i>
                  <span>Dynamic Banners</span>
                </div>
                <div className="login-feature-pill">
                  <i className="fas fa-shield-alt"></i>
                  <span>Secure Portal</span>
                </div>
              </div>

              <div className="login-visual-footer">
                <Link href="/" className="login-back-pill">
                  <i className="fas fa-arrow-left"></i>
                  <span>Back to Website</span>
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Right Executive Auth Panel */}
        <div className="login-auth-pane">
          <div className="login-auth-top">
            <span className="login-security-tag">
              <i className="fas fa-lock"></i>
              <span>Secured Admin Access</span>
            </span>
          </div>

          <div className="login-auth-box">
            <div className="login-accent-bar"></div>
            <div className="admin-login-form-head">
              <h1>Welcome Back</h1>
              <p>Sign in with your administrator credentials to continue.</p>
            </div>

            {error ? (
              <div className="admin-login-error" role="alert">
                <i className="fas fa-exclamation-circle"></i>
                <span>{error}</span>
              </div>
            ) : null}

            <form id="login-form" onSubmit={handleSubmit}>
              <div className="admin-login-field">
                <label htmlFor="login-form-username">
                  Username <span className="text-danger">*</span>
                </label>
                <div className="admin-login-input-wrap">
                  <i className="fas fa-user admin-login-input-icon"></i>
                  <input
                    type="text"
                    id="login-form-username"
                    name="login-form-username"
                    className="form-control admin-login-input"
                    placeholder="Enter your username"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    autoComplete="username"
                    required
                  />
                </div>
              </div>

              <div className="admin-login-field">
                <label htmlFor="login-form-password">
                  Password <span className="text-danger">*</span>
                </label>
                <div className="admin-login-input-wrap">
                  <i className="fas fa-key admin-login-input-icon"></i>
                  <input
                    type={showPassword ? "text" : "password"}
                    id="login-form-password"
                    name="login-form-password"
                    className="form-control admin-login-input admin-login-input-pw"
                    placeholder="Enter your password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    autoComplete="current-password"
                    required
                  />
                  <button
                    type="button"
                    className="admin-login-eye-btn"
                    aria-label={showPassword ? "Hide password" : "Show password"}
                    onClick={() => setShowPassword((prev) => !prev)}
                  >
                    <i
                      className={`fas ${
                        showPassword ? "fa-eye-slash" : "fa-eye"
                      }`}
                    ></i>
                  </button>
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                id="login-form-submit"
                className="btn admin-login-submit-btn"
              >
                {loading ? (
                  <>
                    <i className="fas fa-spinner fa-spin"></i>
                    <span>Signing in...</span>
                  </>
                ) : (
                  <>
                    <span>Sign In to Dashboard</span>
                    <i className="fas fa-arrow-right"></i>
                  </>
                )}
              </button>
            </form>
          </div>

          <div className="login-auth-bottom">
            <span>
              &copy; {new Date().getFullYear()} All Rights Reserved by{" "}
              <strong>insomniacs</strong>
            </span>
          </div>
        </div>
      </div>
    </AdminShell>
  );
}
