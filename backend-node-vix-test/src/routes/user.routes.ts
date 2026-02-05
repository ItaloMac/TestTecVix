import { Router } from "express";
import { UserController } from "../controllers/UserController";
import { API_VERSION, ROOT_PATH } from "../constants/basePathRoutes";
import { authUser } from "../auth/authUser";
import { isAdmin } from "../auth/isAdmin";
import { isManagerOrIsAdmin } from "../auth/isManagerOrIsAdmin";

export const USER_BASE_PATH = API_VERSION.V1 + ROOT_PATH.USER;

const userRoutes = Router();

export const makeUserController = () => {
  return new UserController();
};

const userController = makeUserController();

userRoutes.get(`${USER_BASE_PATH}/:idUser`, authUser, async (req, res) => {
  await userController.getById(req, res);
});

userRoutes.get(`${USER_BASE_PATH}`, authUser, async (req, res) => {
  await userController.listAll(req, res);
});

userRoutes.post(
  `${USER_BASE_PATH}`,
  authUser,
  isManagerOrIsAdmin,
  async (req, res) => {
    await userController.createNewUser(req, res);
  },
);

userRoutes.put(
  `${USER_BASE_PATH}/:idUser`,
  authUser,
  isManagerOrIsAdmin,
  async (req, res) => {
    await userController.updateUser(req, res);
  },
);

userRoutes.delete(
  `${USER_BASE_PATH}/:idUser`,
  authUser,
  isAdmin,
  async (req, res) => {
    await userController.deleteUser(req, res);
  },
);

export default userRoutes;
