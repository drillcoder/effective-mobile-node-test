import { NextFunction, Request, Response } from "express";
import { AnyZodObject } from "zod";
import { HttpError } from "../utils/http-error";

export const validateBody =
  (schema: AnyZodObject) =>
  (req: Request, _res: Response, next: NextFunction) => {
    const result = schema.safeParse(req.body);
    if (!result.success) {
      return next(new HttpError(400, result.error.issues[0]?.message ?? "Некорректный запрос"));
    }

    req.body = result.data;
    return next();
  };
