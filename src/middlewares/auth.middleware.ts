import { NextFunction, Request, Response } from "express";
import jwt from "jsonwebtoken";
import { env } from "../config/env";
import { userRepository } from "../repositories/user.repository";
import { HttpError } from "../utils/http-error";

type TokenPayload = {
  id: number;
  role: "admin" | "user";
  iat: number;
  exp: number;
};

export const authMiddleware = async (
  req: Request,
  _res: Response,
  next: NextFunction
) => {
  try {
    const authHeader = req.headers.authorization;
    if (!authHeader?.startsWith("Bearer ")) {
      throw new HttpError(401, "Требуется авторизация");
    }

    const token = authHeader.slice(7);
    const payload = jwt.verify(token, env.JWT_SECRET) as TokenPayload;
    const user = await userRepository.findById(payload.id);

    if (!user || !user.isActive) {
      throw new HttpError(401, "Пользователь не авторизован или заблокирован");
    }

    req.user = { id: user.id, role: user.role };
    next();
  } catch (error) {
    next(error);
  }
};
