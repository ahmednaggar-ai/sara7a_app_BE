import express from "express";
import { env } from "../config/env.service.js";
import { successResponse } from "./common/response/success.response.js";

export const bootstrap = () => {
  const app = express();
  app.use(express.json());

  app.get("/check-health", (req, res) => {
    successResponse(res, null, "Server is healthy", 200);
  });

  app.use((req, res) => {
    res.status(404).json({
      success: false,
      message: "Route not found",
    });
  });

  app.listen(env.PORT, () => {
    console.log(`Server is running on port ${env.PORT}`);
  });
};
