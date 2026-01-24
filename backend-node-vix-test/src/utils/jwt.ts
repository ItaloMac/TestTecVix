import jwt, { SignOptions, TokenExpiredError } from "jsonwebtoken";
import { AppError } from "../errors/AppError";
import { ERROR_MESSAGE } from "../constants/erroMessages";
import { STATUS_CODE } from "../constants/statusCode";

const secret = process.env.JWT_SECRET;

if (!secret) {
  throw new Error("JWT_SECRET não definido");
}
interface IPayload {
  sub: string;
  role: "admin" | "manager" | "member";
  idBrandMaster?: number | null;
  isActive?: boolean | null;
}

const expiresIn: SignOptions["expiresIn"] = "1h";

export const genToken = (payload: IPayload) => {
  return jwt.sign(payload, secret, {
    expiresIn,
  });
};

export const verifyToken = (token: string): IPayload => {
  try {
    return jwt.verify(token, secret) as IPayload;
  } catch (error) {
    if (error instanceof TokenExpiredError) {
      throw new AppError(ERROR_MESSAGE.CODE_EXPIRED, STATUS_CODE.UNAUTHORIZED);
    }

    throw new AppError(ERROR_MESSAGE.INVALID_TOKEN, STATUS_CODE.UNAUTHORIZED);
  }
};
