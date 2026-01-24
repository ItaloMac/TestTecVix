import { UserModel } from "../models/UserModel";
import { TUserCreated } from "../types/validations/User/createUser";
import { AppError } from "../errors/AppError";
import { ERROR_MESSAGE } from "../constants/erroMessages";
import { STATUS_CODE } from "../constants/statusCode";
import { hashPassword } from "../utils/password";
import { comparePassword } from "../utils/password";
import { genToken } from "../utils/jwt";
import { TLoginUser } from "../types/validations/Auth/loginUser";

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

  async loginUser(date: TLoginUser) {
    const user = await this.userModel.getByEmail(date.email);
    if (!user) {
      throw new AppError(
        ERROR_MESSAGE.INVALID_CREDENTIALS,
        STATUS_CODE.UNAUTHORIZED,
      );
    }

    const isPasswordValid = await comparePassword(date.password, user.password);

    if (!isPasswordValid) {
      throw new AppError(
        ERROR_MESSAGE.INVALID_CREDENTIALS,
        STATUS_CODE.UNAUTHORIZED,
      );
    }

    const token = genToken({
      sub: user.idUser.toString(),
      role: user.role,
      idBrandMaster: user.idBrandMaster,
    });

    return { token };
  }
}
