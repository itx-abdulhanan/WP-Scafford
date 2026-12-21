// src/pages/sites/siteDetail/SettingsTab.jsx
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Plus, X } from "lucide-react";
import Button from "../../../components/ui/Button";

const INITIAL_TOKEN = "scaf_xk9f2m...7hd4 (expires Jun 16, 2026)";
const INITIAL_IPS = ["192.168.1.100", "192.168.1.100", "192.168.1.100"];

export default function SettingsTab() {
  const navigate = useNavigate();

  const [token, setToken] = useState(INITIAL_TOKEN);
  const [ips, setIps] = useState(
    INITIAL_IPS.map((ip, index) => ({ id: `ip-${index}`, address: ip })),
  );
  const [newIp, setNewIp] = useState("");

  const handleRotateToken = () => {
    const suffix = Math.random().toString(36).slice(2, 6);
    setToken(`scaf_${suffix}9m...4kp2 (expires Jun 17, 2026)`);
  };

  const handleAddIp = (e) => {
    e.preventDefault();
    const trimmed = newIp.trim();
    if (!trimmed) return;
    setIps((prev) => [...prev, { id: `ip-${Date.now()}`, address: trimmed }]);
    setNewIp("");
  };

  const handleRemoveIp = (id) => {
    setIps((prev) => prev.filter((item) => item.id !== id));
  };

  const handleDisconnect = () => {
    navigate("/sites");
  };

  return (
    <div className="mx-auto w-full max-w-[1136px] space-y-5">
      {/* API Token Management Card (Figma Group 439: inner 1096px, radius 8px, border #D1D9E5) */}
      <section className="rounded-[12px] border border-[#E5EAF2] bg-white p-5 shadow-[0_1px_8px_rgba(0,0,0,0.03)]">
        <h2 className="text-[15px] font-bold tracking-[-0.01em] text-[#1A2030]">
          API Token Management
        </h2>
        <p className="mt-0.5 text-[12px] text-[#64748B]">
          Manage the bridge plugin authentication token for this site
        </p>

        <div className="mt-4">
          <label
            htmlFor="current-api-token"
            className="mb-1.5 block text-[11px] font-semibold text-[#1A2030]"
          >
            Current Token
          </label>

          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <input
              id="current-api-token"
              type="text"
              readOnly
              value={token}
              className="h-[40px] flex-1 rounded-[8px] border border-[#D1D9E5] bg-white px-3.5 font-mono text-[12px] text-[#94A3B8] outline-none"
            />
            <Button
              type="button"
              onClick={handleRotateToken}
              className="h-[40px] shrink-0 px-5"
            >
              Rotate Token
            </Button>
          </div>

          <p className="mt-2 text-[10px] text-[#94A3B8]">
            Tokens auto-rotate every 24 hours. Manual rotation invalidates the
            current token immediately.
          </p>
        </div>
      </section>

      {/* IP Whitelist Card */}
      <section className="rounded-[12px] border border-[#E5EAF2] bg-white p-5 shadow-[0_1px_8px_rgba(0,0,0,0.03)]">
        <h2 className="text-[15px] font-bold tracking-[-0.01em] text-[#1A2030]">
          IP Whitelist
        </h2>
        <p className="mt-0.5 text-[12px] text-[#64748B]">
          Only allow connections from these IP addresses
        </p>

        <ul className="mt-4 space-y-2.5">
          {ips.map((item) => (
            <li
              key={item.id}
              className="flex h-[42px] items-center justify-between gap-3 rounded-[8px] bg-[#F8F9FC] px-4"
            >
              <span className="font-mono text-[12px] font-medium text-[#1A2030]">
                {item.address}
              </span>
              <button
                type="button"
                onClick={() => handleRemoveIp(item.id)}
                aria-label={`Remove ${item.address}`}
                className="flex h-6 w-6 items-center justify-center rounded text-[#E54747] transition-colors hover:bg-[#FEECEC]"
              >
                <X className="h-4 w-4" strokeWidth={2} />
              </button>
            </li>
          ))}
        </ul>

        <form
          onSubmit={handleAddIp}
          className="mt-3.5 flex flex-col gap-3 sm:flex-row sm:items-center"
        >
          <input
            type="text"
            value={newIp}
            onChange={(e) => setNewIp(e.target.value)}
            placeholder="Enter IP address..."
            aria-label="Enter IP address"
            className="h-[40px] flex-1 rounded-[8px] border border-[#D1D9E5] bg-white px-3.5 text-[12px] text-[#1A2030] outline-none placeholder:text-[#94A3B8] focus:border-[#3B6EF5] focus:ring-2 focus:ring-[#3B6EF5]/15"
          />
          <Button type="submit" className="h-[40px] shrink-0 px-5">
            <Plus className="h-3.5 w-3.5" strokeWidth={2.5} aria-hidden="true" />
            <span>Add IP</span>
          </Button>
        </form>
      </section>

      {/* Danger Zone Card */}
      <section className="flex flex-wrap items-center justify-between gap-4 rounded-[12px] border border-[#E54747]/70 bg-[#FEF2F2]/60 p-5">
        <div className="min-w-0 max-w-[380px]">
          <h2 className="text-[15px] font-bold tracking-[-0.01em] text-[#E54747]">
            Danger Zone
          </h2>
          <p className="mt-1 text-[12px] leading-relaxed text-[#64748B]">
            Disconnecting this site will revoke the API token and remove all
            associated deployment history from the dashboard.
          </p>
        </div>

        <button
          type="button"
          onClick={handleDisconnect}
          className="inline-flex h-[40px] shrink-0 items-center justify-center rounded-[8px] bg-[#E54747] px-5 text-[12px] font-semibold text-white transition-colors hover:bg-[#DC2626] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E54747]/40 focus-visible:ring-offset-2"
        >
          Disconnect Site
        </button>
      </section>
    </div>
  );
}
