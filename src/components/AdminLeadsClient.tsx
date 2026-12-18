"use client";

import React, { useCallback, useEffect, useState } from "react";
import { AdminShell } from "./AdminShell";

interface LeadRow {
  _id: string;
  fname?: string;
  lname?: string;
  email?: string;
  phone?: string;
  formtype?: string;
  message?: string;
  utm_source?: string;
  utm_medium?: string;
  utm_campaign?: string;
  utm_content?: string;
  utm_term?: string;
  utm_isource?: string;
  utm_imedium?: string;
  utm_icampaign?: string;
  utm_icontent?: string;
  utm_iterm?: string;
  utm_initial_referrer?: string;
  utm_last_referrer?: string;
  utm_landing_page?: string;
  utm_visits?: string;
  browser_name?: string;
  browser_version?: string;
  browser_platform?: string;
  ip_address?: string;
  created_at?: string;
}

const COLUMNS: { key: keyof LeadRow; label: string }[] = [
  { key: "_id", label: "ID" },
  { key: "fname", label: "First Name" },
  { key: "lname", label: "Last Name" },
  { key: "email", label: "Email" },
  { key: "phone", label: "Phone" },
  { key: "formtype", label: "Form Type" },
  { key: "message", label: "Message" },
  { key: "utm_source", label: "UTM Source" },
  { key: "utm_medium", label: "UTM Medium" },
  { key: "utm_campaign", label: "UTM Campaign" },
  { key: "utm_content", label: "UTM Content" },
  { key: "utm_term", label: "UTM Term" },
  { key: "utm_isource", label: "UTM Isource" },
  { key: "utm_imedium", label: "UTM Imedium" },
  { key: "utm_icampaign", label: "UTM Icampaign" },
  { key: "utm_icontent", label: "UTM Icontent" },
  { key: "utm_iterm", label: "UTM Iterm" },
  { key: "utm_initial_referrer", label: "Initial Referrer" },
  { key: "utm_last_referrer", label: "Last Referrer" },
  { key: "utm_landing_page", label: "Landing Page" },
  { key: "utm_visits", label: "Visits" },
  { key: "browser_name", label: "Browser Name" },
  { key: "browser_version", label: "Browser Version" },
  { key: "browser_platform", label: "Browser Platform" },
  { key: "ip_address", label: "IP Address" },
  { key: "created_at", label: "Created At" },
];

const PAGE_SIZE = 15;
const SEARCH_DEBOUNCE_MS = 400;

function getPageNumbers(current: number, total: number): (number | "...")[] {
  const pages: (number | "...")[] = [];
  const delta = 1;
  const range: number[] = [];

  for (let i = 1; i <= total; i++) {
    if (
      i === 1 ||
      i === total ||
      (i >= current - delta && i <= current + delta)
    ) {
      range.push(i);
    }
  }

  let prev = 0;
  for (const i of range) {
    if (prev && i - prev > 1) pages.push("...");
    pages.push(i);
    prev = i;
  }
  return pages;
}

export function AdminLeadsClient({
  username,
  userrole,
}: {
  username: string;
  userrole: "admin" | "salesadmin";
}) {
  const [records, setRecords] = useState<LeadRow[]>([]);
  const [searchInput, setSearchInput] = useState("");
  const [activeSearch, setActiveSearch] = useState("");
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [totalRecords, setTotalRecords] = useState(0);
  const [loading, setLoading] = useState(true);

  const loadLeads = useCallback(async (q: string, p: number) => {
    setLoading(true);
    try {
      const params = new URLSearchParams({
        search: q,
        page: String(p),
        limit: String(PAGE_SIZE),
      });
      const res = await fetch(`/api/admin/leads?${params.toString()}`);
      const data = await res.json();
      setRecords(data.records || []);
      setTotalPages(data.totalPages || 1);
      setTotalRecords(data.totalRecords || 0);
      setPage(data.page || 1);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadLeads(activeSearch, page);
  }, [activeSearch, page, loadLeads]);

  // Live search: debounce typing so it searches automatically without a
  // Search button, instead of firing an API call on every keystroke.
  useEffect(() => {
    const handle = setTimeout(() => {
      setPage(1);
      setActiveSearch(searchInput);
    }, SEARCH_DEBOUNCE_MS);
    return () => clearTimeout(handle);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchInput]);

  const handleClear = () => {
    setSearchInput("");
    setActiveSearch("");
    setPage(1);
  };

  return (
    <AdminShell page="admin-leads" username={username} userrole={userrole}>
      <section id="content">
        <div className="content-wrap">
          <div id="data" className="clearfix">
            <div className="leads-toolbar card">
              <div className="leads-toolbar-left">
                <h1 className="title mb-0">Leads</h1>
                <span className="leads-count-pill">{totalRecords} Total</span>
              </div>

              <div className="leads-toolbar-right">
                <div className="leads-search-form">
                  <div className="leads-search-input-wrap">
                    <i className="fas fa-search leads-search-icon"></i>
                    <input
                      type="text"
                      name="search"
                      className="form-control leads-search-input"
                      placeholder="Search name, email, phone, UTM..."
                      value={searchInput}
                      onChange={(e) => setSearchInput(e.target.value)}
                    />
                    {searchInput ? (
                      <button
                        type="button"
                        onClick={handleClear}
                        className="leads-search-clear"
                        aria-label="Clear search"
                      >
                        <i className="fas fa-times"></i>
                      </button>
                    ) : null}
                  </div>
                </div>

                <a
                  href="/api/admin/leads/export"
                  className="btn leads-export-btn"
                >
                  <i className="fas fa-download"></i>
                  <span>Export CSV</span>
                </a>
              </div>
            </div>

            <div className="leads-table-card">
              <div className="leads-table-scroll">
                <table
                  className="table table-hover leads-table"
                  id="table-leads"
                >
                  <thead>
                    <tr>
                      {COLUMNS.map((col) => (
                        <th key={col.key}>{col.label}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {loading ? (
                      <tr>
                        <td colSpan={COLUMNS.length} className="leads-empty-cell">
                          <i className="fas fa-spinner fa-spin mr-2"></i>
                          Loading leads...
                        </td>
                      </tr>
                    ) : records.length === 0 ? (
                      <tr>
                        <td colSpan={COLUMNS.length} className="leads-empty-cell">
                          No leads found
                        </td>
                      </tr>
                    ) : (
                      records.map((row, rowIndex) => (
                        <tr key={row._id}>
                          {COLUMNS.map((col) => {
                            if (col.key === "_id") {
                              return (
                                <td key={col.key}>
                                  <span className="leads-id-badge">
                                    {(page - 1) * PAGE_SIZE + rowIndex + 1}
                                  </span>
                                </td>
                              );
                            }
                            if (col.key === "formtype") {
                              const val = String(row.formtype || "enquire");
                              return (
                                <td key={col.key}>
                                  <span className="leads-type-pill">{val}</span>
                                </td>
                              );
                            }
                            if (col.key === "email" && row.email) {
                              return (
                                <td key={col.key}>
                                  <a
                                    href={`mailto:${row.email}`}
                                    className="leads-contact-link"
                                  >
                                    <i className="fas fa-envelope leads-contact-icon"></i>
                                    <span>{row.email}</span>
                                  </a>
                                </td>
                              );
                            }
                            if (col.key === "phone" && row.phone) {
                              return (
                                <td key={col.key}>
                                  <a
                                    href={`tel:${row.phone}`}
                                    className="leads-contact-link"
                                  >
                                    <i className="fas fa-phone leads-contact-icon"></i>
                                    <span>{row.phone}</span>
                                  </a>
                                </td>
                              );
                            }
                            const raw = row[col.key];
                            const display =
                              col.key === "created_at" && raw
                                ? new Date(raw).toLocaleString()
                                : String(raw ?? "").trim();
                            return (
                              <td key={col.key}>
                                {display ? (
                                  display
                                ) : (
                                  <span className="leads-muted-dash">—</span>
                                )}
                              </td>
                            );
                          })}
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>

              {totalRecords > 0 ? (
                <div className="leads-pagination-bar">
                  <div className="leads-pagination-info">
                    Showing {(page - 1) * PAGE_SIZE + 1} to{" "}
                    {Math.min(page * PAGE_SIZE, totalRecords)} of{" "}
                    {totalRecords} Entries
                  </div>

                  {totalPages > 1 ? (
                    <div className="leads-pagination-pages">
                      <button
                        type="button"
                        className="leads-page-btn"
                        disabled={page <= 1}
                        onClick={() => setPage(1)}
                        aria-label="First page"
                      >
                        <i className="fas fa-angle-double-left"></i>
                      </button>
                      <button
                        type="button"
                        className="leads-page-btn"
                        disabled={page <= 1}
                        onClick={() => setPage((p) => Math.max(1, p - 1))}
                        aria-label="Previous page"
                      >
                        <i className="fas fa-angle-left"></i>
                      </button>

                      {getPageNumbers(page, totalPages).map((p, idx) =>
                        p === "..." ? (
                          <span
                            key={`ellipsis-${idx}`}
                            className="leads-page-ellipsis"
                          >
                            …
                          </span>
                        ) : (
                          <button
                            type="button"
                            key={p}
                            className={`leads-page-btn ${
                              p === page ? "is-active" : ""
                            }`}
                            onClick={() => setPage(p)}
                          >
                            {p}
                          </button>
                        )
                      )}

                      <button
                        type="button"
                        className="leads-page-btn"
                        disabled={page >= totalPages}
                        onClick={() =>
                          setPage((p) => Math.min(totalPages, p + 1))
                        }
                        aria-label="Next page"
                      >
                        <i className="fas fa-angle-right"></i>
                      </button>
                      <button
                        type="button"
                        className="leads-page-btn"
                        disabled={page >= totalPages}
                        onClick={() => setPage(totalPages)}
                        aria-label="Last page"
                      >
                        <i className="fas fa-angle-double-right"></i>
                      </button>
                    </div>
                  ) : null}
                </div>
              ) : null}
            </div>
          </div>
        </div>
      </section>
    </AdminShell>
  );
}

