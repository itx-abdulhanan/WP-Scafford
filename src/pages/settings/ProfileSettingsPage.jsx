// src/pages/settings/ProfileSettingsPage.jsx
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import DashboardLayout from "../../components/layout/DashboardLayout";
import Button from "../../components/ui/Button";
import { Alert } from "../../components/ui/Badge";

const INITIAL_SESSIONS = [
  {
    id: "sess-1",
    device: "Chrome on macOS — Lahore, PK",
    ip: "IP: 203.0.113.50",
    current: true,
    time: "Current session",
  },
  {
    id: "sess-2",
    device: "Safari on iPhone — Lahore, PK",
    ip: "IP: 203.0.113.52",
    current: false,
    time: "2 hours ago",
  },
  {
    id: "sess-3",
    device: "Firefox on Windows — Remote",
    ip: "IP: 10.0.0.45",
    current: false,
    time: "1 day ago",
  },
];

function ToggleSwitch({ checked, onChange, label }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      onClick={() => onChange(!checked)}
      className={`relative inline-flex h-[22px] w-[40px] shrink-0 items-center rounded-full transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#3B6EF5]/40 focus-visible:ring-offset-2 ${
        checked ? "bg-[#3B6EF5]" : "bg-[#CBD5E1]"
      }`}
    >
      <span
        className={`inline-block h-[16px] w-[16px] rounded-full bg-white shadow transition-transform ${
          checked ? "translate-x-[21px]" : "translate-x-[3px]"
        }`}
      />
    </button>
  );
}

export default function ProfileSettingsPage() {
  const navigate = useNavigate();

  const [fullName, setFullName] = useState("Muhammad Waleed");
  const [email, setEmail] = useState("waleedurahman@gmail.com");
  const [currentPassword, setCurrentPassword] = useState("••••••••••");
  const [newPassword, setNewPassword] = useState("••••••••••");
  const [confirmPassword, setConfirmPassword] = useState("••••••••••");

  const [prefs, setPrefs] = useState({
    criticalErrors: true,
    deploymentUpdates: true,
    selfHealing: true,
    weeklyReport: false,
  });

  const [sessions, setSessions] = useState(INITIAL_SESSIONS);
  const [statusMessage, setStatusMessage] = useState("");

  const initials = fullName
    .trim()
    .split(/\s+/)
    .map((n) => n[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  const showToast = (msg) => {
    setStatusMessage(msg);
    setTimeout(() => setStatusMessage(""), 2500);
  };

  const handleSaveProfile = (e) => {
    e.preventDefault();
    showToast("Personal information saved.");
  };

  const handleUpdatePassword = (e) => {
    e.preventDefault();
    showToast("Password updated successfully.");
  };

  const handleRevokeSession = (id) => {
    setSessions((prev) => prev.filter((s) => s.id !== id));
  };

  const notificationItems = [
    { key: "criticalErrors", label: "Email on critical errors" },
    { key: "deploymentUpdates", label: "Deployment status updates" },
    { key: "selfHealing", label: "Self-healing activity alerts" },
    { key: "weeklyReport", label: "Weekly usage report" },
  ];

  return (
    <DashboardLayout title="Account Settings">
      <div className="mx-auto w-full max-w-[1136px] space-y-5">
        {statusMessage && <Alert variant="success">{statusMessage}</Alert>}

        {/* Personal Information Card */}
        <form
          onSubmit={handleSaveProfile}
          className="rounded-[12px] border border-[#E5EAF2] bg-white p-5 shadow-[0_1px_8px_rgba(0,0,0,0.03)]"
        >
          <div className="flex items-center justify-between gap-3">
            <h2 className="text-[15px] font-bold tracking-[-0.01em] text-[#1A2030]">
              Personal Information
            </h2>
            <Button type="submit" className="h-[34px] rounded-[6px] px-5 text-[12px]">
              Save
            </Button>
          </div>

          <div className="mt-4 flex items-center gap-4">
            <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-[#3B6EF5] text-[18px] font-bold text-white">
              {initials || "MW"}
            </span>
            <button
              type="button"
              className="text-[11px] font-medium text-[#3B6EF5] hover:underline"
            >
              Change photo
            </button>
          </div>

          <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2">
            <div>
              <label
                htmlFor="profile-full-name"
                className="mb-1.5 block text-[11px] font-semibold text-[#1A2030]"
              >
                Full Name
              </label>
              <input
                id="profile-full-name"
                type="text"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                className="h-[38px] w-full rounded-[8px] border border-[#D1D9E5] bg-[#F9FAFB] px-3.5 text-[12px] text-[#1A2030] outline-none transition-colors focus:border-[#3B6EF5] focus:bg-white focus:ring-2 focus:ring-[#3B6EF5]/15"
              />
            </div>

            <div>
              <label
                htmlFor="profile-email"
                className="mb-1.5 block text-[11px] font-semibold text-[#1A2030]"
              >
                Email Address
              </label>
              <input
                id="profile-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="h-[38px] w-full rounded-[8px] border border-[#D1D9E5] bg-[#F9FAFB] px-3.5 text-[12px] text-[#1A2030] outline-none transition-colors focus:border-[#3B6EF5] focus:bg-white focus:ring-2 focus:ring-[#3B6EF5]/15"
              />
            </div>
          </div>
        </form>

        {/* Change Password Card (Figma Group 803: 1136px × 140px, border #D1D9E5) */}
        <form
          onSubmit={handleUpdatePassword}
          className="rounded-[12px] border border-[#E5EAF2] bg-white p-5 shadow-[0_1px_8px_rgba(0,0,0,0.03)]"
        >
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="text-[15px] font-bold tracking-[-0.01em] text-[#1A2030]">
              Change Password
            </h2>
            <Button
              type="submit"
              variant="outline"
              className="h-[34px] rounded-[6px] px-4 text-[11px]"
            >
              Update Password
            </Button>
          </div>

          <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-3">
            <div>
              <label
                htmlFor="current-password"
                className="mb-1.5 block text-[11px] font-semibold text-[#1A2030]"
              >
                Current Password
              </label>
              <input
                id="current-password"
                type="password"
                value={currentPassword}
                onChange={(e) => setCurrentPassword(e.target.value)}
                className="h-[38px] w-full rounded-[8px] border border-[#D1D9E5] bg-[#F9FAFB] px-3.5 text-[12px] text-[#1A2030] outline-none transition-colors focus:border-[#3B6EF5] focus:bg-white focus:ring-2 focus:ring-[#3B6EF5]/15"
              />
            </div>

            <div>
              <label
                htmlFor="new-password"
                className="mb-1.5 block text-[11px] font-semibold text-[#1A2030]"
              >
                New Password
              </label>
              <input
                id="new-password"
                type="password"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                className="h-[38px] w-full rounded-[8px] border border-[#D1D9E5] bg-[#F9FAFB] px-3.5 text-[12px] text-[#1A2030] outline-none transition-colors focus:border-[#3B6EF5] focus:bg-white focus:ring-2 focus:ring-[#3B6EF5]/15"
              />
            </div>

            <div>
              <label
                htmlFor="confirm-new-password"
                className="mb-1.5 block text-[11px] font-semibold text-[#1A2030]"
              >
                Confirm New Password
              </label>
              <input
                id="confirm-new-password"
                type="password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                className="h-[38px] w-full rounded-[8px] border border-[#D1D9E5] bg-[#F9FAFB] px-3.5 text-[12px] text-[#1A2030] outline-none transition-colors focus:border-[#3B6EF5] focus:bg-white focus:ring-2 focus:ring-[#3B6EF5]/15"
              />
            </div>
          </div>
        </form>

        {/* Two-Factor Authentication + Notification Preferences Grid */}
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
          {/* Two-Factor Authentication */}
          <section className="rounded-[12px] border border-[#E5EAF2] bg-white p-5 shadow-[0_1px_8px_rgba(0,0,0,0.03)]">
            <div className="flex items-center justify-between gap-3">
              <h2 className="text-[15px] font-bold tracking-[-0.01em] text-[#1A2030]">
                Two-Factor Authentication
              </h2>
              <Button
                type="button"
                variant="outline"
                onClick={() => navigate("/mfa-setup")}
                className="h-[32px] rounded-[6px] px-4 text-[11px]"
              >
                Manage
              </Button>
            </div>

            <div className="mt-3">
              <span className="inline-flex items-center gap-1.5 rounded-[5px] bg-[#EDFCF2] px-2.5 py-1 text-[11px] font-medium text-[#15803D]">
                <span
                  className="h-1.5 w-1.5 rounded-full bg-[#16A34A]"
                  aria-hidden="true"
                />
                Enabled
              </span>
            </div>

            <p className="mt-3 text-[11px] text-[#94A3B8]">
              Authenticator app configured. Last verified 2 hours ago.
            </p>
          </section>

          {/* Notification Preferences */}
          <section className="rounded-[12px] border border-[#E5EAF2] bg-white p-5 shadow-[0_1px_8px_rgba(0,0,0,0.03)]">
            <h2 className="text-[15px] font-bold tracking-[-0.01em] text-[#1A2030]">
              Notification Preferences
            </h2>

            <ul className="mt-3.5 space-y-3">
              {notificationItems.map((item) => (
                <li
                  key={item.key}
                  className="flex items-center justify-between gap-3"
                >
                  <span className="text-[12px] font-medium text-[#1A2030]">
                    {item.label}
                  </span>
                  <ToggleSwitch
                    checked={prefs[item.key]}
                    label={item.label}
                    onChange={(next) =>
                      setPrefs((prev) => ({ ...prev, [item.key]: next }))
                    }
                  />
                </li>
              ))}
            </ul>
          </section>
        </div>

        {/* Active Sessions Card */}
        <section className="rounded-[12px] border border-[#E5EAF2] bg-white p-5 shadow-[0_1px_8px_rgba(0,0,0,0.03)]">
          <h2 className="text-[15px] font-bold tracking-[-0.01em] text-[#1A2030]">
            Active Sessions
          </h2>

          <ul className="mt-3 divide-y divide-[#F1F5F9]">
            {sessions.map((session) => (
              <li
                key={session.id}
                className="flex flex-wrap items-center justify-between gap-3 py-3"
              >
                <div className="min-w-0">
                  <p className="text-[12px] font-semibold text-[#1A2030]">
                    {session.device}
                  </p>
                  <p className="text-[11px] text-[#94A3B8]">{session.ip}</p>
                </div>

                {session.current ? (
                  <span className="text-[11px] font-semibold text-[#16A34A]">
                    Current session
                  </span>
                ) : (
                  <div className="flex items-center gap-4">
                    <span className="text-[11px] text-[#94A3B8]">
                      {session.time}
                    </span>
                    <button
                      type="button"
                      onClick={() => handleRevokeSession(session.id)}
                      className="inline-flex h-[26px] items-center justify-center rounded-[5px] bg-[#FEF2F2] px-3 text-[11px] font-medium text-[#DC2626] transition-colors hover:bg-[#FEE2E2]"
                    >
                      Revoke
                    </button>
                  </div>
                )}
              </li>
            ))}
          </ul>
        </section>
      </div>
    </DashboardLayout>
  );
}
