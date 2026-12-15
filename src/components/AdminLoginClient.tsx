"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { AdminShell } from "./AdminShell";

export function AdminLoginClient() {
  const router = useRouter();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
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
        body: JSON.stringify({ username, password }),
      });
      const data = await res.json();
      if (!res.ok || !data.success) {
        setError(data.error || "Please try again.");
        setLoading(false);
        return;
      }
      router.push("/admin/dashboard");
      router.refresh();
    } catch {
      setError("Login failed. Please try again.");
      setLoading(false);
    }
  };

  return (
    <AdminShell page="adminlogin">
      <section id="content">
        <div className="content-wrap">
          <div className="container clearfix">
            <div className="section-login col-middle">
              <div className="col-middle-inner">
                <div className="login-detail card">
                  <div className="login-title login-title-bg">
                    <div className="login-title-overlay"></div>
                    <div className="login-title-inner-bg"></div>
                    <h1>Admin Login</h1>
                  </div>
                  <div className="login-form clearfix">
                    <form
                      className="nomargin clearfix"
                      id="login-form"
                      onSubmit={handleSubmit}
                    >
                      <div className="register-wrap">
                        {error ? (
                          <h5 className="message-fail">{error}</h5>
                        ) : null}
                        <div className="row clearfix">
                          <div className="col-sm-12 col-form">
                            <div className="form-group theme-input required">
                              <label
                                htmlFor="login-form-username"
                                className="capitalize t600"
                              >
                                Username*
                              </label>
                              <input
                                type="text"
                                id="login-form-username"
                                name="login-form-username"
                                value={username}
                                onChange={(e) => setUsername(e.target.value)}
                                className="sm-form-control"
                                required
                              />
                            </div>
                          </div>
                          <div className="col-sm-12 col-form">
                            <div className="form-group theme-input required">
                              <label
                                htmlFor="login-form-password"
                                className="capitalize t600"
                              >
                                Password*
                              </label>
                              <input
                                className="sm-form-control"
                                type="password"
                                id="login-form-password"
                                name="login-form-password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                required
                              />
                            </div>
                          </div>
                          <div className="col-sm-12">
                            <div className="btn-wrap text-center">
                              <button
                                type="submit"
                                className="btn"
                                disabled={loading}
                                id="login-form-submit"
                              >
                                {loading ? "Logging in..." : "Login"}
                              </button>
                            </div>
                          </div>
                        </div>
                      </div>
                    </form>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </AdminShell>
  );
}

