// src/components/ui/Input.jsx
import { useState } from 'react';
export default function Input({
  id,
  name,
  label,
  labelAction,
  type = 'text',
  value,
  onChange,
  placeholder,
  error,
  icon,
  rightElement,
  disabled = false,
  inputMode,
  autoComplete,
  className = '',
  ...rest
}) {
  const errorId = error ? `${id}-error` : undefined;

  return (
    <div className={className}>
      {(label || labelAction) && (
        <div className="mb-1.5 flex items-center justify-between gap-2">
          {label && (
            <label htmlFor={id} className="block text-[12px] font-medium text-[#1A2030]">
              {label}
            </label>
          )}
          {labelAction}
        </div>
      )}

      <div
        className={`flex h-10 w-full items-center gap-2 rounded-[16px] border bg-[#F8F9FC] px-3 transition focus-within:border-[#3B6EF5] focus-within:ring-2 focus-within:ring-[#3B6EF5]/20 ${
          error ? 'border-red-400' : 'border-[#D1D9E5]'
        } ${disabled ? 'opacity-60' : ''}`}
      >
        {icon && <span className="shrink-0 text-slate-400">{icon}</span>}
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
          aria-invalid={Boolean(error)}
          aria-describedby={errorId}
          className="h-full min-w-0 flex-1 bg-transparent text-[13px] text-[#1A2030] outline-none placeholder:text-slate-400 disabled:cursor-not-allowed"
          {...rest}
        />
        {rightElement && <span className="shrink-0">{rightElement}</span>}
      </div>

      {error && (
        <p id={errorId} className="mt-1.5 text-[11px] text-red-600">
          {error}
        </p>
      )}
    </div>
  );
}

const iconBase = {
  fill: 'none',
  stroke: 'currentColor',
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  'aria-hidden': 'true',
};

export function MailIcon({ size = 16 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" {...iconBase} strokeWidth="1.8">
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="M3 7l9 6 9-6" />
    </svg>
  );
}

export function LockIcon({ size = 16 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" {...iconBase} strokeWidth="1.8">
      <rect x="4" y="11" width="16" height="9" rx="2" />
      <path d="M8 11V8a4 4 0 018 0v3" />
    </svg>
  );
}

export function UserIcon({ size = 16 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" {...iconBase} strokeWidth="1.8">
      <circle cx="12" cy="8" r="4" />
      <path d="M4 20c0-3.5 3.6-6 8-6s8 2.5 8 6" />
    </svg>
  );
}

export function ShieldIcon({ size = 16 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" {...iconBase} strokeWidth="1.8">
      <path d="M12 3l8 3v6c0 4.5-3.2 8-8 9-4.8-1-8-4.5-8-9V6l8-3z" />
      <path d="M9 12l2 2 4-4" />
    </svg>
  );
}

export function KeyIcon({ size = 16 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" {...iconBase} strokeWidth="1.8">
      <circle cx="8" cy="15" r="4" />
      <path d="M10.8 12.2L20 3M16 7l3 3M14 9l2 2" />
    </svg>
  );
}

export function CheckIcon({ size = 16 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" {...iconBase} strokeWidth="2.2">
      <path d="M5 13l4 4L19 7" />
    </svg>
  );
}

export function EyeIcon({ open, size = 16 }) {
  return open ? (
    <svg width={size} height={size} viewBox="0 0 24 24" {...iconBase} strokeWidth="1.8">
      <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7z" />
      <circle cx="12" cy="12" r="3" />
    </svg>
  ) : (
    <svg width={size} height={size} viewBox="0 0 24 24" {...iconBase} strokeWidth="1.8">
      <path d="M3 3l18 18" />
      <path d="M10.6 5.1A10.4 10.4 0 0112 5c6.5 0 10 7 10 7a17 17 0 01-3.2 4.1" />
      <path d="M6.6 6.6A17 17 0 002 12s3.5 7 10 7a10 10 0 004.4-1" />
      <path d="M9.9 9.9a3 3 0 004.2 4.2" />
    </svg>
  );
}

export default function Input({
  id,
  name,
  label,
  labelAction,
  type = 'text',
  value,
  onChange,
  placeholder,
  error,
  icon,
  rightElement,
  disabled = false,
  inputMode,
  autoComplete,
  className = '',
  ...rest
}) {
  const errorId = error ? `${id}-error` : undefined;

  return (
    <div className={className}>
      {(label || labelAction) && (
        <div className="mb-1.5 flex items-center justify-between gap-2">
          {label && (
            <label htmlFor={id} className="block text-[12px] font-medium text-[#1A2030]">
              {label}
            </label>
          )}
          {labelAction}
        </div>
      )}

      <div
        className={`flex h-10 w-full items-center gap-2 rounded-[16px] border bg-[#F8F9FC] px-3 transition focus-within:border-[#3B6EF5] focus-within:ring-2 focus-within:ring-[#3B6EF5]/20 ${
          error ? 'border-red-400' : 'border-[#D1D9E5]'
        } ${disabled ? 'opacity-60' : ''}`}
      >
        {icon && <span className="shrink-0 text-slate-400">{icon}</span>}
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
          aria-invalid={Boolean(error)}
          aria-describedby={errorId}
          className="h-full min-w-0 flex-1 bg-transparent text-[13px] text-[#1A2030] outline-none placeholder:text-slate-400 disabled:cursor-not-allowed"
          {...rest}
        />
        {rightElement && <span className="shrink-0">{rightElement}</span>}
      </div>

      {error && (
        <p id={errorId} className="mt-1.5 text-[11px] text-red-600">
          {error}
        </p>
      )}
    </div>
  );
}

export function PasswordInput({ label = 'Password', ...props }) {
  const [visible, setVisible] = useState(false);

  return (
    <Input
      {...props}
      label={label}
      type={visible ? 'text' : 'password'}
      placeholder={props.placeholder ?? '••••••••'}
      icon={<LockIcon />}
      rightElement={
        <button
          type="button"
          onClick={() => setVisible((prev) => !prev)}
          aria-label={`${visible ? 'Hide' : 'Show'} ${label.toLowerCase()}`}
          aria-pressed={visible}
          className="text-slate-400 transition hover:text-slate-600 focus:outline-none focus-visible:text-[#3B6EF5]"
        >
          <EyeIcon open={visible} />
        </button>
      }
    />
  );
}