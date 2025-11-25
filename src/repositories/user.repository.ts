import { create } from "domain";
import { User } from "../types/user.types";

let users: User[] = [
    { id: 'user1', username: 'john_doe', email: 'john@example.com', name: 'John Doe', age:30},
    { id: 'user2', username: 'jane_smith', email: 'jane@example.com', name: 'jane smith', age: 25}
];

export const UserRepository = {
    findAll: () => users,

    findByID: (id: string) =>
        users.find(u => u.id === id),
    
    findByEmail: (email: string) =>
        users.find(u => u.email === email),

    create: (user: User) => {
        users.push(user);
        return user;
    },

    update: (id: string, updated: Partial<User>) => {
        const index = users.findIndex(u => u.id == id);
        if (index === -1) return null;
        users[index] = { ...users[index], ...updated};
        return users[index];
    },

    delete: (id: string) => {
        const index = users.findIndex(u => u.id === id);
        if (index === -1) return false;
        users.splice(index, 1);
        return true;
    }
};