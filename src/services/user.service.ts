import { userRepository } from "../repositories/user.repository";
import { HttpError } from "../utils/http-error";
import { toUserDto } from "../utils/user.dto";

export const userService = {
  async getById(id: number) {
    const user = await userRepository.findById(id);
    if (!user) {
      throw new HttpError(404, "Пользователь не найден");
    }

    return toUserDto(user);
  },

  async getAll() {
    const users = await userRepository.findAll();
    return users.map(toUserDto);
  },

  async blockById(id: number) {
    const user = await userRepository.findById(id);
    if (!user) {
      throw new HttpError(404, "Пользователь не найден");
    }

    if (!user.isActive) {
      return toUserDto(user);
    }

    const blockedUser = await userRepository.setActiveStatus(id, false);
    return toUserDto(blockedUser);
  }
};
