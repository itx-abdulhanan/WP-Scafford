// src/pages/auth/ResetPasswordPage.jsx
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import AuthLayout from "../../components/layout/AuthLayout";
import Button from "../../components/ui/Button";
import { Alert } from "../../components/ui/Badge";
import { PasswordInput } from "../../components/ui/Input";

export default function ResetPasswordPage() {
  const navigate = useNavigate();

  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    navigate("/login");
  };

  return (
    <AuthLayout
      headline="Set a New Password"
      subtitle="Choose a strong password to keep your WordPress sites secure."
    >
      <div className="w-full max-w-[440px] rounded-[12px] border border-[#E5EAF2] bg-white px-7 py-8 shadow-[0_4px_24px_rgba(15,23,42,0.06)] sm:px-9 sm:py-9">
        <Alert variant="success">Email verified. Set your new password.</Alert>

        <h2 className="mt-5 text-[20px] font-bold tracking-[-0.02em] text-[#1A2030]">
          Create new password
        </h2>
        <p className="mt-1 text-[12px] text-[#64748B]">
          Must be at least 8 characters
        </p>

        <form onSubmit={handleSubmit} className="mt-5 space-y-4">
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

          <div className="pt-1">
            <Button type="submit" fullWidth>
              Reset Password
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
