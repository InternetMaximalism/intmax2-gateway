import { BASE_PATH, healthRoute, metricsRoute } from "@intmax2-gateway/shared";
import { proxyRoute } from "./proxy.route";

export const routes = [
  {
    path: `/${BASE_PATH}/health`,
    route: healthRoute,
  },
  {
    path: `/${BASE_PATH}/metrics`,
    route: metricsRoute,
  },
  {
    path: `/`,
    route: proxyRoute,
  },
];
