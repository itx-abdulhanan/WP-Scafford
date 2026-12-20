// src/api/authService.js
import client from "./client";

/** POST /auth/login -> { token, user } */
export async function login({ email, password }) {
  const { data } = await client.post("/auth/login", { email, password });
  return data;
}

/** POST /auth/mfa/verify -> { token, user } */
export async function verifyMfa({ code, isRecoveryCode }) {
  const { data } = await client.post("/auth/mfa/verify", {
    code,
    isRecoveryCode,
  });
  return data;
}

/** POST /auth/register -> { token, user } */
export async function register({ fullName, email, password }) {
  const { data } = await client.post("/auth/register", {
    fullName,
    email,
    password,
  });
  return data;
}

/** POST /auth/forgot-password -> { message } */
export async function forgotPassword({ email }) {
  const { data } = await client.post("/auth/forgot-password", { email });
  return data;
}

/** POST /auth/reset-password -> { message } */
export async function resetPassword({ token, password }) {
  const { data } = await client.post("/auth/reset-password", {
    token,
    password,
  });
  return data;
}

/**
 * setupMfa()         GET  /auth/mfa/setup     -> { qrCodeUrl, secret }
 * setupMfa({ code }) POST /auth/mfa/activate  -> { backupCodes }
 */
export async function setupMfa(payload) {
  if (payload?.code) {
    const { data } = await client.post("/auth/mfa/activate", {
      code: payload.code,
    });
    return data;
  }
  const { data } = await client.get("/auth/mfa/setup");
  return data;
}
