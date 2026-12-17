"use client";

import React, { useEffect } from "react";
import { createPortal } from "react-dom";

export interface ToastState {
  type: "success" | "error";
  msg: string;
}

export function AdminToast({
  toast,
  onClose,
  duration = 3500,
}: {
  toast: ToastState | null;
  onClose: () => void;
  duration?: number;
}) {
  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => {
      onClose();
    }, duration);
    return () => clearTimeout(timer);
  }, [toast, duration, onClose]);

  if (!toast || typeof document === "undefined") return null;

  const isSuccess = toast.type === "success";

  return createPortal(
    <div
      className={`admin-toast ${isSuccess ? "is-success" : "is-error"}`}
      role="status"
      aria-live="polite"
    >
      <div className="admin-toast-icon">
        <i
          className={`fas ${
            isSuccess ? "fa-check-circle" : "fa-exclamation-circle"
          }`}
        ></i>
      </div>
      <div className="admin-toast-body">
        <div className="admin-toast-title">
          {isSuccess ? "Success" : "Error"}
        </div>
        <div className="admin-toast-msg">{toast.msg}</div>
      </div>
      <button
        type="button"
        className="admin-toast-close"
        aria-label="Close notification"
        onClick={onClose}
      >
        <i className="fas fa-times"></i>
      </button>
      <div
        className="admin-toast-progress"
        style={{ animationDuration: `${duration}ms` }}
      ></div>
    </div>,
    document.getElementById("admin-root") || document.body
  );
}

