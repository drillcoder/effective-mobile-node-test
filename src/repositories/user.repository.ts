import { Role, User } from "@prisma/client";
import { prisma } from "../config/prisma";

type CreateUserInput = {
  fullName: string;
  birthDate: Date;
  email: string;
  passwordHash: string;
  role: Role;
};

export const userRepository = {
  create(data: CreateUserInput): Promise<User> {
    return prisma.user.create({ data });
  },

  findByEmail(email: string): Promise<User | null> {
    return prisma.user.findUnique({ where: { email } });
  },

  findById(id: number): Promise<User | null> {
    return prisma.user.findUnique({ where: { id } });
  },

  findAll(): Promise<User[]> {
    return prisma.user.findMany({ orderBy: { createdAt: "desc" } });
  },

  setActiveStatus(id: number, isActive: boolean): Promise<User> {
    return prisma.user.update({ where: { id }, data: { isActive } });
  }
};
