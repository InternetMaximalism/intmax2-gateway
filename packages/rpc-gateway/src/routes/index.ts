import { BASE_PATH, healthRoute, metricsRoute } from "@intmax2-gateway/shared";
import { rpcRoute } from "./rpc.route";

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
    route: rpcRoute,
  },
];
