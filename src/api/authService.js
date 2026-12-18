// src/api/authService.js
import client from "./client";
import {
  MOCK_DELAY_MS,
  mockCredentials,
  mockMfa,
  mockUser,
  mockValidResetToken,
} from "../mock/authData";

// Flip to false when the real API is ready. Endpoints below are the handoff contract.
const USE_MOCK = true;

const wait = (ms = MOCK_DELAY_MS) =>
  new Promise((resolve) => setTimeout(resolve, ms));

function fail(message, status = 400) {
  const error = new Error(message);
  error.response = { status, data: { message } };
  return error;
}

/** POST /auth/login  ->  { token, user } */
export async function login({ email, password }) {
  if (!USE_MOCK) {
    const { data } = await client.post("/auth/login", { email, password });
    return data;
  }
  await wait();
  if (
    email.toLowerCase() === mockCredentials.email &&
    password === mockCredentials.password
  ) {
    return { token: "mock-token", user: mockUser };
  }
  throw fail("Invalid email or password. Please try again.", 401);
}

/** POST /auth/mfa/verify  ->  { token, user } */
export async function verifyMfa({ code, isRecoveryCode }) {
  if (!USE_MOCK) {
    const { data } = await client.post("/auth/mfa/verify", {
      code,
      isRecoveryCode,
    });
    return data;
  }
  await wait();
  const isValid = isRecoveryCode
    ? mockMfa.validRecoveryCodes.includes(code.trim().toUpperCase())
    : code === mockMfa.validTotpCode;
  if (!isValid) {
    throw fail(
      isRecoveryCode
        ? "Invalid recovery code."
        : "Invalid authentication code.",
      401,
    );
  }
  return { token: "mock-token", user: mockUser };
}

/** POST /auth/register  ->  { token, user } */
export async function register({ fullName, email, password }) {
  if (!USE_MOCK) {
    const { data } = await client.post("/auth/register", {
      fullName,
      email,
      password,
    });
    return data;
  }
  await wait();
  if (email.toLowerCase() === mockCredentials.email) {
    throw fail("An account with this email already exists.", 409);
  }
  return { token: "mock-token", user: { ...mockUser, fullName, email } };
}

/** POST /auth/forgot-password  ->  { message } */
export async function forgotPassword({ email }) {
  if (!USE_MOCK) {
    const { data } = await client.post("/auth/forgot-password", { email });
    return data;
  }
  await wait();
  return {
    message: `If an account exists for ${email}, a reset link has been sent.`,
  };
}

/** POST /auth/reset-password  ->  { message } */
export async function resetPassword({ token, password }) {
  if (!USE_MOCK) {
    const { data } = await client.post("/auth/reset-password", {
      token,
      password,
    });
    return data;
  }
  await wait();
  if (token !== mockValidResetToken || !password) {
    throw fail(
      "This reset link is invalid or has expired. Please request a new one.",
      400,
    );
  }
  return { message: "Password updated successfully." };
}

/**
 * setupMfa()             GET  /auth/mfa/setup     ->  { qrCodeUrl, secret }
 * setupMfa({ code })     POST /auth/mfa/activate  ->  { backupCodes }
 */
export async function setupMfa(payload) {
  if (!USE_MOCK) {
    if (payload?.code) {
      const { data } = await client.post("/auth/mfa/activate", {
        code: payload.code,
      });
      return data;
    }
    const { data } = await client.get("/auth/mfa/setup");
    return data;
  }
  await wait();
  if (payload?.code) {
    if (payload.code !== mockMfa.validTotpCode) {
      throw fail("Invalid authentication code.", 401);
    }
    return { backupCodes: mockMfa.backupCodes };
  }
  return { qrCodeUrl: mockMfa.qrCodeUrl, secret: mockMfa.secret };
}
