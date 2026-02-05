import { Request, Response, NextFunction } from "express";
import { AppError } from "../errors/AppError";
import { ERROR_MESSAGE } from "../constants/erroMessages";
import { STATUS_CODE } from "../constants/statusCode";

export const validateSignature = (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  const signature = req.headers["x-sign"] as string;
  const expectedSignature = process.env.SIGN_HASH;

  if (process.env.NODE_ENV === "development" && !expectedSignature) {
    return next();
  }

  if (!signature || signature !== expectedSignature) {
    throw new AppError(ERROR_MESSAGE.INVALID_SIGNATURE, STATUS_CODE.FORBIDDEN);
  }

  next();
};
