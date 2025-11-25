import { UserRepository } from "../repositories/user.repository";
import { CreateUserDTO, UpdateUserDTO } from "../dtos/user.dto";

export const userService = {
    getAll: () => UserRepository.findAll(),

    getById: (id: string) => UserRepository.findByID(id),

    create: (dto: CreateUserDTO) => {
        if (UserRepository.findByID(dto.id)) return { error: 'User Id already exists'};
        if (UserRepository.findByEmail(dto.email)) return { error: 'Email already exists'};
        if (UserRepository.findAll().find(u => u.username === dto.username)) return { error: 'Username already exists' };
        const newUser = {
            id: dto.id,
            username: dto.username,
            email: dto.email,
            name: dto.name,
            age: dto.age || null
        };
return UserRepository.create(newUser);
  },

  update: (id: string, dto: UpdateUserDTO) => {
    const existing = UserRepository.findByID(id);
    if (!existing) return { error: 'User not found' };

    const emailTaken = UserRepository.findByEmail(dto.email);
    if (emailTaken && emailTaken.id !== id) return { error: 'Email already exists' };

    const usernameTaken = UserRepository.findAll().find(u => u.username === dto.username);
    if (usernameTaken && usernameTaken.id !== id) return { error: 'Username already exists' };

    return UserRepository.update(id, dto);
  },

  delete: (id: string) => {
    const success = UserRepository.delete(id);
    return success ? true : { error: 'User not found' };
  }
};