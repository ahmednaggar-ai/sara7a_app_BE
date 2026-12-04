import { userModel } from "../../database/model/user.model.js";

const getUsers = async () => {
  const users = await userModel.find();
  return users;
};

export { getUsers };
