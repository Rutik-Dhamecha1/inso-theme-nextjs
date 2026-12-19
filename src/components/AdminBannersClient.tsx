"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { AdminShell } from "./AdminShell";
import { AdminToast, ToastState } from "./AdminToast";

interface BannerRow {
  _id: string;
  banner_id: number;
  name: string;
  xl_image: string;
  lg_image?: string;
  md_image?: string;
  sm_image?: string;
  xs_image?: string;
  sort_order: number;
  status: number;
}

type VariantKey = "xl" | "lg" | "md" | "sm" | "xs";

const VARIANTS: { key: VariantKey; label: string; hint: string }[] = [
  { key: "xl", label: "Desktop Image (XL)", hint: "Recommended: 1920×880px" },
  { key: "lg", label: "Laptop Image (LG)", hint: "Recommended: 1350×700px" },
  { key: "md", label: "Tablet Image (MD)", hint: "Recommended: 1000×1000px" },
  { key: "sm", label: "Mobile Image (SM)", hint: "Recommended: 600×600px" },
  {
    key: "xs",
    label: "Small Mobile (XS)",
    hint: "Recommended: 420×420px",
  },
];

function ImageDropBox({
  label,
  hint,
  previewUrl,
  onSelectFile,
  onView,
}: {
  label: string;
  hint?: string;
  previewUrl?: string;
  onSelectFile: (file: File) => void;
  onView?: (url: string, label: string) => void;
}) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [dragging, setDragging] = useState(false);

  const handleFiles = (files: FileList | null) => {
    if (files && files[0]) {
      onSelectFile(files[0]);
    }
  };

  return (
    <div className="banner-upload-field">
      <label className="banner-upload-label">{label}</label>
      {hint ? <small className="banner-upload-hint">{hint}</small> : null}
      <div
        className={`banner-dropzone ${dragging ? "is-dragging" : ""} ${
          previewUrl ? "has-preview" : ""
        }`}
        onClick={() => inputRef.current?.click()}
        onDragOver={(e) => {
          e.preventDefault();
          setDragging(true);
        }}
        onDragLeave={() => setDragging(false)}
        onDrop={(e) => {
          e.preventDefault();
          setDragging(false);
          handleFiles(e.dataTransfer.files);
        }}
      >
        <input
          ref={inputRef}
          type="file"
          accept="image/*"
          style={{ display: "none" }}
          onChange={(e) => handleFiles(e.target.files)}
        />
        {previewUrl ? (
          <div className="banner-dropzone-preview">
            <img src={previewUrl} alt={label} />
            <div className="banner-dropzone-overlay">
              {onView ? (
                <button
                  type="button"
                  className="banner-dropzone-action is-view"
                  onClick={(e) => {
                    e.stopPropagation();
                    onView(previewUrl, label);
                  }}
                >
                  <i className="fas fa-expand"></i>
                  <span>View</span>
                </button>
              ) : null}
              <span className="banner-dropzone-action">
                <i className="fas fa-sync-alt"></i>
                <span>Replace</span>
              </span>
            </div>
          </div>
        ) : (
          <div className="banner-dropzone-empty">
            <i className="fas fa-cloud-upload-alt"></i>
            <span>Drag image or click</span>
          </div>
        )}
      </div>
    </div>
  );
}

export function AdminBannersClient({
  username,
  userrole,
}: {
  username: string;
  userrole: "admin" | "salesadmin";
}) {
  const [banners, setBanners] = useState<BannerRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [toast, setToast] = useState<ToastState | null>(null);

  // Add drawer state
  const [addDrawerOpen, setAddDrawerOpen] = useState(false);
  const [name, setName] = useState("");
  const [sortOrder, setSortOrder] = useState(1);
  const [files, setFiles] = useState<Partial<Record<VariantKey, File>>>({});
  const [previews, setPreviews] = useState<Partial<Record<VariantKey, string>>>(
    {}
  );
  const [submitting, setSubmitting] = useState(false);

  // Edit modal state
  const [editing, setEditing] = useState<BannerRow | null>(null);
  const [editName, setEditName] = useState("");
  const [editSortOrder, setEditSortOrder] = useState(1);
  const [editFiles, setEditFiles] = useState<Partial<Record<VariantKey, File>>>(
    {}
  );
  const [editPreviews, setEditPreviews] = useState<
    Partial<Record<VariantKey, string>>
  >({});
  const [savingEdit, setSavingEdit] = useState(false);

  // Drag reorder state
  const [dragIndex, setDragIndex] = useState<number | null>(null);

  // Full banner view lightbox state
  const [viewBanner, setViewBanner] = useState<{
    title: string;
    activeUrl: string;
    activeLabel: string;
    variants?: { key: string; label: string; url: string }[];
  } | null>(null);

  // Delete confirmation modal state
  const [deleteTarget, setDeleteTarget] = useState<BannerRow | null>(null);
  const [deleteConfirmText, setDeleteConfirmText] = useState("");
  const [deleting, setDeleting] = useState(false);

  const loadBanners = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/admin/banners");
      const data = await res.json();
      const list: BannerRow[] = data.banners || [];
      setBanners(list);
      setSortOrder(list.length + 1);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadBanners();
  }, [loadBanners]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        if (deleteTarget) {
          setDeleteTarget(null);
        } else if (viewBanner) {
          setViewBanner(null);
        } else {
          setEditing(null);
          setAddDrawerOpen(false);
        }
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [viewBanner, deleteTarget]);

  const handleSelectAddFile = (key: VariantKey, file: File) => {
    setFiles((prev) => ({ ...prev, [key]: file }));
    const url = URL.createObjectURL(file);
    setPreviews((prev) => ({ ...prev, [key]: url }));
  };

  const handleSelectEditFile = (key: VariantKey, file: File) => {
    setEditFiles((prev) => ({ ...prev, [key]: file }));
    const url = URL.createObjectURL(file);
    setEditPreviews((prev) => ({ ...prev, [key]: url }));
  };

  const handleAddSlide = async (e: React.FormEvent) => {
    e.preventDefault();
    setToast(null);
    if (!name.trim()) {
      setToast({ type: "error", msg: "Banner Name is required." });
      return;
    }
    if (!files.xl) {
      setToast({ type: "error", msg: "Desktop Image (XL) is required." });
      return;
    }

    setSubmitting(true);
    try {
      const fd = new FormData();
      fd.append("name", name.trim());
      fd.append("sort_order", String(sortOrder));
      if (files.xl) fd.append("xl_image", files.xl);
      if (files.lg) fd.append("lg_image", files.lg);
      if (files.md) fd.append("md_image", files.md);
      if (files.sm) fd.append("sm_image", files.sm);
      if (files.xs) fd.append("xs_image", files.xs);

      const res = await fetch("/api/admin/banners", {
        method: "POST",
        body: fd,
      });
      const data = await res.json();
      if (!res.ok) {
        setToast({ type: "error", msg: data.error || "Failed to add slide." });
      } else {
        setToast({ type: "success", msg: "Banner slide added successfully." });
        setName("");
        setFiles({});
        setPreviews({});
        setAddDrawerOpen(false);
        await loadBanners();
      }
    } catch {
      setToast({ type: "error", msg: "Error uploading banner slide." });
    } finally {
      setSubmitting(false);
    }
  };

  const openFullRowView = (row: BannerRow, initialKey = "xl") => {
    const variants = [
      { key: "xl", label: "XL (1920×880)", url: row.xl_image },
      { key: "lg", label: "LG (1350px)", url: row.lg_image || row.xl_image },
      { key: "md", label: "MD (1000px)", url: row.md_image || row.xl_image },
      { key: "sm", label: "SM (600px)", url: row.sm_image || row.xl_image },
      { key: "xs", label: "XS (420px)", url: row.xs_image || row.xl_image },
    ];
    const selected =
      variants.find((v) => v.key === initialKey) || variants[0];
    setViewBanner({
      title: row.name,
      activeUrl: selected.url,
      activeLabel: selected.label,
      variants,
    });
  };

  const openSingleImageView = (url: string, label: string) => {
    setViewBanner({
      title: label,
      activeUrl: url,
      activeLabel: label,
    });
  };

  const openEditModal = (row: BannerRow) => {
    setEditing(row);
    setEditName(row.name);
    setEditSortOrder(row.sort_order);
    setEditFiles({});
    setEditPreviews({
      xl: row.xl_image,
      lg: row.lg_image || row.xl_image,
      md: row.md_image || row.xl_image,
      sm: row.sm_image || row.xl_image,
      xs: row.xs_image || row.xl_image,
    });
  };

  const handleSaveEdit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editing) return;
    setSavingEdit(true);
    setToast(null);

    try {
      const fd = new FormData();
      fd.append("name", editName.trim());
      fd.append("sort_order", String(editSortOrder));
      if (editFiles.xl) fd.append("xl_image", editFiles.xl);
      if (editFiles.lg) fd.append("lg_image", editFiles.lg);
      if (editFiles.md) fd.append("md_image", editFiles.md);
      if (editFiles.sm) fd.append("sm_image", editFiles.sm);
      if (editFiles.xs) fd.append("xs_image", editFiles.xs);

      const res = await fetch(`/api/admin/banners/${editing._id}`, {
        method: "PATCH",
        body: fd,
      });
      const data = await res.json();
      if (!res.ok) {
        setToast({ type: "error", msg: data.error || "Failed to update slide." });
      } else {
        setToast({ type: "success", msg: "Banner slide updated." });
        setEditing(null);
        await loadBanners();
      }
    } catch {
      setToast({ type: "error", msg: "Error updating banner slide." });
    } finally {
      setSavingEdit(false);
    }
  };

  const handleToggleStatus = async (row: BannerRow) => {
    const nextStatus = row.status === 1 ? 0 : 1;
    await fetch(`/api/admin/banners/${row._id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status: nextStatus }),
    });
    setToast({
      type: "success",
      msg: `Banner ${nextStatus === 1 ? "enabled" : "disabled"}.`,
    });
    await loadBanners();
  };

  const confirmDelete = async () => {
    if (!deleteTarget || deleteConfirmText.trim() !== "DELETE") return;
    setDeleting(true);
    try {
      await fetch(`/api/admin/banners/${deleteTarget._id}`, {
        method: "DELETE",
      });
      setToast({
        type: "success",
        msg: `"${deleteTarget.name}" deleted successfully.`,
      });
      setDeleteTarget(null);
      await loadBanners();
    } catch {
      setToast({ type: "error", msg: "Failed to delete banner." });
    } finally {
      setDeleting(false);
    }
  };

  const handleDropRow = async (dropIdx: number) => {
    if (dragIndex === null || dragIndex === dropIdx) {
      setDragIndex(null);
      return;
    }
    const reordered = [...banners];
    const [moved] = reordered.splice(dragIndex, 1);
    reordered.splice(dropIdx, 0, moved);
    const updated = reordered.map((b, idx) => ({ ...b, sort_order: idx + 1 }));
    setBanners(updated);
    setDragIndex(null);

    await fetch("/api/admin/banners", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        order: updated.map((b) => ({ id: b._id, sort_order: b.sort_order })),
      }),
    });
    setToast({ type: "success", msg: "Slide order updated." });
  };

  return (
    <AdminShell page="admin-banners" username={username} userrole={userrole}>
      <section id="content">
        <div className="content-wrap">
          <div className="row clearfix">
            <div className="col-lg-12 col-md-12">
              <div className="leads-toolbar card">
                <div className="leads-toolbar-left">
                  <h1 className="title mb-0">Banner Management</h1>
                  <span className="leads-count-pill">
                    {banners.length} Slides
                  </span>
                </div>
                <div className="leads-toolbar-right">
                  {banners.length === 0 && !loading ? (
                    <small className="text-muted mr-2">
                      Default 2 theme banners active on homepage
                    </small>
                  ) : null}
                  <button
                    type="button"
                    className="btn btn-primary"
                    onClick={() => setAddDrawerOpen(true)}
                  >
                    <i className="fas fa-plus mr-2"></i>
                    Add New Banner
                  </button>
                </div>
              </div>
            </div>

            {/* Current Slides Table */}
            <div className="col-lg-12">
              <div className="portlet light bordered">
                <div className="portlet-body" style={{ overflowX: "auto" }}>
                  <table className="table table-striped table-bordered table-hover">
                    <thead>
                      <tr>
                        <th style={{ width: "44px" }}></th>
                        <th>#ID</th>
                        <th>Name</th>
                        <th>Preview (XL)</th>
                        <th>Preview (XS)</th>
                        <th>Status</th>
                        <th>Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {loading ? (
                        <tr>
                          <td colSpan={7} className="text-center">
                            Loading slides...
                          </td>
                        </tr>
                      ) : banners.length === 0 ? (
                        <tr>
                          <td colSpan={7} className="text-center">
                            No custom banner slides uploaded yet. Default banners are shown on homepage.
                          </td>
                        </tr>
                      ) : (
                        banners.map((row, idx) => {
                          const isActive = row.status === 1;
                          return (
                            <tr
                              key={row._id}
                              draggable
                              onDragStart={() => setDragIndex(idx)}
                              onDragOver={(e) => e.preventDefault()}
                              onDrop={() => handleDropRow(idx)}
                              className={!isActive ? "banner-row-disabled" : ""}
                              style={{ cursor: "grab" }}
                            >
                              <td className="text-center text-muted">
                                <i className="fas fa-grip-vertical"></i>
                              </td>
                              <td>{row.banner_id}</td>
                              <td style={{ fontWeight: 600 }}>{row.name}</td>
                              <td>
                                <img
                                  src={row.xl_image}
                                  alt={row.name}
                                  className="banner-table-thumb"
                                  title="Click to view full XL banner"
                                  style={{ cursor: "pointer" }}
                                  onClick={() => openFullRowView(row, "xl")}
                                />
                              </td>
                              <td>
                                <img
                                  src={row.xs_image || row.xl_image}
                                  alt={`${row.name} XS`}
                                  className="banner-table-thumb-sm"
                                  title="Click to view full XS banner"
                                  style={{ cursor: "pointer" }}
                                  onClick={() => openFullRowView(row, "xs")}
                                />
                              </td>
                              <td>
                                <button
                                  type="button"
                                  role="switch"
                                  aria-checked={isActive}
                                  onClick={() => handleToggleStatus(row)}
                                  className={`banner-switch-wrap ${
                                    isActive ? "is-active" : "is-inactive"
                                  }`}
                                  title={
                                    isActive
                                      ? "Click to set Inactive"
                                      : "Click to set Active"
                                  }
                                >
                                  <span className="banner-switch-track">
                                    <span className="banner-switch-thumb"></span>
                                  </span>
                                  <span className="banner-switch-text">
                                    {isActive ? "Active" : "Inactive"}
                                  </span>
                                </button>
                              </td>
                              <td>
                                <div className="banner-icon-actions">
                                  <button
                                    type="button"
                                    className="banner-icon-btn is-view"
                                    data-tooltip="View"
                                    aria-label="View Banner"
                                    onClick={() => openFullRowView(row, "xl")}
                                  >
                                    <i className="fas fa-expand"></i>
                                  </button>
                                  <button
                                    type="button"
                                    className="banner-icon-btn is-edit"
                                    data-tooltip="Edit"
                                    aria-label="Edit Banner"
                                    onClick={() => openEditModal(row)}
                                  >
                                    <i className="fas fa-edit"></i>
                                  </button>
                                  <button
                                    type="button"
                                    className="banner-icon-btn is-delete"
                                    data-tooltip="Delete"
                                    aria-label="Delete Banner"
                                    onClick={() => {
                                      setDeleteConfirmText("");
                                      setDeleteTarget(row);
                                    }}
                                  >
                                    <i className="fas fa-trash"></i>
                                  </button>
                                </div>
                              </td>
                            </tr>
                          );
                        })
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Right-Side Drawer (sidebar-lg) for Add New Banner Slide */}
      {addDrawerOpen && typeof document !== "undefined"
        ? createPortal(
            <div
              className="admin-drawer-backdrop"
              role="dialog"
              aria-modal="true"
              onClick={() => setAddDrawerOpen(false)}
            >
              <aside
                className="admin-drawer-panel sidebar-lg"
                onClick={(e) => e.stopPropagation()}
              >
                <div className="admin-drawer-header">
                  <div>
                    <h5 className="admin-drawer-title">
                      <i
                        className="fas fa-plus-circle mr-2"
                        style={{ color: "#856d47" }}
                      ></i>
                      Add New Banner Slide
                    </h5>
                    <p className="admin-drawer-subtitle">
                      Upload responsive banner images &amp; set display order.
                    </p>
                  </div>
                  <button
                    type="button"
                    className="modal-close-btn"
                    aria-label="Close drawer"
                    onClick={() => setAddDrawerOpen(false)}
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

                <form
                  onSubmit={handleAddSlide}
                  className="admin-drawer-form"
                >
                  <div className="admin-drawer-body">
                    <div className="row">
                      <div className="form-group col-md-8 col-12">
                        <label htmlFor="banner-name">
                          Banner Name <span className="text-danger">*</span>
                        </label>
                        <input
                          id="banner-name"
                          type="text"
                          className="form-control"
                          placeholder="e.g. Banner 1 - Sea View"
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          required
                        />
                      </div>
                      <div className="form-group col-md-4 col-12">
                        <label htmlFor="banner-sort">Sort Order</label>
                        <input
                          id="banner-sort"
                          type="number"
                          className="form-control"
                          min={1}
                          value={sortOrder}
                          onChange={(e) => setSortOrder(Number(e.target.value))}
                        />
                      </div>
                    </div>

                    <hr className="mt-2 mb-3" />

                    <div className="admin-drawer-upload-grid">
                      {VARIANTS.map((v) => (
                        <div
                          key={v.key}
                          className={
                            v.key === "xl" ? "admin-drawer-span-2" : ""
                          }
                        >
                          <ImageDropBox
                            label={v.label}
                            hint={v.hint}
                            previewUrl={previews[v.key]}
                            onSelectFile={(file) =>
                              handleSelectAddFile(v.key, file)
                            }
                            onView={openSingleImageView}
                          />
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="admin-drawer-footer">
                    <button
                      type="button"
                      className="btn btn-secondary"
                      onClick={() => setAddDrawerOpen(false)}
                    >
                      CANCEL
                    </button>
                    <button
                      type="submit"
                      disabled={submitting}
                      className="btn btn-primary"
                    >
                      <i className="fas fa-upload mr-2"></i>
                      {submitting ? "UPLOADING..." : "UPLOAD & ADD SLIDE"}
                    </button>
                  </div>
                </form>
              </aside>
            </div>,
            document.getElementById("admin-root") || document.body
          )
        : null}

      {/* Right-Side Drawer (sidebar-lg) for Edit Banner Slide */}
      {editing && typeof document !== "undefined"
        ? createPortal(
            <div
              className="admin-drawer-backdrop"
              role="dialog"
              aria-modal="true"
              onClick={() => setEditing(null)}
            >
              <aside
                className="admin-drawer-panel sidebar-lg"
                onClick={(e) => e.stopPropagation()}
              >
                <div className="admin-drawer-header">
                  <div>
                    <h5 className="admin-drawer-title">
                      <i
                        className="fas fa-edit mr-2"
                        style={{ color: "#856d47" }}
                      ></i>
                      Edit Banner Slide
                    </h5>
                    <p className="admin-drawer-subtitle">
                      Update banner images, slide name, or display order.
                    </p>
                  </div>
                  <button
                    type="button"
                    className="modal-close-btn"
                    aria-label="Close drawer"
                    onClick={() => setEditing(null)}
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

                <form onSubmit={handleSaveEdit} className="admin-drawer-form">
                  <div className="admin-drawer-body">
                    <div className="row">
                      <div className="form-group col-md-8 col-12">
                        <label htmlFor="edit-slide-name">
                          Slide Name <span className="text-danger">*</span>
                        </label>
                        <input
                          id="edit-slide-name"
                          type="text"
                          className="form-control"
                          value={editName}
                          onChange={(e) => setEditName(e.target.value)}
                          required
                        />
                      </div>
                      <div className="form-group col-md-4 col-12">
                        <label htmlFor="edit-sort-order">Sort Order</label>
                        <input
                          id="edit-sort-order"
                          type="number"
                          className="form-control"
                          min={1}
                          value={editSortOrder}
                          onChange={(e) =>
                            setEditSortOrder(Number(e.target.value))
                          }
                        />
                      </div>
                    </div>

                    <hr className="mt-2 mb-3" />

                    <div className="admin-drawer-upload-grid">
                      {VARIANTS.map((v) => (
                        <div
                          key={v.key}
                          className={
                            v.key === "xl" ? "admin-drawer-span-2" : ""
                          }
                        >
                          <ImageDropBox
                            label={v.label}
                            hint={v.hint}
                            previewUrl={editPreviews[v.key]}
                            onSelectFile={(file) =>
                              handleSelectEditFile(v.key, file)
                            }
                            onView={openSingleImageView}
                          />
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="admin-drawer-footer">
                    <button
                      type="button"
                      className="btn btn-secondary"
                      onClick={() => setEditing(null)}
                    >
                      CLOSE
                    </button>
                    <button
                      type="submit"
                      disabled={savingEdit}
                      className="btn btn-primary"
                    >
                      <i className="fas fa-save mr-2"></i>
                      {savingEdit ? "SAVING..." : "SAVE CHANGES"}
                    </button>
                  </div>
                </form>
              </aside>
            </div>,
            document.getElementById("admin-root") || document.body
          )
        : null}
      {/* Full Banner View Lightbox Modal */}
      {viewBanner && typeof document !== "undefined"
        ? createPortal(
            <div
              className="admin-lightbox-backdrop"
              role="dialog"
              aria-modal="true"
              onClick={() => setViewBanner(null)}
            >
              <div
                className="admin-lightbox-card"
                onClick={(e) => e.stopPropagation()}
              >
                <div className="admin-lightbox-header">
                  <div>
                    <h5 className="admin-lightbox-title">{viewBanner.title}</h5>
                    <small className="admin-lightbox-sub">
                      {viewBanner.activeLabel}
                    </small>
                  </div>
                  <div className="admin-lightbox-controls">
                    {viewBanner.variants ? (
                      <div className="admin-lightbox-tabs">
                        {viewBanner.variants.map((v) => (
                          <button
                            key={v.key}
                            type="button"
                            className={`admin-lightbox-tab ${
                              viewBanner.activeLabel === v.label
                                ? "is-active"
                                : ""
                            }`}
                            onClick={() =>
                              setViewBanner({
                                ...viewBanner,
                                activeUrl: v.url,
                                activeLabel: v.label,
                              })
                            }
                          >
                            {v.key.toUpperCase()}
                          </button>
                        ))}
                      </div>
                    ) : null}
                    <button
                      type="button"
                      className="modal-close-btn"
                      aria-label="Close preview"
                      onClick={() => setViewBanner(null)}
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
                </div>
                <div className="admin-lightbox-stage">
                  <img src={viewBanner.activeUrl} alt={viewBanner.title} />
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
                <h5 className="admin-confirm-title">Delete Banner Slide?</h5>
                <p className="admin-confirm-desc">
                  Are you sure you want to delete{" "}
                  <strong>&ldquo;{deleteTarget.name}&rdquo;</strong>? This action
                  cannot be undone.
                </p>
                <div className="admin-confirm-input-wrap">
                  <label
                    htmlFor="banner-delete-confirm"
                    className="admin-confirm-input-label"
                  >
                    Type <strong>DELETE</strong> to confirm
                  </label>
                  <input
                    id="banner-delete-confirm"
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

