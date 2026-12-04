import { successResponse } from "../../common/response/success.response.js";

const signup = (req, res) => {
  return successResponse(res, null, "Signup route is working", 200);
};

const login = (req, res) => {
  return successResponse(res, null, "Login route is working", 200);
};

export { signup, login };
