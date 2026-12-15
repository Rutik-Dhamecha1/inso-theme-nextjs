"use client";

import React, { useEffect, useState } from "react";
import { AdminShell } from "./AdminShell";

interface CrmConfigState {
  enabled: boolean;
  endpoint_url: string;
  access_token: string;
  access_apikey: string;
  policycode: string;
  project: string;
  lead_source: string;
  lead_secondary_source: string;
  lead_tertiary_source: string;
  raw_config: string;
}

export function AdminCrmClient({
  username,
  userrole,
}: {
  username: string;
  userrole: "admin" | "salesadmin";
}) {
  const [config, setConfig] = useState<CrmConfigState>({
    enabled: true,
    endpoint_url: "",
    access_token: "",
    access_apikey: "",
    policycode: "",
    project: "",
    lead_source: "",
    lead_secondary_source: "",
    lead_tertiary_source: "",
    raw_config: "",
  });
  const [saving, setSaving] = useState(false);
  const [toast, setToast] = useState<{ type: "success" | "error"; msg: string } | null>(null);

  useEffect(() => {
    fetch("/api/admin/crm")
      .then((r) => r.json())
      .then((d) => {
        if (d.config) {
          setConfig({
            enabled: Boolean(d.config.enabled),
            endpoint_url: d.config.endpoint_url || "",
            access_token: d.config.access_token || "",
            access_apikey: d.config.access_apikey || "",
            policycode: d.config.policycode || "",
            project: d.config.project || "",
            lead_source: d.config.lead_source || "",
            lead_secondary_source: d.config.lead_secondary_source || "",
            lead_tertiary_source: d.config.lead_tertiary_source || "",
            raw_config: d.config.raw_config || "",
          });
        }
      })
      .catch(console.error);
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setToast(null);
    try {
      const res = await fetch("/api/admin/crm", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(config),
      });
      const data = await res.json();
      if (!res.ok) {
        setToast({ type: "error", msg: data.error || "Failed to update CRM config" });
      } else {
        if (data.config) {
          setConfig((prev) => ({
            ...prev,
            raw_config: data.config.raw_config || prev.raw_config,
          }));
        }
        setToast({ type: "success", msg: "CRM configuration updated successfully" });
      }
    } catch {
      setToast({ type: "error", msg: "Error saving CRM configuration" });
    } finally {
      setSaving(false);
    }
  };

  return (
    <AdminShell page="admin-crm" username={username} userrole={userrole}>
      <section id="content">
        <div className="content-wrap">
          <div className="row clearfix">
            <div className="col-lg-12 col-md-12">
              <h1 className="title text-capitalize">CRM Integration</h1>
              <hr />
            </div>

            {toast ? (
              <div className="col-lg-12">
                <div
                  className={`alert ${
                    toast.type === "success" ? "alert-success" : "alert-danger"
                  }`}
                >
                  {toast.msg}
                </div>
              </div>
            ) : null}

            <div className="col-lg-12 col-md-12 col-sm-12 col-xs-12">
              <form id="site-setting" className="row" onSubmit={handleSubmit}>
                <div className="form-group col-lg-12 col-md-12 mb-3">
                  <label className="d-flex align-items-center" style={{ gap: "8px" }}>
                    <input
                      type="checkbox"
                      checked={config.enabled}
                      onChange={(e) =>
                        setConfig({ ...config, enabled: e.target.checked })
                      }
                    />
                    <span>Enable CRM API Integration on Lead Submit</span>
                  </label>
                </div>

                <div className="form-group col-lg-6 col-md-6">
                  <label>CRM Endpoint URL</label>
                  <input
                    type="text"
                    className="form-control"
                    value={config.endpoint_url}
                    onChange={(e) =>
                      setConfig({ ...config, endpoint_url: e.target.value })
                    }
                  />
                </div>
                <div className="form-group col-lg-6 col-md-6">
                  <label>Project Name</label>
                  <input
                    type="text"
                    className="form-control"
                    value={config.project}
                    onChange={(e) =>
                      setConfig({ ...config, project: e.target.value })
                    }
                  />
                </div>
                <div className="form-group col-lg-4 col-md-4">
                  <label>Access Token</label>
                  <input
                    type="text"
                    className="form-control"
                    value={config.access_token}
                    onChange={(e) =>
                      setConfig({ ...config, access_token: e.target.value })
                    }
                  />
                </div>
                <div className="form-group col-lg-4 col-md-4">
                  <label>Access API Key</label>
                  <input
                    type="text"
                    className="form-control"
                    value={config.access_apikey}
                    onChange={(e) =>
                      setConfig({ ...config, access_apikey: e.target.value })
                    }
                  />
                </div>
                <div className="form-group col-lg-4 col-md-4">
                  <label>Policy Code</label>
                  <input
                    type="text"
                    className="form-control"
                    value={config.policycode}
                    onChange={(e) =>
                      setConfig({ ...config, policycode: e.target.value })
                    }
                  />
                </div>
                <div className="form-group col-lg-4 col-md-4">
                  <label>Lead Source</label>
                  <input
                    type="text"
                    className="form-control"
                    value={config.lead_source}
                    onChange={(e) =>
                      setConfig({ ...config, lead_source: e.target.value })
                    }
                  />
                </div>
                <div className="form-group col-lg-4 col-md-4">
                  <label>Lead Secondary Source</label>
                  <input
                    type="text"
                    className="form-control"
                    value={config.lead_secondary_source}
                    onChange={(e) =>
                      setConfig({
                        ...config,
                        lead_secondary_source: e.target.value,
                      })
                    }
                  />
                </div>
                <div className="form-group col-lg-4 col-md-4">
                  <label>Lead Tertiary Source</label>
                  <input
                    type="text"
                    className="form-control"
                    value={config.lead_tertiary_source}
                    onChange={(e) =>
                      setConfig({
                        ...config,
                        lead_tertiary_source: e.target.value,
                      })
                    }
                  />
                </div>

                <div className="form-group col-lg-12 col-md-12 col-sm-12 col-xs-12">
                  <label htmlFor="control-crm-content">
                    CRM Integration Content (JSON Config)
                  </label>
                  <textarea
                    className="form-control"
                    id="control-crm-content"
                    rows={16}
                    value={config.raw_config}
                    onChange={(e) =>
                      setConfig({ ...config, raw_config: e.target.value })
                    }
                  />
                </div>
                <div className="col-lg-12 col-md-12 col-sm-12 col-xs-12">
                  <button
                    type="submit"
                    disabled={saving}
                    className="btn btn-primary btn-lg mt-4"
                  >
                    {saving ? "Saving..." : "Submit"}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </section>
    </AdminShell>
  );
}

