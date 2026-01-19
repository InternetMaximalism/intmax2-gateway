import crypto from "crypto";

export const getSecureRandomString = (length = 16) => {
  return crypto.randomBytes(length).toString("hex");
};
