"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";
import { Bar, Doughnut } from "react-chartjs-2";
import { AdminShell } from "./AdminShell";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend
);

interface GroupItem {
  label: string;
  views: number;
}

interface DashboardData {
  totalLeads: number;
  dataLabels: string[];
  dataPoints: number[];
  sources: GroupItem[];
  mediums: GroupItem[];
  devices: GroupItem[];
  browsers: GroupItem[];
  campaigns: GroupItem[];
  landingPages: GroupItem[];
}

function BarGraphCard({
  id,
  title,
  icon,
  items,
}: {
  id: string;
  title: string;
  icon: string;
  items: GroupItem[];
}) {
  const maxViews = Math.max(1, ...items.map((i) => i.views));
  return (
    <div id={id} className="card dash-breakdown-card">
      <div className="dash-card-head">
        <h2 className="dash-card-title">
          <i className={`fas ${icon}`}></i>
          <span>{title}</span>
        </h2>
      </div>
      <div className="bar-graph">
        {items.length === 0 ? (
          <div className="bar-graph-empty">
            <i className="fas fa-chart-bar"></i>
            <span>No data yet</span>
          </div>
        ) : (
          items.map((item, idx) => {
            const pct = Math.min(100, Math.max(6, (item.views * 100) / maxViews));
            return (
              <div
                key={`${item.label}-${idx}`}
                className="line-item"
                title={`${item.views} Views`}
              >
                <div className="line-head">
                  <span className="line-label">{item.label}</span>
                  <span className="line-count">{item.views}</span>
                </div>
                <div className="line-track">
                  <div
                    className="line-fill"
                    style={{ width: `${pct}%` }}
                  ></div>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}

const DOUGHNUT_COLORS = [
  "#111111",
  "#856d47",
  "#c4b08b",
  "#4a4a4a",
  "#d8d2c7",
];

export function AdminDashboardClient({
  username,
  userrole,
}: {
  username: string;
  userrole: "admin" | "salesadmin";
}) {
  const [data, setData] = useState<DashboardData | null>(null);

  useEffect(() => {
    fetch("/api/admin/dashboard")
      .then((res) => res.json())
      .then((json) => setData(json))
      .catch(console.error);
  }, []);

  const topSource = data?.sources?.[0]?.label || "—";
  const topBrowser = data?.browsers?.[0]?.label || "—";
  const topDevice = data?.devices?.[0]?.label || "—";

  const doughnutItems =
    data?.browsers && data.browsers.length > 0
      ? data.browsers
      : [{ label: "No Data", views: 1 }];

  return (
    <AdminShell page="admin-dashboard" username={username} userrole={userrole}>
      <div className="card primary">
        <h1 className="title">Welcome to the insomniacs Admin!</h1>
        <span>
          <Link href="/" className="link" target="_blank">
            View Homepage <i className="icon fas fa-arrow-right"></i>
          </Link>
        </span>
      </div>

      {/* KPI Summary Strip */}
      <div className="dash-kpi-grid">
        <Link href="/admin/leads" className="card dash-kpi-card">
          <div className="dash-kpi-icon">
            <i className="fas fa-users"></i>
          </div>
          <div className="dash-kpi-meta">
            <span className="dash-kpi-label">Total Leads</span>
            <strong className="dash-kpi-value">
              {data ? data.totalLeads : 0}
            </strong>
          </div>
        </Link>

        <div className="card dash-kpi-card">
          <div className="dash-kpi-icon">
            <i className="fas fa-bullhorn"></i>
          </div>
          <div className="dash-kpi-meta">
            <span className="dash-kpi-label">Top Source</span>
            <strong className="dash-kpi-value dash-kpi-text">
              {topSource}
            </strong>
          </div>
        </div>

        <div className="card dash-kpi-card">
          <div className="dash-kpi-icon">
            <i className="fas fa-globe"></i>
          </div>
          <div className="dash-kpi-meta">
            <span className="dash-kpi-label">Top Browser</span>
            <strong className="dash-kpi-value dash-kpi-text">
              {topBrowser}
            </strong>
          </div>
        </div>

        <div className="card dash-kpi-card">
          <div className="dash-kpi-icon">
            <i className="fas fa-desktop"></i>
          </div>
          <div className="dash-kpi-meta">
            <span className="dash-kpi-label">Top Platform</span>
            <strong className="dash-kpi-value dash-kpi-text">
              {topDevice}
            </strong>
          </div>
        </div>
      </div>

      {/* Main Charts Row */}
      <div className="row dash-charts-row">
        <div className="col-lg-8 col-md-12 mb-4">
          <div className="card chart dash-chart-card" id="views-chart">
            <div className="dash-card-head">
              <h2 className="dash-card-title">
                <i className="fas fa-chart-bar"></i>
                <span>Daywise Leads Overview</span>
              </h2>
              <Link href="/admin/leads" className="dash-view-all">
                View All Leads <i className="fas fa-arrow-right ml-1"></i>
              </Link>
            </div>
            <div className="dash-chart-box">
              {data ? (
                <Bar
                  data={{
                    labels:
                      data.dataLabels.length > 0
                        ? data.dataLabels
                        : ["No Leads"],
                    datasets: [
                      {
                        label: "Leads",
                        data:
                          data.dataPoints.length > 0 ? data.dataPoints : [0],
                        backgroundColor: "#856d47",
                        hoverBackgroundColor: "#111111",
                        borderRadius: 8,
                        maxBarThickness: 54,
                      },
                    ],
                  }}
                  options={{
                    responsive: true,
                    maintainAspectRatio: false,
                    plugins: {
                      legend: { display: false },
                    },
                    scales: {
                      x: {
                        grid: { display: false },
                        ticks: { color: "#4a4a4a", font: { weight: "bold" } },
                      },
                      y: {
                        beginAtZero: true,
                        grid: { color: "#f0ede8" },
                        ticks: { precision: 0, color: "#4a4a4a" },
                      },
                    },
                  }}
                />
              ) : (
                <p className="text-muted">Loading chart...</p>
              )}
            </div>
          </div>
        </div>

        <div className="col-lg-4 col-md-12 mb-4">
          <div className="card chart dash-chart-card">
            <div className="dash-card-head">
              <h2 className="dash-card-title">
                <i className="fas fa-chart-pie"></i>
                <span>Browser Share</span>
              </h2>
            </div>
            <div className="dash-chart-box">
              {data ? (
                <Doughnut
                  data={{
                    labels: doughnutItems.map((b) => b.label),
                    datasets: [
                      {
                        data: doughnutItems.map((b) => b.views),
                        backgroundColor: DOUGHNUT_COLORS,
                        borderColor: "#ffffff",
                        borderWidth: 3,
                      },
                    ],
                  }}
                  options={{
                    responsive: true,
                    maintainAspectRatio: false,
                    cutout: "64%",
                    plugins: {
                      legend: {
                        position: "bottom",
                        labels: {
                          color: "#111111",
                          padding: 16,
                          usePointStyle: true,
                        },
                      },
                    },
                  }}
                />
              ) : (
                <p className="text-muted">Loading chart...</p>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Equal-Height Breakdown Grid */}
      <div className="dash-breakdown-grid">
        <BarGraphCard
          id="source"
          title="Source"
          icon="fa-bullseye"
          items={data?.sources || []}
        />
        <BarGraphCard
          id="medium"
          title="Medium"
          icon="fa-layer-group"
          items={data?.mediums || []}
        />
        <BarGraphCard
          id="campaign"
          title="Campaign"
          icon="fa-flag"
          items={data?.campaigns || []}
        />
        <BarGraphCard
          id="referrers"
          title="Initial Referrer"
          icon="fa-link"
          items={data?.mediums || []}
        />
        <BarGraphCard
          id="browsers"
          title="Browser Name"
          icon="fa-compass"
          items={data?.browsers || []}
        />
        <BarGraphCard
          id="devices"
          title="Devices"
          icon="fa-laptop"
          items={data?.devices || []}
        />
        <BarGraphCard
          id="platform"
          title="Landing Page"
          icon="fa-window-maximize"
          items={data?.landingPages || []}
        />
      </div>
    </AdminShell>
  );
}
