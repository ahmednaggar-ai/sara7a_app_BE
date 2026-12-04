import { Router } from "express";
import { successResponse } from "../../common/response/success.response.js";
import { getUserList } from "./user.controller.js";

const router = Router();

router.get("/", getUserList);

router.get("/:id", (req, res) => {
  const userId = req.params.id;
  return successResponse(
    res,
    null,
    `User route is working for user with ID: ${userId}`,
    200,
  );
});

export default router;
