"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

export function AdminShell({
  page,
  userrole,
  username,
  children,
}: {
  page: string;
  userrole?: "admin" | "salesadmin";
  username?: string;
  children: React.ReactNode;
}) {
  const router = useRouter();
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    document.body.id = page;
    document.body.className = "scrollbar stretched admin admin-detail";
    return () => {
      document.body.id = "";
      document.body.className = "";
    };
  }, [page]);

  useEffect(() => {
    if (menuOpen) {
      document.body.classList.add("insomenu-open");
    } else {
      document.body.classList.remove("insomenu-open");
    }
  }, [menuOpen]);

  const handleLogout = async (e: React.MouseEvent) => {
    e.preventDefault();
    await fetch("/api/admin/logout", { method: "POST" });
    router.push("/admin");
    router.refresh();
  };

  return (
    <>
      <link
        rel="shortcut icon"
        href="/favicon/favicon.ico"
        type="image/x-icon"
      />

      <div id="wrapper" className={`clearfix ${page}`}>
        {page !== "adminlogin" ? (
          <>
            <div
              id="menu-trigger"
              className="menu-trigger insomenu-bars"
              onClick={() => setMenuOpen((prev) => !prev)}
            >
              <span></span>
            </div>
            <nav className="sidebar">
              <div className="sidebar-brand">
                <div className="sidebar-logo-wrap">
                  <img
                    className="logo"
                    src="/images/admin/logo.png"
                    alt="insomniacs Logo"
                  />
                </div>
                {username ? (
                  <div className="sidebar-role-badge">
                    <span className="sidebar-role-dot"></span>
                    <span>
                      {userrole === "admin" ? "Administrator" : "Sales Admin"}
                    </span>
                  </div>
                ) : null}
              </div>
              {username ? (
                <>
                  <div className="sidebar-nav-label">Navigation</div>
                  <ul className="menu">
                    <Link
                      href="/admin/dashboard"
                      className={page === "admin-dashboard" ? "active" : ""}
                    >
                      <i className="icon fas fa-chart-line"></i>
                      <span>Dashboard</span>
                    </Link>
                    <Link
                      href="/admin/leads"
                      className={`text-capitalize ${
                        page === "admin-leads" ? "active" : ""
                      }`}
                    >
                      <i className="icon fas fa-user-friends"></i>
                      <span>Leads</span>
                    </Link>
                    {userrole === "admin" ? (
                      <>
                        <Link
                          href="/admin/banners"
                          className={`text-capitalize ${
                            page === "admin-banners" ? "active" : ""
                          }`}
                        >
                          <i className="icon fas fa-images"></i>
                          <span>Banners</span>
                        </Link>
                        <Link
                          href="/admin/settings"
                          className={`text-capitalize ${
                            page === "admin-settings" ? "active" : ""
                          }`}
                        >
                          <i className="icon fas fa-sliders-h"></i>
                          <span>Settings</span>
                        </Link>
                        <Link
                          href="/admin/sales-admins"
                          className={`text-capitalize ${
                            page === "admin-sales-admins" ? "active" : ""
                          }`}
                        >
                          <i className="icon fas fa-user-shield"></i>
                          <span>Sales Admins</span>
                        </Link>
                      </>
                    ) : null}
                  </ul>
                  <div className="sidebar-footer">
                    <div className="sidebar-user">
                      <div className="sidebar-user-avatar">
                        {username.slice(0, 1).toUpperCase()}
                      </div>
                      <div className="sidebar-user-info">
                        <div className="sidebar-user-name">{username}</div>
                        <div className="sidebar-user-role">{userrole}</div>
                      </div>
                    </div>
                    <a
                      href="#logout"
                      onClick={handleLogout}
                      className="sidebar-logout-btn"
                    >
                      <i className="fas fa-sign-out-alt"></i>
                      <span>Logout</span>
                    </a>
                  </div>
                </>
              ) : null}
            </nav>
          </>
        ) : null}

        <main className="page">
          {children}
          <footer
            className="mt-5 pt-3 pb-3 text-center"
            style={{ fontSize: "13px", color: "#777" }}
          >
            &copy; {new Date().getFullYear()} All Rights Reserved by insomniacs |
            Powered by{" "}
            <a
              href="https://insomniacs.in/?utm_source=admin&utm_medium=footerlink&utm_campaign=poweredby"
              target="_blank"
              rel="noopener noreferrer"
            >
              insomniacs
            </a>
          </footer>
        </main>
      </div>
    </>
  );
}

