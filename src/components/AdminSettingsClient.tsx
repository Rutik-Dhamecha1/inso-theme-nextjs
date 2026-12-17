"use client";

import React, { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { AdminShell } from "./AdminShell";
import { AdminToast, ToastState } from "./AdminToast";

interface SettingItem {
  settings_id: number;
  settings_key: string;
  settings_value: string;
  settings_title: string;
  settings_help_text: string;
  settings_group: string;
  settings_required: number;
  settings_input_type: string;
  status: number;
}

type TabKey = "general" | "email" | "site" | "seo-smo";

const TAB_GROUPS: Record<TabKey, string[]> = {
  general: ["Company Settings", "Contact Settings", "Copyright Settings"],
  email: ["Email Settings"],
  site: ["Site Settings"],
  "seo-smo": ["Social Media", "Tracking Settings"],
};

const TRACKING_EXAMPLES: Record<string, { title: string; code: string }> = {
  block_head_all_page: {
    title: "Head All Pages",
    code: `<script async src='https://www.googletagmanager.com/gtag/js?id=G-XXXXXXXXXXX'></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'G-XXXXXXXXXXX');
</script>`,
  },
  block_head_index_page: {
    title: "Head Index Page",
    code: `<script>
  console.log('Index head tracking');
</script>`,
  },
  block_body_start: {
    title: "Body Start",
    code: `<noscript><img height="1" width="1" style="display:none" src="https://www.facebook.com/tr?id=XXXXXXXXXXXXXXXXXXXXXX&ev=PageView&noscript=1"/></noscript>`,
  },
  block_body_end: {
    title: "Body End",
    code: `<noscript><img height="1" width="1" style="display:none" src="https://www.facebook.com/tr?id=XXXXXXXXXXXXXXXXXXXXXX&ev=PageView&noscript=1"/></noscript>`,
  },
  block_conv_head: {
    title: "Conversion Head",
    code: `<script>
  gtag("event", "conversion", {"send_to": "AW-XXXXXXXXXXX/XXXXXXXXXXXXXXXXXXXXXX"});
  fbq("track", "Lead");
</script>`,
  },
  block_conv_body_end: {
    title: "Conversion Body End",
    code: `<noscript><img height="1" width="1" style="display:none" src="https://ade.clmbtech.com/cde/eventTracking.htm?pixelId=XXXXXXXXXXX&_w=1"/></noscript>`,
  },
};

export function AdminSettingsClient({
  username,
  userrole,
}: {
  username: string;
  userrole: "admin" | "salesadmin";
}) {
  const [settings, setSettings] = useState<SettingItem[]>([]);
  const [values, setValues] = useState<Record<string, string>>({});
  const [activeTab, setActiveTab] = useState<TabKey>("general");
  const [saving, setSaving] = useState(false);
  const [toast, setToast] = useState<ToastState | null>(null);
  const [exampleKey, setExampleKey] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setExampleKey(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  useEffect(() => {
    fetch("/api/admin/settings")
      .then((r) => r.json())
      .then((d) => {
        const list: SettingItem[] = d.settings || [];
        setSettings(list);
        const initial: Record<string, string> = {};
        for (const item of list) {
          initial[item.settings_key] = item.settings_value ?? "";
        }
        setValues(initial);
      })
      .catch(console.error);
  }, []);

  const handleSaveTab = async (e: React.FormEvent, tab: TabKey) => {
    e.preventDefault();
    setSaving(true);
    setToast(null);
    const groups = TAB_GROUPS[tab];
    const payload: Record<string, string> = {};
    for (const item of settings) {
      if (groups.includes(item.settings_group)) {
        payload[item.settings_key] = values[item.settings_key] ?? "";
      }
    }

    try {
      const res = await fetch("/api/admin/settings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (data.statusCode === 200) {
        setToast({
          type: "success",
          msg: "Admin data updated successfully.",
        });
      } else {
        setToast({ type: "error", msg: "Can't save data right now." });
      }
    } catch {
      setToast({ type: "error", msg: "Can't save data right now." });
    } finally {
      setSaving(false);
    }
  };

  const renderTabForm = (tab: TabKey) => {
    const groups = TAB_GROUPS[tab];
    const items = settings.filter((s) => groups.includes(s.settings_group));

    // Group by settings_group preserving order
    const grouped: Record<string, SettingItem[]> = {};
    for (const g of groups) {
      grouped[g] = [];
    }
    for (const item of items) {
      if (!grouped[item.settings_group]) grouped[item.settings_group] = [];
      grouped[item.settings_group].push(item);
    }

    return (
      <form className="site-setting row" onSubmit={(e) => handleSaveTab(e, tab)}>
        {Object.entries(grouped).map(([groupName, groupItems]) => {
          if (groupItems.length === 0) return null;
          return (
            <React.Fragment key={groupName}>
              <div className="form-group col-lg-12 col-md-12 col-sm-12 col-xs-12 mt-4">
                <h4>
                  <b>{groupName}</b>
                </h4>
                <hr />
              </div>
              {groupItems.map((item) =>
                item.settings_input_type === "text" ? (
                  <div
                    key={item.settings_key}
                    className="form-group col-lg-4 col-md-4 col-sm-6 col-xs-12"
                  >
                    <label htmlFor={`control-${item.settings_key}`}>
                      {item.settings_title}
                      {item.settings_required ? (
                        <>
                          &nbsp;&nbsp;<span className="text-danger">*</span>
                        </>
                      ) : null}
                    </label>
                    <input
                      type="text"
                      className="form-control"
                      id={`control-${item.settings_key}`}
                      name={item.settings_key}
                      required={Boolean(item.settings_required)}
                      readOnly={item.settings_key === "site"}
                      value={values[item.settings_key] ?? ""}
                      onChange={(e) =>
                        setValues({
                          ...values,
                          [item.settings_key]: e.target.value,
                        })
                      }
                    />
                    <small className="form-text text-muted">
                      {item.settings_help_text}
                    </small>
                  </div>
                ) : (
                  <div
                    key={item.settings_key}
                    className="form-group col-lg-6 col-md-6 col-sm-6 col-xs-12"
                  >
                    <label htmlFor={`control-${item.settings_key}`}>
                      {item.settings_title}
                      {item.settings_required ? (
                        <>
                          &nbsp;&nbsp;<span className="text-danger">*</span>
                        </>
                      ) : null}
                    </label>
                    <textarea
                      className="form-control"
                      id={`control-${item.settings_key}`}
                      name={item.settings_key}
                      required={Boolean(item.settings_required)}
                      rows={10}
                      value={values[item.settings_key] ?? ""}
                      onChange={(e) =>
                        setValues({
                          ...values,
                          [item.settings_key]: e.target.value,
                        })
                      }
                    />
                    {TRACKING_EXAMPLES[item.settings_key] ? (
                      <button
                        type="button"
                        className="btn btn-link p-0 mt-1"
                        onClick={() => setExampleKey(item.settings_key)}
                      >
                        View Example
                      </button>
                    ) : null}
                    <small className="form-text text-muted d-block">
                      {item.settings_help_text}
                    </small>
                  </div>
                )
              )}
            </React.Fragment>
          );
        })}

        <div className="col-lg-12 col-md-12 col-sm-12 col-xs-12">
          <button
            type="submit"
            disabled={saving}
            className="btn btn-primary btn-lg mt-4"
          >
            {saving ? "SUBMITTING..." : "Submit"}
          </button>
        </div>

        {tab === "site" ? (
          <div className="col-lg-12 mt-3">
            <a
              className="text-danger"
              href={`https://developers.google.com/speed/pagespeed/insights/?url=${encodeURIComponent(
                values.url || ""
              )}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              Check Page Speed Now
            </a>
          </div>
        ) : null}

        {tab === "seo-smo" ? (
          <div className="col-lg-12 mt-3">
            <a
              className="text-danger"
              href="https://developers.facebook.com/tools/debug/"
              target="_blank"
              rel="noopener noreferrer"
            >
              Facebook Debugger
            </a>
          </div>
        ) : null}
      </form>
    );
  };

  return (
    <AdminShell page="admin-settings" username={username} userrole={userrole}>
      <section id="content">
        <div className="content-wrap">
          <div className="row clearfix">
            <div className="col-lg-12 col-md-12">
              <h1 className="title text-capitalize">settings</h1>
              <hr />
            </div>

            <div className="col-lg-12 col-md-12 col-sm-12 col-xs-12">
              <ul className="nav nav-pills nav-justified mb-3" role="tablist">
                <li className="nav-item">
                  <button
                    type="button"
                    className={`nav-link w-100 ${
                      activeTab === "general" ? "active" : ""
                    }`}
                    onClick={() => setActiveTab("general")}
                  >
                    General Settings
                  </button>
                </li>
                <li className="nav-item">
                  <button
                    type="button"
                    className={`nav-link w-100 ${
                      activeTab === "email" ? "active" : ""
                    }`}
                    onClick={() => setActiveTab("email")}
                  >
                    Email Settings
                  </button>
                </li>
                <li className="nav-item">
                  <button
                    type="button"
                    className={`nav-link w-100 ${
                      activeTab === "site" ? "active" : ""
                    }`}
                    onClick={() => setActiveTab("site")}
                  >
                    Site Settings
                  </button>
                </li>
                <li className="nav-item">
                  <button
                    type="button"
                    className={`nav-link w-100 ${
                      activeTab === "seo-smo" ? "active" : ""
                    }`}
                    onClick={() => setActiveTab("seo-smo")}
                  >
                    SEO &amp; SMO Settings
                  </button>
                </li>
              </ul>

              <div className="tab-content">{renderTabForm(activeTab)}</div>
            </div>
          </div>
        </div>
      </section>

      {exampleKey &&
      TRACKING_EXAMPLES[exampleKey] &&
      typeof document !== "undefined"
        ? createPortal(
            <div
              className="admin-modal-backdrop"
              role="dialog"
              aria-modal="true"
              onClick={() => setExampleKey(null)}
            >
              <div
                className="admin-modal-dialog"
                onClick={(e) => e.stopPropagation()}
              >
                <div className="modal-content">
                  <div className="modal-header">
                    <h5 className="modal-title">
                      {TRACKING_EXAMPLES[exampleKey].title}
                    </h5>
                    <button
                      type="button"
                      className="modal-close-btn"
                      aria-label="Close modal"
                      onClick={() => setExampleKey(null)}
                    >
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="18"
                        height="18"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <line x1="18" y1="6" x2="6" y2="18" />
                        <line x1="6" y1="6" x2="18" y2="18" />
                      </svg>
                    </button>
                  </div>
                  <div className="modal-body">
                    <textarea
                      className="form-control"
                      readOnly
                      rows={12}
                      value={TRACKING_EXAMPLES[exampleKey].code}
                    />
                  </div>
                  <div className="modal-footer">
                    <button
                      type="button"
                      className="btn btn-secondary"
                      onClick={() => setExampleKey(null)}
                    >
                      Close
                    </button>
                    <button
                      type="button"
                      className="btn btn-primary"
                      onClick={() => {
                        navigator.clipboard.writeText(
                          TRACKING_EXAMPLES[exampleKey].code
                        );
                        setCopied(true);
                        setTimeout(() => setCopied(false), 2000);
                        setToast({
                          type: "success",
                          msg: "Copied example to clipboard",
                        });
                      }}
                    >
                      {copied ? "Copied!" : "Copy to Clipboard"}
                    </button>
                  </div>
                </div>
              </div>
            </div>,
            document.getElementById("admin-root") || document.body
          )
        : null}
      <AdminToast toast={toast} onClose={() => setToast(null)} />
    </AdminShell>
  );
}

