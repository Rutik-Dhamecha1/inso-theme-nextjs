"use client";

import React, { useCallback, useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { AdminShell } from "./AdminShell";
import { AdminToast, ToastState } from "./AdminToast";
import { clientMd5 } from "@/lib/client-hash";

interface SalesAdminItem {
  _id: string;
  uid: number;
  username: string;
  userrole: "salesadmin";
  created_at?: string;
}

export function AdminSalesAdminsClient({
  username,
  userrole,
}: {
  username: string;
  userrole: "admin" | "salesadmin";
}) {
  const [salesAdmins, setSalesAdmins] = useState<SalesAdminItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [toast, setToast] = useState<ToastState | null>(null);

  // Add / Edit modal state
  const [formOpen, setFormOpen] = useState(false);
  const [editTarget, setEditTarget] = useState<SalesAdminItem | null>(null);
  const [formUsername, setFormUsername] = useState("");
  const [formPassword, setFormPassword] = useState("");
  const [formConfirmPassword, setFormConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [saving, setSaving] = useState(false);

  // Delete confirmation modal state
  const [deleteTarget, setDeleteTarget] = useState<SalesAdminItem | null>(null);
  const [deleteConfirmText, setDeleteConfirmText] = useState("");
  const [deleting, setDeleting] = useState(false);

  const loadSalesAdmins = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/admin/sales-admins");
      const data = await res.json();
      if (res.ok) {
        setSalesAdmins(data.salesAdmins || []);
      } else {
        setToast({
          type: "error",
          msg: data.error || "Failed to load sales admins.",
        });
      }
    } catch {
      setToast({ type: "error", msg: "Failed to load sales admins." });
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadSalesAdmins();
  }, [loadSalesAdmins]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        if (!saving) setFormOpen(false);
        if (!deleting) setDeleteTarget(null);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [saving, deleting]);

  const openAddModal = () => {
    setEditTarget(null);
    setFormUsername("");
    setFormPassword("");
    setFormConfirmPassword("");
    setShowPassword(false);
    setShowConfirmPassword(false);
    setFormOpen(true);
  };

  const openEditModal = (item: SalesAdminItem) => {
    setEditTarget(item);
    setFormUsername(item.username);
    setFormPassword("");
    setFormConfirmPassword("");
    setShowPassword(false);
    setShowConfirmPassword(false);
    setFormOpen(true);
  };

  const passwordsMismatch =
    (Boolean(formPassword) || Boolean(formConfirmPassword)) &&
    formPassword !== formConfirmPassword;

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (formPassword !== formConfirmPassword) {
      setToast({
        type: "error",
        msg: "Password and Confirm Password do not match.",
      });
      return;
    }
    setSaving(true);
    setToast(null);

    try {
      const isEdit = Boolean(editTarget);
      const payload = isEdit
        ? {
            uid: editTarget?.uid,
            username: formUsername.trim(),
            ...(formPassword ? { passwordHash: clientMd5(formPassword) } : {}),
          }
        : {
            username: formUsername.trim(),
            passwordHash: clientMd5(formPassword),
          };
      const res = await fetch("/api/admin/sales-admins", {
        method: isEdit ? "PUT" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (!res.ok) {
        setToast({
          type: "error",
          msg: data.error || "Could not save sales admin.",
        });
        return;
      }

      setFormOpen(false);
      setToast({
        type: "success",
        msg: isEdit
          ? "Sales admin updated successfully."
          : "Sales admin created successfully.",
      });
      await loadSalesAdmins();
    } catch {
      setToast({ type: "error", msg: "Could not save sales admin." });
    } finally {
      setSaving(false);
    }
  };

  const confirmDelete = async () => {
    if (!deleteTarget || deleteConfirmText.trim() !== "DELETE") return;
    setDeleting(true);
    setToast(null);

    try {
      const res = await fetch(
        `/api/admin/sales-admins?uid=${encodeURIComponent(deleteTarget.uid)}`,
        { method: "DELETE" }
      );
      const data = await res.json();
      if (!res.ok) {
        setToast({
          type: "error",
          msg: data.error || "Could not delete sales admin.",
        });
        return;
      }

      setDeleteTarget(null);
      setToast({
        type: "success",
        msg: "Sales admin deleted successfully.",
      });
      await loadSalesAdmins();
    } catch {
      setToast({ type: "error", msg: "Could not delete sales admin." });
    } finally {
      setDeleting(false);
    }
  };

  const formatDate = (val?: string) => {
    if (!val) return "-";
    const d = new Date(val);
    if (Number.isNaN(d.getTime())) return "-";
    return d.toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };

  return (
    <AdminShell
      page="admin-sales-admins"
      username={username}
      userrole={userrole}
    >
      <section id="content">
        <div className="content-wrap">
          <div className="row clearfix">
            <div className="col-lg-12 col-md-12">
              <div className="leads-toolbar card">
                <div className="leads-toolbar-left">
                  <h1 className="title mb-0">Sales Admin Management</h1>
                  <span className="leads-count-pill">
                    {salesAdmins.length}{" "}
                    {salesAdmins.length === 1 ? "Account" : "Accounts"}
                  </span>
                </div>
                <div className="leads-toolbar-right">
                  <button
                    type="button"
                    className="btn btn-primary"
                    onClick={openAddModal}
                  >
                    <i className="fas fa-plus mr-2"></i>
                    Add Sales Admin
                  </button>
                </div>
              </div>
            </div>

            <div className="col-lg-12">
              <div className="portlet light bordered">
                <div className="portlet-body" style={{ overflowX: "auto" }}>
                  <table className="table table-striped table-bordered table-hover">
                    <thead>
                      <tr>
                        <th style={{ width: "80px" }}>#UID</th>
                        <th>Username</th>
                        <th>Role</th>
                        <th>Created At</th>
                        <th style={{ width: "120px" }}>Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {loading ? (
                        <tr>
                          <td colSpan={5} className="text-center">
                            Loading sales admins...
                          </td>
                        </tr>
                      ) : salesAdmins.length === 0 ? (
                        <tr>
                          <td colSpan={5} className="text-center">
                            No sales admin accounts found. Click &ldquo;Add
                            Sales Admin&rdquo; to create one.
                          </td>
                        </tr>
                      ) : (
                        salesAdmins.map((row) => (
                          <tr key={row.uid}>
                            <td>{row.uid}</td>
                            <td>
                              <strong>{row.username}</strong>
                            </td>
                            <td>
                              <span className="leads-count-pill">
                                Sales Admin
                              </span>
                            </td>
                            <td>{formatDate(row.created_at)}</td>
                            <td>
                              <div className="banner-icon-actions">
                                <button
                                  type="button"
                                  className="banner-icon-btn is-edit"
                                  data-tooltip="Edit"
                                  aria-label={`Edit ${row.username}`}
                                  onClick={() => openEditModal(row)}
                                >
                                  <i className="fas fa-edit"></i>
                                </button>
                                <button
                                  type="button"
                                  className="banner-icon-btn is-delete"
                                  data-tooltip="Delete"
                                  aria-label={`Delete ${row.username}`}
                                  onClick={() => {
                                    setDeleteConfirmText("");
                                    setDeleteTarget(row);
                                  }}
                                >
                                  <i className="fas fa-trash-alt"></i>
                                </button>
                              </div>
                            </td>
                          </tr>
                        ))
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Add / Edit Modal */}
      {formOpen && typeof document !== "undefined"
        ? createPortal(
            <div
              className="admin-modal-backdrop"
              role="dialog"
              aria-modal="true"
              onClick={() => !saving && setFormOpen(false)}
            >
              <div
                className="admin-modal-dialog"
                style={{ maxWidth: "460px", width: "100%" }}
                onClick={(e) => e.stopPropagation()}
              >
                <div className="modal-content">
                  <div className="modal-header">
                    <h5 className="modal-title">
                      {editTarget ? "Edit Sales Admin" : "Add New Sales Admin"}
                    </h5>
                    <button
                      type="button"
                      className="modal-close-btn"
                      aria-label="Close"
                      disabled={saving}
                      onClick={() => setFormOpen(false)}
                    >
                      <i className="fas fa-times"></i>
                    </button>
                  </div>

                  <form onSubmit={handleFormSubmit}>
                    <div className="modal-body">
                      <div className="form-group">
                        <label htmlFor="salesadmin-username">
                          Username <span className="text-danger">*</span>
                        </label>
                        <input
                          id="salesadmin-username"
                          type="text"
                          className="form-control"
                          required
                          minLength={3}
                          placeholder="e.g. insosalesadmin"
                          value={formUsername}
                          onChange={(e) => setFormUsername(e.target.value)}
                        />
                      </div>

                      <div className="form-group">
                        <label htmlFor="salesadmin-password">
                          Password{" "}
                          {editTarget ? null : (
                            <span className="text-danger">*</span>
                          )}
                        </label>
                        <div style={{ position: "relative" }}>
                          <input
                            id="salesadmin-password"
                            type={showPassword ? "text" : "password"}
                            className="form-control"
                            required={!editTarget}
                            minLength={6}
                            autoComplete="new-password"
                            placeholder={
                              editTarget
                                ? "Leave blank to keep current password"
                                : "Minimum 6 characters"
                            }
                            value={formPassword}
                            onChange={(e) => setFormPassword(e.target.value)}
                            style={{ paddingRight: "42px" }}
                          />
                          <button
                            type="button"
                            aria-label={
                              showPassword ? "Hide password" : "Show password"
                            }
                            onClick={() => setShowPassword((prev) => !prev)}
                            style={{
                              position: "absolute",
                              right: "10px",
                              top: "50%",
                              transform: "translateY(-50%)",
                              background: "transparent",
                              border: "none",
                              cursor: "pointer",
                              padding: "4px",
                            }}
                          >
                            <i
                              className={`fas ${
                                showPassword ? "fa-eye-slash" : "fa-eye"
                              }`}
                            ></i>
                          </button>
                        </div>
                        {editTarget ? (
                          <small className="form-text text-muted">
                            Leave blank to keep the existing password.
                          </small>
                        ) : null}
                      </div>

                      <div className="form-group mb-0">
                        <label htmlFor="salesadmin-confirm-password">
                          Confirm Password{" "}
                          {!editTarget || formPassword ? (
                            <span className="text-danger">*</span>
                          ) : null}
                        </label>
                        <div style={{ position: "relative" }}>
                          <input
                            id="salesadmin-confirm-password"
                            type={showConfirmPassword ? "text" : "password"}
                            className="form-control"
                            required={!editTarget || Boolean(formPassword)}
                            minLength={6}
                            autoComplete="new-password"
                            placeholder="Re-enter password"
                            value={formConfirmPassword}
                            onChange={(e) =>
                              setFormConfirmPassword(e.target.value)
                            }
                            style={{ paddingRight: "42px" }}
                          />
                          <button
                            type="button"
                            aria-label={
                              showConfirmPassword
                                ? "Hide confirm password"
                                : "Show confirm password"
                            }
                            onClick={() =>
                              setShowConfirmPassword((prev) => !prev)
                            }
                            style={{
                              position: "absolute",
                              right: "10px",
                              top: "50%",
                              transform: "translateY(-50%)",
                              background: "transparent",
                              border: "none",
                              cursor: "pointer",
                              padding: "4px",
                            }}
                          >
                            <i
                              className={`fas ${
                                showConfirmPassword ? "fa-eye-slash" : "fa-eye"
                              }`}
                            ></i>
                          </button>
                        </div>
                        {passwordsMismatch ? (
                          <small className="form-text text-danger">
                            Password and Confirm Password do not match.
                          </small>
                        ) : null}
                      </div>
                    </div>

                    <div className="modal-footer">
                      <button
                        type="button"
                        className="btn btn-secondary"
                        disabled={saving}
                        onClick={() => setFormOpen(false)}
                      >
                        Cancel
                      </button>
                      <button
                        type="submit"
                        className="btn btn-primary"
                        disabled={saving || passwordsMismatch}
                      >
                        {saving ? (
                          <>
                            <i className="fas fa-spinner fa-spin mr-1"></i>{" "}
                            Saving...
                          </>
                        ) : editTarget ? (
                          "Update"
                        ) : (
                          "Create"
                        )}
                      </button>
                    </div>
                  </form>
                </div>
              </div>
            </div>,
            document.getElementById("admin-root") || document.body
          )
        : null}

      {/* Delete Confirmation Modal */}
      {deleteTarget && typeof document !== "undefined"
        ? createPortal(
            <div
              className="admin-modal-backdrop"
              role="dialog"
              aria-modal="true"
              onClick={() => !deleting && setDeleteTarget(null)}
            >
              <div
                className="admin-confirm-dialog"
                onClick={(e) => e.stopPropagation()}
              >
                <div className="admin-confirm-icon">
                  <i className="fas fa-trash-alt"></i>
                </div>
                <h5 className="admin-confirm-title">Delete Sales Admin?</h5>
                <p className="admin-confirm-desc">
                  Are you sure you want to delete{" "}
                  <strong>&ldquo;{deleteTarget.username}&rdquo;</strong>? They
                  will no longer be able to log in.
                </p>
                <div className="admin-confirm-input-wrap">
                  <label
                    htmlFor="salesadmin-delete-confirm"
                    className="admin-confirm-input-label"
                  >
                    Type <strong>DELETE</strong> to confirm
                  </label>
                  <input
                    id="salesadmin-delete-confirm"
                    type="text"
                    className="form-control"
                    placeholder="DELETE"
                    autoComplete="off"
                    value={deleteConfirmText}
                    onChange={(e) => setDeleteConfirmText(e.target.value)}
                  />
                </div>
                <div className="admin-confirm-actions">
                  <button
                    type="button"
                    className="btn btn-secondary"
                    disabled={deleting}
                    onClick={() => setDeleteTarget(null)}
                  >
                    Cancel
                  </button>
                  <button
                    type="button"
                    className="btn admin-confirm-delete-btn"
                    disabled={deleting || deleteConfirmText.trim() !== "DELETE"}
                    onClick={confirmDelete}
                  >
                    {deleting ? (
                      <>
                        <i className="fas fa-spinner fa-spin mr-1"></i>{" "}
                        Deleting...
                      </>
                    ) : (
                      "Yes, Delete"
                    )}
                  </button>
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

