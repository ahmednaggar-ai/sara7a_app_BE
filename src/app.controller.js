import express from "express";
import { env } from "../config/env.service.js";
import { successResponse } from "./common/response/success.response.js";
import { notFoundRouteMiddleware } from "./common/middleware/notfound-route.middleware.js";
import { globalErrorHandler } from "./common/middleware/global.error.js";
import { databaseConnection } from "./database/connection.js";
import userRoute from "./module/user/user.route.js";

export const bootstrap = () => {
  const app = express();
  app.use(express.json());
  const version = "/api/v1";

  databaseConnection();

  app.get("/check-health", (req, res) => {
    return successResponse(res, null, "Server is healthy", 200);
  });

  app.use(`${version}/users`, userRoute);

  app.use(notFoundRouteMiddleware);
  app.use(globalErrorHandler);

  app.listen(env.PORT, () => {
    console.log(`Server is running on port ${env.PORT}`);
  });
};
