// src/components/ui/Input.jsx
import { useState } from "react";
import {
  AtSign,
  Check,
  Eye,
  EyeOff,
  KeyRound,
  Lock,
  ShieldCheck,
  UserCircle2,
} from "lucide-react";

export function MailIcon({ size = 16 }) {
  return <AtSign size={size} strokeWidth={1.75} aria-hidden="true" />;
}

export function LockIcon({ size = 16 }) {
  return <Lock size={size} strokeWidth={1.75} aria-hidden="true" />;
}

export function UserIcon({ size = 16 }) {
  return <UserCircle2 size={size} strokeWidth={1.75} aria-hidden="true" />;
}

export function ShieldIcon({ size = 16 }) {
  return <ShieldCheck size={size} strokeWidth={1.75} aria-hidden="true" />;
}

export function KeyIcon({ size = 16 }) {
  return <KeyRound size={size} strokeWidth={1.75} aria-hidden="true" />;
}

export function CheckIcon({ size = 16 }) {
  return <Check size={size} strokeWidth={2.2} aria-hidden="true" />;
}

export function EyeIcon({ open, size = 16 }) {
  return open ? (
    <Eye size={size} strokeWidth={1.75} aria-hidden="true" />
  ) : (
    <EyeOff size={size} strokeWidth={1.75} aria-hidden="true" />
  );
}

export default function Input({
  id,
  name,
  label,
  labelAction,
  type = "text",
  value,
  onChange,
  placeholder,
  icon,
  rightElement,
  disabled = false,
  inputMode,
  autoComplete,
  className = "",
  ...rest
}) {
  return (
    <div className={className}>
      {(label || labelAction) && (
        <div className="mb-1.5 flex items-center justify-between gap-2">
          {label && (
            <label
              htmlFor={id}
              className="block text-[12px] font-medium text-[#1A2030]"
            >
              {label}
            </label>
          )}
          {labelAction}
        </div>
      )}

      <div
        className={`flex h-[40px] w-full items-center gap-2.5 rounded-[8px] border border-[#D1D9E5] bg-[#F9FAFB] px-3 transition-colors focus-within:border-[#3B6EF5] focus-within:bg-white focus-within:ring-2 focus-within:ring-[#3B6EF5]/15 ${
          disabled ? "opacity-60" : ""
        }`}
      >
        {icon && <span className="shrink-0 text-[#94A3B8]">{icon}</span>}
        <input
          id={id}
          name={name}
          type={type}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          disabled={disabled}
          inputMode={inputMode}
          autoComplete={autoComplete}
          className="h-full min-w-0 flex-1 bg-transparent text-[13px] text-[#1A2030] outline-none placeholder:text-[#94A3B8] disabled:cursor-not-allowed"
          {...rest}
        />
        {rightElement && <span className="shrink-0">{rightElement}</span>}
      </div>
    </div>
  );
}

export function PasswordInput({
  label = "Password",
  placeholder = "••••••••",
  ...props
}) {
  const [visible, setVisible] = useState(false);

  return (
    <Input
      {...props}
      label={label}
      type={visible ? "text" : "password"}
      placeholder={placeholder}
      icon={<LockIcon />}
      rightElement={
        <button
          type="button"
          onClick={() => setVisible((prev) => !prev)}
          aria-label={`${visible ? "Hide" : "Show"} ${label.toLowerCase()}`}
          aria-pressed={visible}
          className="flex items-center justify-center text-[#94A3B8] transition-colors hover:text-[#475569] focus:outline-none focus-visible:text-[#3B6EF5]"
        >
          <EyeIcon open={visible} />
        </button>
      }
    />
  );
}
