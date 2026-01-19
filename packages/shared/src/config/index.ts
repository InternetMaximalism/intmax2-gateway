import { cleanEnv, num, str } from "envalid";
import { version } from "../../package.json";
import { rpcUrls } from "./validator";

export const config = cleanEnv(process.env, {
  // app
  NODE_ENV: str({
    choices: ["development", "production", "test"],
    default: "development",
  }),
  PORT: num({ default: 8080 }),
  LOG_LEVEL: str({
    choices: ["fatal", "error", "warn", "info", "debug", "trace"],
    default: "debug",
  }),
  SERVICE_VERSION: str({ default: version }),
  ALLOWED_ORIGINS: str({
    default: "*",
    example: "http://localhost:3000,http://localhost:5173",
  }),
  RATE_LIMIT_WINDOW_MS: num({
    default: 10 * 60 * 1000, // 10 minutes
  }),
  RATE_LIMIT: num({ default: 1000 }),
  CORS_MAX_AGE: num({ default: 7200 }),
  X_API_KEY: str({
    default: "dummy",
    desc: "API key used for authentication. Required to bypass rate limiting.",
  }),
  // rpc
  L1_RPC_URLS: rpcUrls(),
  L2_RPC_URLS: rpcUrls(),
  // proxy
  PROXY_URL: str({
    default: "http://localhost:3000",
  }),
});

export const isProduction = config.NODE_ENV === "production";
