import { prisma } from "../database/client";
import { TUserCreated } from "../types/validations/User/createUser";
import { TQuery } from "../types/validations/Queries/queryListAll";
import { TUserUpdated } from "../types/validations/User/updateUser";
import { TRegisterUser } from "../types/validations/Auth/registerUser";

export class UserModel {
  async getBydId(idUser: string) {
    return prisma.user.findUnique({
      where: { idUser: idUser },
    });
  }

  async listAll(query: TQuery) {
    const limit = query.limit || 0;
    const skip = query.page ? query.page * limit : query.offset || 0;
    const orderBy =
      query.orderBy?.map(({ field, direction }) => ({
        [field]: direction,
      })) || [];

    const users = await prisma.user.findMany({
      where: {
        deletedAt: null,
        username: {
          contains: query.search,
        },
      },
      skip,
      take: limit || undefined,
      orderBy: orderBy.length
        ? orderBy
        : {
            updatedAt: "desc",
          },
    });

    return users;
  }

  async getByEmail(email: string) {
    return prisma.user.findFirst({
      where: { email, deletedAt: null },
    });
  }

  async getByUsername(username: string) {
    return prisma.user.findFirst({
      where: { username, deletedAt: null },
    });
  }

  async createNewUser(data: TUserCreated) {
    await prisma.user.create({ data });
  }

  async updateUser(idUser: string, data: TUserUpdated) {
    await prisma.user.update({
      where: { idUser },
      data: { ...data, updatedAt: new Date() },
    });
  }

  async deleteUser(idUser: string) {
    await prisma.user.update({
      where: { idUser },
      data: { updatedAt: new Date(), deletedAt: new Date() },
    });
  }

  async registerUser(data: TRegisterUser) {
    await prisma.user.create({ data });
  }

  async comparePassword(idUser: string, password: string) {
    const user = await prisma.user.findUnique({
      where: { idUser },
    });
    if (!user) {
      return false;
    }
    return user.password === password;
  }
}
