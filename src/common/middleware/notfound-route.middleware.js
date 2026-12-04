import { notFoundResponse } from "../response/error.response.js";

export const notFoundRouteMiddleware = (req, res) => {
  return notFoundResponse("Route not found");
};
