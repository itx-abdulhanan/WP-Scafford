// src/mock/authData.js
export const MOCK_DELAY_MS = 900;

export const mockUser = {
  id: "usr_001",
  fullName: "Demo User",
  email: "demo@example.com",
};

export const mockCredentials = {
  email: "demo@example.com",
  password: "password123",
};

export const mockMfa = {
  validTotpCode: "123456",
  validRecoveryCodes: ["A1B2-C3D4-E5F6", "G7H8-J9K1-L2M3"],
  qrCodeUrl:
    "data:image/svg+xml;utf8," +
    encodeURIComponent(
      '<svg xmlns="http://www.w3.org/2000/svg" width="108" height="108" viewBox="0 0 9 9" shape-rendering="crispEdges">' +
        '<rect width="9" height="9" fill="#fff"/>' +
        '<path fill="#1A2030" d="M0 0h3v3H0zM6 0h3v3H6zM0 6h3v3H0zM4 1h1v1H4zM4 4h2v1H4zM3 5h1v2H3zM6 5h1v1H6zM5 7h2v2H5zM8 6h1v1H8z"/>' +
        '<path fill="#fff" d="M1 1h1v1H1zM7 1h1v1H7zM1 7h1v1H1z"/>' +
        "</svg>",
    ),
  secret: "JBSWY3DPEHPK3PXPL4XTGCAZ",
  backupCodes: [
    "A1B2-C3D4-E5F6",
    "G7H8-J9K1-L2M3",
    "N4P5-Q6R7-S8T9",
    "U1V2-W3X4-Y5Z6",
    "B7C8-D9E1-F2G3",
    "H4J5-K6L7-M8N9",
    "P1Q2-R3S4-T5U6",
    "V7W8-X9Y1-Z2A3",
    "C4D5-E6F7-G8H9",
    "J1K2-L3M4-N5P6",
  ],
};

export const mockValidResetToken = "valid-reset-token";
