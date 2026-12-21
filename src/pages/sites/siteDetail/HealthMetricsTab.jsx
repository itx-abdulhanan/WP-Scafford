// src/pages/sites/siteDetail/HealthMetricsTab.jsx
import { useState } from "react";
import { Clock, Database, RefreshCw } from "lucide-react";
import { PhpIcon } from "./OverviewTab";

const METRIC_CARDS = [
  { id: "uptime", title: "Uptime Status", value: "99.8% — Up", icon: Clock },
  { id: "response", title: "Response Time", value: "284ms", icon: RefreshCw },
  { id: "db", title: "Database Size", value: "142 MB", icon: Database },
  { id: "memory", title: "PHP Memory", value: "64 / 256 MB", icon: PhpIcon },
];

const RANGE_DATA = {
  "7d": {
    label: "Last 7 Days",
    xTicks: ["Jun 9", "Jun 10", "Jun 11", "Jun 12", "Jun 13", "Jun 14", "Jun 15"],
    points: [99.8, 99.9, 100, 99.7, 99.9, 100, 99.8],
  },
  "30d": {
    label: "Last 30 Days",
    xTicks: ["Jun 1", "Jun 5", "Jun 10", "Jun 15", "Jun 20", "Jun 25", "Jun 30"],
    points: [
      99.8, 99.9, 100, 99.7, 99.9, 100, 100, 99.8, 99.6, 99.9, 100, 99.8, 99.9,
      100, 99.5, 99.8, 99.9, 100, 100, 99.7, 99.8, 99.9, 100, 99.8, 99.9, 100,
      99.6, 99.8, 99.9, 100,
    ],
  },
  "90d": {
    label: "Last 90 Days",
    xTicks: ["Apr 1", "Apr 15", "May 1", "May 15", "Jun 1", "Jun 15", "Jun 30"],
    points: [
      99.6, 99.8, 99.9, 100, 99.7, 99.9, 99.5, 99.8, 100, 99.9, 99.7, 99.8,
      100, 99.9, 99.6, 99.9, 100, 99.8,
    ],
  },
};

const SNAPSHOT_HISTORY = [
  {
    id: "sn-1",
    timestamp: "Jun 15, 10:00 AM",
    wpVersion: "6.5.2",
    phpVersion: "8.2.14",
    uptime: "99.8%",
    dbSize: "142 MB",
    plugins: 10,
    status: "Healthy",
  },
  {
    id: "sn-2",
    timestamp: "Jun 14, 10:00 AM",
    wpVersion: "6.5.2",
    phpVersion: "8.2.14",
    uptime: "99.9%",
    dbSize: "140 MB",
    plugins: 10,
    status: "Healthy",
  },
  {
    id: "sn-3",
    timestamp: "Jun 13, 10:00 AM",
    wpVersion: "6.5.2",
    phpVersion: "8.2.14",
    uptime: "100%",
    dbSize: "139 MB",
    plugins: 9,
    status: "Healthy",
  },
  {
    id: "sn-4",
    timestamp: "Jun 12, 10:00 AM",
    wpVersion: "6.5.1",
    phpVersion: "8.2.14",
    uptime: "99.7%",
    dbSize: "138 MB",
    plugins: 9,
    status: "Degraded",
  },
  {
    id: "sn-5",
    timestamp: "Jun 11, 10:00 AM",
    wpVersion: "6.5.1",
    phpVersion: "8.2.14",
    uptime: "99.9%",
    dbSize: "137 MB",
    plugins: 9,
    status: "Healthy",
  },
];

const Y_TICKS = [100, 99.5, 99, 98.5, 98];

function UptimeLineChart({ data }) {
  const [hoveredIdx, setHoveredIdx] = useState(null);

  const width = 1040;
  const height = 210;
  const padLeft = 42;
  const padRight = 18;
  const padTop = 18;
  const padBottom = 30;
  const chartW = width - padLeft - padRight;
  const chartH = height - padTop - padBottom;

  const minY = 98;
  const maxY = 100;

  const getX = (index, total) =>
    total <= 1 ? padLeft : padLeft + (index / (total - 1)) * chartW;
  const getY = (val) => padTop + ((maxY - val) / (maxY - minY)) * chartH;

  const coords = data.points.map((val, i) => ({
    x: getX(i, data.points.length),
    y: getY(val),
    val,
  }));

  const polyline = coords.map((pt) => `${pt.x},${pt.y}`).join(" ");

  return (
    <div className="relative w-full overflow-x-auto">
      <svg
        viewBox={`0 0 ${width} ${height}`}
        className="h-[220px] w-full min-w-[600px]"
        role="img"
        aria-label={`Uptime history chart for ${data.label}`}
      >
        {/* Horizontal grid lines & Y-axis labels */}
        {Y_TICKS.map((tick) => {
          const y = getY(tick);
          return (
            <g key={tick}>
              <line
                x1={padLeft}
                y1={y}
                x2={width - padRight}
                y2={y}
                stroke="#F1F5F9"
                strokeWidth="1"
              />
              <text
                x={padLeft - 8}
                y={y + 3.5}
                textAnchor="end"
                fill="#94A3B8"
                fontSize="10"
                fontFamily="Inter, sans-serif"
              >
                {tick}%
              </text>
            </g>
          );
        })}

        {/* Line path */}
        <polyline
          fill="none"
          stroke="#3B6EF5"
          strokeWidth="1.5"
          strokeLinejoin="round"
          strokeLinecap="round"
          points={polyline}
        />

        {/* Data point circles */}
        {coords.map((pt, i) => (
          <circle
            key={i}
            cx={pt.x}
            cy={pt.y}
            r={hoveredIdx === i ? "4.5" : "2.75"}
            fill="#3B6EF5"
            stroke="#FFFFFF"
            strokeWidth="1.5"
            className="cursor-pointer transition-all"
            onMouseEnter={() => setHoveredIdx(i)}
            onMouseLeave={() => setHoveredIdx(null)}
          />
        ))}

        {/* X-axis ticks */}
        {data.xTicks.map((label, i) => {
          const x = getX(i, data.xTicks.length);
          return (
            <text
              key={label}
              x={x}
              y={height - 8}
              textAnchor={
                i === 0
                  ? "start"
                  : i === data.xTicks.length - 1
                    ? "end"
                    : "middle"
              }
              fill="#94A3B8"
              fontSize="10"
              fontFamily="Inter, sans-serif"
            >
              {label}
            </text>
          );
        })}

        {/* Simple hover tooltip inside SVG */}
        {hoveredIdx !== null && coords[hoveredIdx] && (
          <g
            transform={`translate(${Math.min(
              Math.max(coords[hoveredIdx].x - 32, padLeft),
              width - padRight - 64,
            )}, ${Math.max(coords[hoveredIdx].y - 32, 2)})`}
          >
            <rect
              width="64"
              height="22"
              rx="6"
              fill="#1A2030"
              opacity="0.95"
            />
            <text
              x="32"
              y="14.5"
              textAnchor="middle"
              fill="#FFFFFF"
              fontSize="10"
              fontWeight="600"
              fontFamily="Inter, sans-serif"
            >
              {coords[hoveredIdx].val.toFixed(1)}%
            </text>
          </g>
        )}
      </svg>
    </div>
  );
}

export default function HealthMetricsTab() {
  const [range, setRange] = useState("30d");
  const current = RANGE_DATA[range];

  const ranges = [
    { id: "7d", label: "7 Days" },
    { id: "30d", label: "30 Days" },
    { id: "90d", label: "90 Days" },
  ];

  return (
    <div className="mx-auto w-full max-w-[1136px] space-y-5">
      {/* 4 KPI Cards */}
      <section
        aria-label="Health metrics summary"
        className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4"
      >
        {METRIC_CARDS.map((card) => {
          const Icon = card.icon;
          const isPhp = card.id === "memory";
          return (
            <div
              key={card.id}
              className="flex min-h-[104px] items-center gap-4 rounded-[12px] border border-[#E5EAF2] bg-white px-5 py-5 shadow-[0_1px_8px_rgba(0,0,0,0.03)]"
            >
              <span className="flex h-8 w-8 shrink-0 items-center justify-center text-[#1A2030]">
                {isPhp ? (
                  <PhpIcon className="h-6 w-8" />
                ) : (
                  <Icon className="h-6 w-6" strokeWidth={1.6} aria-hidden="true" />
                )}
              </span>
              <div className="min-w-0">
                <p className="truncate text-[14px] font-bold leading-snug text-[#1A2030]">
                  {card.title}
                </p>
                <p className="mt-0.5 truncate text-[12px] text-[#64748B]">
                  {card.value}
                </p>
              </div>
            </div>
          );
        })}
      </section>

      {/* Uptime History Chart Card (Figma HM/chartBg: 1134px × 305px, radius 12px) */}
      <section className="rounded-[12px] border border-[#E5EAF2] bg-white p-5 shadow-[0_1px_8px_rgba(0,0,0,0.03)]">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-[14px] font-bold tracking-[-0.01em] text-[#1A2030]">
            Uptime History ({current.label})
          </h2>

          {/* Range toggle buttons (Figma Group 350: w 212px, h 28px, r 6px, border #D1D9E5) */}
          <div className="flex items-center gap-2" role="group" aria-label="Time range">
            {ranges.map((item) => {
              const isActive = item.id === range;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setRange(item.id)}
                  className={`inline-flex h-[28px] min-w-[64px] items-center justify-center rounded-[6px] px-3 text-[11px] font-medium transition-colors ${
                    isActive
                      ? "bg-[#3B6EF5] text-white"
                      : "border border-[#D1D9E5] bg-white text-[#64748B] hover:bg-[#F8F9FC] hover:text-[#1A2030]"
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>
        </div>

        <UptimeLineChart data={current} />
      </section>

      {/* Health Snapshot History Table */}
      <section className="overflow-hidden rounded-[12px] border border-[#E5EAF2] bg-white shadow-[0_1px_8px_rgba(0,0,0,0.03)]">
        <div className="px-5 py-4">
          <h2 className="text-[14px] font-bold tracking-[-0.01em] text-[#1A2030]">
            Health Snapshot History
          </h2>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-left">
            <thead>
              <tr className="border-y border-[#F1F5F9] bg-[#F8F9FC]">
                <th className="px-5 py-2.5 text-[11px] font-semibold text-[#94A3B8]">
                  Timestamp
                </th>
                <th className="px-5 py-2.5 text-[11px] font-semibold text-[#94A3B8]">
                  WP Version
                </th>
                <th className="px-5 py-2.5 text-[11px] font-semibold text-[#94A3B8]">
                  PHP Version
                </th>
                <th className="px-5 py-2.5 text-[11px] font-semibold text-[#94A3B8]">
                  Uptime
                </th>
                <th className="px-5 py-2.5 text-[11px] font-semibold text-[#94A3B8]">
                  DB Size
                </th>
                <th className="px-5 py-2.5 text-[11px] font-semibold text-[#94A3B8]">
                  Plugins
                </th>
                <th className="px-5 py-2.5 text-[11px] font-semibold text-[#94A3B8]">
                  Status
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#F1F5F9]">
              {SNAPSHOT_HISTORY.map((row) => (
                <tr key={row.id} className="hover:bg-[#F8FAFC]">
                  <td className="whitespace-nowrap px-5 py-3 text-[12px] text-[#64748B]">
                    {row.timestamp}
                  </td>
                  <td className="whitespace-nowrap px-5 py-3 text-[12px] font-semibold text-[#1A2030]">
                    {row.wpVersion}
                  </td>
                  <td className="whitespace-nowrap px-5 py-3 text-[12px] font-semibold text-[#1A2030]">
                    {row.phpVersion}
                  </td>
                  <td className="whitespace-nowrap px-5 py-3 text-[12px] font-medium text-[#1A2030]">
                    {row.uptime}
                  </td>
                  <td className="whitespace-nowrap px-5 py-3 text-[12px] font-medium text-[#1A2030]">
                    {row.dbSize}
                  </td>
                  <td className="whitespace-nowrap px-5 py-3 text-[12px] font-medium text-[#1A2030]">
                    {row.plugins}
                  </td>
                  <td className="whitespace-nowrap px-5 py-3 text-[11px] font-semibold">
                    <span
                      className={
                        row.status === "Healthy"
                          ? "text-[#16A34A]"
                          : "text-[#D97706]"
                      }
                    >
                      {row.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
