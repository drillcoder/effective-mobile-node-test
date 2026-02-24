import { NextFunction, Request, Response } from "express";
import { HttpError } from "../utils/http-error";

export const adminOnlyMiddleware = (
  req: Request,
  _res: Response,
  next: NextFunction
) => {
  if (req.user?.role !== "admin") {
    return next(new HttpError(403, "Доступ только для admin"));
  }

  return next();
};
