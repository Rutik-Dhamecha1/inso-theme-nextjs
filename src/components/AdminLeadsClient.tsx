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

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setPage(1);
    setActiveSearch(searchInput);
  };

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
            <div className="row clearfix">
              <div className="col-lg-6 col-md-6">
                <h1 className="title text-capitalize">
                  leads ({totalRecords})
                </h1>
              </div>
              <div className="col-lg-6 col-md-6 text-right">
                <a
                  href="/api/admin/leads/export"
                  className="btn btn-primary"
                >
                  Export
                </a>
              </div>

              <div className="col-lg-12 col-md-12 mt-3">
                <form onSubmit={handleSearch} className="search-form mb-3">
                  <div className="input-group">
                    <input
                      type="text"
                      name="search"
                      className="form-control"
                      placeholder="Search in all records..."
                      value={searchInput}
                      onChange={(e) => setSearchInput(e.target.value)}
                    />
                    <span className="input-group-btn">
                      <button className="btn btn-primary" type="submit">
                        Search
                      </button>
                      {activeSearch ? (
                        <button
                          type="button"
                          onClick={handleClear}
                          className="btn btn-default ml-2"
                        >
                          Clear
                        </button>
                      ) : null}
                    </span>
                  </div>
                </form>

                <div className="data-table-wrapper">
                  <div className="portlet light bordered">
                    <div
                      className="portlet-body"
                      style={{ overflowX: "auto" }}
                    >
                      <table
                        className="table table-striped table-bordered table-hover"
                        id="table-leads"
                      >
                        <thead>
                          <tr>
                            {COLUMNS.map((col) => (
                              <th key={col.key} className="text-capitalize">
                                {col.label}
                              </th>
                            ))}
                          </tr>
                        </thead>
                        <tbody>
                          {loading ? (
                            <tr>
                              <td
                                colSpan={COLUMNS.length}
                                className="text-center"
                              >
                                Loading leads...
                              </td>
                            </tr>
                          ) : records.length === 0 ? (
                            <tr>
                              <td
                                colSpan={COLUMNS.length}
                                className="text-center"
                              >
                                No records found
                              </td>
                            </tr>
                          ) : (
                            records.map((row) => (
                              <tr key={row._id}>
                                {COLUMNS.map((col) => {
                                  const raw = row[col.key];
                                  const display =
                                    col.key === "created_at" && raw
                                      ? new Date(raw).toLocaleString()
                                      : String(raw ?? "");
                                  return <td key={col.key}>{display}</td>;
                                })}
                              </tr>
                            ))
                          )}
                        </tbody>
                      </table>

                      {totalPages > 1 ? (
                        <div className="pagination-wrapper">
                          <ul className="pagination">
                            <li className={page <= 1 ? "disabled" : ""}>
                              <button
                                type="button"
                                className="btn btn-sm btn-default"
                                disabled={page <= 1}
                                onClick={() => setPage(1)}
                              >
                                &laquo; First
                              </button>
                            </li>
                            <li className={page <= 1 ? "disabled" : ""}>
                              <button
                                type="button"
                                className="btn btn-sm btn-default"
                                disabled={page <= 1}
                                onClick={() => setPage((p) => Math.max(1, p - 1))}
                              >
                                Prev
                              </button>
                            </li>
                            <li className="active">
                              <span className="btn btn-sm btn-primary">
                                Page {page} of {totalPages}
                              </span>
                            </li>
                            <li className={page >= totalPages ? "disabled" : ""}>
                              <button
                                type="button"
                                className="btn btn-sm btn-default"
                                disabled={page >= totalPages}
                                onClick={() =>
                                  setPage((p) => Math.min(totalPages, p + 1))
                                }
                              >
                                Next
                              </button>
                            </li>
                            <li className={page >= totalPages ? "disabled" : ""}>
                              <button
                                type="button"
                                className="btn btn-sm btn-default"
                                disabled={page >= totalPages}
                                onClick={() => setPage(totalPages)}
                              >
                                Last &raquo;
                              </button>
                            </li>
                          </ul>
                        </div>
                      ) : null}
                    </div>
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

