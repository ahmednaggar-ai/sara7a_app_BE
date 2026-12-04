import mongoose from "mongoose";
import { env } from "../../config/env.service.js";

export const databaseConnection = () => {
  mongoose
    .connect(env.DATABASE_URL)
    .then(() => {
      console.log("Database connected successfully");
    })
    .catch((err) => {
      console.log("Database connection failed", err);
    });
};
