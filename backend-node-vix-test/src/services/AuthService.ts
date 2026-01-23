import { UserModel } from "../models/UserModel";
import { TUserCreated } from "../types/validations/User/createUser";
import { AppError } from "../errors/AppError";
import { ERROR_MESSAGE } from "../constants/erroMessages";
import { STATUS_CODE } from "../constants/statusCode";
import { hashPassword } from "../utils/password";

export class AuthService {
  constructor() {}
  private userModel = new UserModel();

  async registerUser(data: TUserCreated) {
    const hashedPassword = await hashPassword(data.password);
    data.password = hashedPassword;

    const existingUser = await this.userModel.getByEmail(data.email);
    if (existingUser) {
      throw new AppError(
        ERROR_MESSAGE.USER_EMAIL_ALREADY_EXISTS,
        STATUS_CODE.CONFLICT,
      );
    }
    await this.userModel.createNewUser(data);
  }
}
