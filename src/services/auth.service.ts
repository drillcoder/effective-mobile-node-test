import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { Role } from "@prisma/client";
import { env } from "../config/env";
import { userRepository } from "../repositories/user.repository";
import { HttpError } from "../utils/http-error";
import { toUserDto } from "../utils/user.dto";

type RegisterInput = {
  fullName: string;
  birthDate: string;
  email: string;
  password: string;
  role: Role;
};

type LoginInput = {
  email: string;
  password: string;
};

const signToken = (id: number, role: Role) =>
  jwt.sign({ id, role }, env.JWT_SECRET, { expiresIn: "24h" });

export const authService = {
  async register(input: RegisterInput) {
    const existingUser = await userRepository.findByEmail(input.email);
    if (existingUser) {
      throw new HttpError(409, "Пользователь с таким email уже существует");
    }

    const passwordHash = await bcrypt.hash(input.password, 10);
    const user = await userRepository.create({
      fullName: input.fullName,
      birthDate: new Date(input.birthDate),
      email: input.email,
      passwordHash,
      role: input.role
    });

    return {
      token: signToken(user.id, user.role),
      user: toUserDto(user)
    };
  },

  async login(input: LoginInput) {
    const user = await userRepository.findByEmail(input.email);
    if (!user) {
      throw new HttpError(401, "Неверный email или пароль");
    }

    if (!user.isActive) {
      throw new HttpError(403, "Пользователь заблокирован");
    }

    const isValidPassword = await bcrypt.compare(input.password, user.passwordHash);
    if (!isValidPassword) {
      throw new HttpError(401, "Неверный email или пароль");
    }

    return {
      token: signToken(user.id, user.role),
      user: toUserDto(user)
    };
  }
};
