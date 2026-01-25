import { UserModel } from "../models/UserModel";
import { AppError } from "../errors/AppError";
import { ERROR_MESSAGE } from "../constants/erroMessages";
import { STATUS_CODE } from "../constants/statusCode";
import { hashPassword } from "../utils/password";
import { comparePassword } from "../utils/password";
import { genToken } from "../utils/jwt";
import { TLoginUser } from "../types/validations/Auth/loginUser";
import { TRegisterUser } from "../types/validations/Auth/registerUser";

export class AuthService {
  constructor() {}
  private userModel = new UserModel();

  async registerUser(data: TRegisterUser) {
    const hashedPassword = await hashPassword(data.password);
    data.password = hashedPassword;

    const existingUser = await this.userModel.getByEmail(data.email);
    if (existingUser) {
      throw new AppError(
        ERROR_MESSAGE.USER_EMAIL_ALREADY_EXISTS,
        STATUS_CODE.CONFLICT,
      );
    }

    const existingUserName = await this.userModel.getByUsername(data.username);

    if (existingUserName) {
      throw new AppError(
        ERROR_MESSAGE.USERNAME_ALREADY_EXISTS,
        STATUS_CODE.CONFLICT,
      );
    }
    await this.userModel.registerUser(data);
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

    if (!user.isActive) {
      throw new AppError(ERROR_MESSAGE.USER_NOT_ACTIVE, STATUS_CODE.FORBIDDEN);
    }

    const token = genToken({
      sub: user.idUser.toString(),
      role: user.role,
      idBrandMaster: user.idBrandMaster,
      isActive: user.isActive,
    });

    return {
      token,
      user: {
        idUser: user.idUser,
        username: user.username,
        email: user.email,
        role: user.role,
        isActive: user.isActive,
        idBrandMaster: user.idBrandMaster,
        profileImgUrl: user.profileImgUrl,
        createdAt: user.createdAt,
        updatedAt: user.updatedAt,
        deletedAt: user.deletedAt,
      },
    };
  }
}
