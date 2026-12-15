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

      <div id="wrapper" className="clearfix">
        <div
          id="menu-trigger"
          className="menu-trigger insomenu-bars"
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          <span></span>
        </div>
        <nav className="sidebar">
          <img
            className="logo"
            src="/images/admin/logo.png"
            alt="insomniacs Logo"
          />
          {page === "adminlogin" ? (
            <img
              className="inso-logo"
              src="/images/admin/inso-logo-black.svg"
              alt="insomniacs Logo"
            />
          ) : null}
          {username ? (
            <ul className="menu">
              <Link
                href="/admin/dashboard"
                className={page === "admin-dashboard" ? "active" : ""}
              >
                <i className="icon fas fa-chart-line"></i> Dashboard
              </Link>
              <Link
                href="/admin/leads"
                className={`text-capitalize ${
                  page === "admin-leads" ? "active" : ""
                }`}
              >
                <i className="icon fas fa-user-friends"></i> leads
              </Link>
              {userrole === "admin" ? (
                <>
                  <Link
                    href="/admin/crm"
                    className={`text-capitalize ${
                      page === "admin-crm" ? "active" : ""
                    }`}
                  >
                    <i className="icon fas fa-code"></i> CRM Integration
                  </Link>
                  <Link
                    href="/admin/settings"
                    className={`text-capitalize ${
                      page === "admin-settings" ? "active" : ""
                    }`}
                  >
                    <i className="icon fas fa-sliders-h"></i> settings
                  </Link>
                </>
              ) : null}
              <a href="#logout" onClick={handleLogout}>
                <i className="icon fas fa-sign-out-alt"></i> Logout
              </a>
            </ul>
          ) : null}
        </nav>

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

