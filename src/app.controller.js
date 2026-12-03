import express from "express";
import { env } from "../config/env.service.js";

export const bootstrap = () => {
  const app = express();
  app.use(express.json());

  app.listen(env.PORT, () => {
    console.log(`Server is running on port ${env.PORT}`);
  });
};
