import { Response } from "express";
import { CustomRequest } from "../types/custom";
import { AuthService } from "../services/AuthService";
import { STATUS_CODE } from "../constants/statusCode";

export class AuthController {
  constructor() {}
  private authService = new AuthService();

  async registerUser(req: CustomRequest<unknown>, res: Response) {
    await this.authService.registerUser(req.body);
    return res
      .status(STATUS_CODE.CREATED)
      .json({ message: "User registered successfully" });
  }

  async loginUser(req: CustomRequest<unknown>, res: Response) {
    const { token } = await this.authService.loginUser(req.body);
    return res.status(STATUS_CODE.OK).json({ token });
  }
}
