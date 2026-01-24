import { Router } from "express";
import { AuthController } from "../controllers/AuthController";
import { API_VERSION, ROOT_PATH } from "../constants/basePathRoutes";

export const USER_BASE_PATH = API_VERSION.V1 + ROOT_PATH.AUTH;

const authRoutes = Router();

export const makeAuthController = () => {
  return new AuthController();
};

const authController = makeAuthController();

authRoutes.post(`${USER_BASE_PATH}/register`, async (req, res) => {
  await authController.registerUser(req, res);
});

authRoutes.post(`${USER_BASE_PATH}/login`, async (req, res) => {
  await authController.loginUser(req, res);
});

export default authRoutes;
