// src/pages/auth/ForgotPasswordPage.jsx
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import AuthLayout from "../../components/layout/AuthLayout";
import Button from "../../components/ui/Button";
import Input, { LockIcon, MailIcon } from "../../components/ui/Input";

export default function ForgotPasswordPage() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    navigate("/reset-password");
  };

  return (
    <AuthLayout
      headline="Forgot Your Password? No Worries."
      subtitle="Enter your email and we'll send you a secure link to reset your password. Your account stays protected."
    >
      <div className="w-full max-w-[440px] rounded-[12px] border border-[#E5EAF2] bg-white px-7 py-8 shadow-[0_4px_24px_rgba(15,23,42,0.06)] sm:px-9 sm:py-9">
        <div className="flex flex-col items-center text-center">
          <span className="flex h-12 w-12 items-center justify-center rounded-full bg-[#F1F4F9] text-[#475569]">
            <LockIcon size={20} />
          </span>
          <h2 className="mt-4 text-[20px] font-bold tracking-[-0.02em] text-[#1A2030]">
            Reset your password
          </h2>
          <p className="mt-1 text-[12px] text-[#64748B]">
            We&apos;ll email you a link to reset it
          </p>
        </div>

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <Input
            id="email"
            name="email"
            type="email"
            label="Email Address"
            placeholder="you@example.com"
            autoComplete="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            icon={<MailIcon />}
          />

          <div className="pt-1">
            <Button type="submit" fullWidth>
              Send Reset Link
            </Button>
          </div>
        </form>

        <p className="mt-5 text-center text-[12px]">
          <Link
            to="/login"
            className="font-medium text-[#3B6EF5] hover:underline"
          >
            ← Back to Sign In
          </Link>
        </p>
      </div>
    </AuthLayout>
  );
}
