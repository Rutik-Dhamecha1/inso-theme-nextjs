"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Filler,
  Title,
  Tooltip,
  Legend,
} from "chart.js";
import { Line } from "react-chartjs-2";
import { AdminShell } from "./AdminShell";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Filler,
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
  items,
}: {
  id: string;
  title: string;
  items: GroupItem[];
}) {
  const maxViews = Math.max(1, ...items.map((i) => i.views));
  return (
    <div id={id} className="card">
      <h1 className="title">{title}</h1>
      <div className="bar-graph">
        {items.length === 0 ? (
          <p className="text-muted">No data yet</p>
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

  return (
    <AdminShell page="admin-dashboard" username={username} userrole={userrole}>
      <div className="card primary">
        <h1 className="title">Welcome to the insomniacs Admin!</h1>
        <span>
          <Link href="/" className="link" target="_blank" style={{ color: "#fff" }}>
            View Homepage <i className="icon fas fa-arrow-right"></i>
          </Link>
        </span>
      </div>

      <div className="card chart" id="views-chart">
        <h1 className="title">
          <Link href="/admin/leads">{data ? data.totalLeads : 0} Leads</Link>
        </h1>
        <div className="chart-Container p-4" style={{ height: "370px" }}>
          {data ? (
            <Line
              data={{
                labels: data.dataLabels,
                datasets: [
                  {
                    label: "Number of Leads",
                    data: data.dataPoints,
                    borderColor: "#856d47",
                    backgroundColor: "rgba(133, 109, 71, 0.14)",
                    fill: true,
                    pointBackgroundColor: "#111111",
                    pointBorderColor: "#856d47",
                    pointRadius: 5,
                    pointHoverRadius: 7,
                    borderWidth: 2.5,
                    tension: 0.3,
                  },
                ],
              }}
              options={{
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                  legend: {
                    labels: {
                      color: "#111111",
                      font: { weight: "bold" },
                    },
                  },
                },
                scales: {
                  x: {
                    grid: { color: "#f0ede8" },
                    ticks: { color: "#4a4a4a" },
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

      <div className="row">
        <div className="col-sm-12 col-md-12 col-lg-4 col-xl-4">
          <BarGraphCard
            id="source"
            title="Source"
            items={data?.sources || []}
          />
          <BarGraphCard
            id="referrers"
            title="Initial Referrer"
            items={data?.mediums || []}
          />
          <BarGraphCard
            id="devices"
            title="Devices"
            items={data?.devices || []}
          />
        </div>
        <div className="col-sm-12 col-md-12 col-lg-4 col-xl-4">
          <BarGraphCard
            id="medium"
            title="Medium"
            items={data?.mediums || []}
          />
          <BarGraphCard
            id="browsers"
            title="Browser Name"
            items={data?.browsers || []}
          />
        </div>
        <div className="col-sm-12 col-md-12 col-lg-4 col-xl-4">
          <BarGraphCard
            id="campaign"
            title="Campaign"
            items={data?.campaigns || []}
          />
          <BarGraphCard
            id="platform"
            title="Browser Platform"
            items={data?.landingPages || []}
          />
        </div>
      </div>
    </AdminShell>
  );
}

