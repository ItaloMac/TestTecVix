import { UserModel } from "../models/UserModel";
import { TUserCreated } from "../types/validations/User/createUser";
import { AppError } from "../errors/AppError";
import { ERROR_MESSAGE } from "../constants/erroMessages";
import { STATUS_CODE } from "../constants/statusCode";
import { querySchema } from "../types/validations/Queries/queryListAll";
import { userUpdatedSchema } from "../types/validations/User/updateUser";
import { hashPassword } from "../utils/password";

export class UserService {
  constructor() {}
  private userModel = new UserModel();

  async getById(idUser: string) {
    return this.userModel.getBydId(idUser);
  }

  async listAll(query: unknown) {
    const validQuery = querySchema.parse(query);
    return this.userModel.listAll(validQuery);
  }

  async createNewUser(data: TUserCreated) {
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

  async updateUser(idUser: string, data: unknown) {
    const validData = userUpdatedSchema.parse(data);

    const oldUser = await this.getById(idUser);
    if (!oldUser) {
      throw new AppError(ERROR_MESSAGE.NOT_FOUND, STATUS_CODE.NOT_FOUND);
    }

    if (validData.email && validData.email !== oldUser.email) {
      const existingUser = await this.userModel.getByEmail(validData.email);
      if (existingUser) {
        throw new AppError(
          ERROR_MESSAGE.USER_EMAIL_ALREADY_EXISTS,
          STATUS_CODE.CONFLICT,
        );
      }
    }

    if (validData.password) {
      const hashedPassword = await hashPassword(validData.password);
      validData.password = hashedPassword;
    }
    await this.userModel.updateUser(idUser, validData);
  }

  async deleteUser(idUser: string) {
    const oldUser = await this.getById(idUser);
    if (!oldUser) {
      throw new AppError(ERROR_MESSAGE.NOT_FOUND, STATUS_CODE.NOT_FOUND);
    }
    const deletedUser = await this.userModel.deleteUser(idUser);
    return deletedUser;
  }
}
