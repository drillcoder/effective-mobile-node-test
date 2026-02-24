import { NextFunction, Request, Response } from "express";
import { HttpError } from "../utils/http-error";
import { userService } from "../services/user.service";

const parseUserId = (value: string | string[]): number => {
  const raw = Array.isArray(value) ? value[0] : value;
  const id = Number(raw);
  if (!Number.isInteger(id) || id <= 0) {
    throw new HttpError(400, "Некорректный ID пользователя");
  }

  return id;
};

export const userController = {
  async getById(req: Request, res: Response, next: NextFunction) {
    try {
      const id = parseUserId(req.params.id);
      const isAdmin = req.user?.role === "admin";
      const isOwner = req.user?.id === id;

      if (!isAdmin && !isOwner) {
        throw new HttpError(403, "Можно получить только свой профиль");
      }

      const user = await userService.getById(id);
      res.status(200).json(user);
    } catch (error) {
      next(error);
    }
  },

  async getAll(_req: Request, res: Response, next: NextFunction) {
    try {
      const users = await userService.getAll();
      res.status(200).json(users);
    } catch (error) {
      next(error);
    }
  },

  async blockById(req: Request, res: Response, next: NextFunction) {
    try {
      const id = parseUserId(req.params.id);
      const isAdmin = req.user?.role === "admin";
      const isOwner = req.user?.id === id;

      if (!isAdmin && !isOwner) {
        throw new HttpError(403, "Можно блокировать только себя");
      }

      const user = await userService.blockById(id);
      res.status(200).json(user);
    } catch (error) {
      next(error);
    }
  }
};
