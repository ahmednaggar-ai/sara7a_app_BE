import { internalServerErrorResponse } from "../../common/response/error.response.js";
import { successResponse } from "../../common/response/success.response.js";
import { getUsers } from "./user.service.js";

const getUserList = async (req, res) => {
  try {
    const users = await getUsers();
    if (users.length === 0) {
      return successResponse(res, null, "No users found", 200);
    }
    return successResponse(res, users, "User list retrieved successfully", 200);
  } catch (error) {
    return internalServerErrorResponse("Internal server error");
  }
};

export { getUserList };
