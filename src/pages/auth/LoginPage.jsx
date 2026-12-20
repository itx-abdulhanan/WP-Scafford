// src/pages/auth/LoginPage.jsx
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import AuthLayout from "../../components/layout/AuthLayout";
import Button from "../../components/ui/Button";
import Input, { MailIcon, PasswordInput } from "../../components/ui/Input";

const KPI_STATS = [
  { value: "43%", label: "Of the web runs on WordPress" },
  { value: "95%", label: "Command execution success rate" },
  { value: "<30s", label: "Command execution time" },
];

export default function LoginPage() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    navigate("/mfa");
  };

  return (
    <AuthLayout
      headline="Intelligent WordPress Automation Platform"
      subtitle="Manage multiple WordPress sites, generate custom plugins with AI, and auto-heal errors, all from one dashboard."
      stats={KPI_STATS}
    >
      <div className="w-full max-w-[440px] rounded-[12px] border border-[#E5EAF2] bg-white px-7 py-8 shadow-[0_4px_24px_rgba(15,23,42,0.06)] sm:px-9 sm:py-9">
        <h2 className="text-[20px] font-bold tracking-[-0.02em] text-[#1A2030]">
          Welcome back
        </h2>
        <p className="mt-1 text-[12px] text-[#64748B]">
          Sign in to your WP-Scaffold AI account
        </p>

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <Input
            id="email"
            name="email"
            type="email"
            label="Email Address"
            autoComplete="email"
            placeholder="you@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            icon={<MailIcon />}
          />

          <PasswordInput
            id="password"
            name="password"
            label="Password"
            autoComplete="current-password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            labelAction={
              <Link
                to="/forgot-password"
                className="text-[11px] font-medium text-[#3B6EF5] hover:underline"
              >
                Forgot password?
              </Link>
            }
          />

          <div className="pt-1">
            <Button type="submit" fullWidth>
              Sign In
            </Button>
          </div>
        </form>

        <div className="my-5 flex items-center gap-3" aria-hidden="true">
          <span className="h-px flex-1 bg-[#E5EAF2]" />
          <span className="text-[11px] text-[#94A3B8]">or</span>
          <span className="h-px flex-1 bg-[#E5EAF2]" />
        </div>

        <p className="text-center text-[12px] text-[#64748B]">
          Don&apos;t have an account?{" "}
          <Link
            to="/register"
            className="font-semibold text-[#3B6EF5] hover:underline"
          >
            Create one
          </Link>
        </p>
      </div>
    </AuthLayout>
  );
}
