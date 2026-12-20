// src/pages/auth/RegisterPage.jsx
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import AuthLayout from "../../components/layout/AuthLayout";
import Button from "../../components/ui/Button";
import Input, {
  MailIcon,
  PasswordInput,
  UserIcon,
} from "../../components/ui/Input";

const FEATURES = [
  "Connect unlimited sites (Agency plan)",
  "AI-powered code generation",
  "Automated error detection & self-healing",
  "Immutable audit trail for every action",
];

export default function RegisterPage() {
  const navigate = useNavigate();

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [agreed, setAgreed] = useState(true);

  const handleSubmit = (e) => {
    e.preventDefault();
    navigate("/mfa-setup");
  };

  return (
    <AuthLayout
      headline="Start Automating Your WordPress Workflow"
      subtitle="Create your account and connect your first WordPress site in under 2 minutes. No credit card required for the Free plan."
      features={FEATURES}
    >
      <div className="w-full max-w-[440px] rounded-[12px] border border-[#E5EAF2] bg-white px-7 py-8 shadow-[0_4px_24px_rgba(15,23,42,0.06)] sm:px-9 sm:py-8">
        <h2 className="text-[20px] font-bold tracking-[-0.02em] text-[#1A2030]">
          Create your account
        </h2>
        <p className="mt-1 text-[12px] text-[#64748B]">
          Get started with WP-Scaffold AI today
        </p>

        <form onSubmit={handleSubmit} className="mt-5 space-y-4">
          <Input
            id="fullName"
            name="fullName"
            type="text"
            label="Full Name"
            autoComplete="name"
            placeholder="Muhammad Waleed"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            icon={<UserIcon />}
          />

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

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <PasswordInput
              id="password"
              name="password"
              label="Password"
              autoComplete="new-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />

            <PasswordInput
              id="confirmPassword"
              name="confirmPassword"
              label="Confirm Password"
              autoComplete="new-password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
            />
          </div>

          <label className="flex cursor-pointer items-center gap-2 pt-0.5 text-[11px] text-[#64748B] select-none">
            <input
              type="checkbox"
              checked={agreed}
              onChange={(e) => setAgreed(e.target.checked)}
              className="h-3.5 w-3.5 rounded border-[#D1D9E5] accent-[#3B6EF5]"
            />
            <span>I agree to the Terms of Service and Privacy Policy</span>
          </label>

          <Button type="submit" fullWidth>
            Create Account
          </Button>
        </form>

        <p className="mt-5 text-center text-[12px] text-[#64748B]">
          Already have an account?{" "}
          <Link
            to="/login"
            className="font-semibold text-[#3B6EF5] hover:underline"
          >
            Sign in
          </Link>
        </p>
      </div>
    </AuthLayout>
  );
}
