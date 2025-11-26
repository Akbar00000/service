import { Injectable } from '@nestjs/common';
import { User } from './user.entity';

@Injectable()
export class UserService {
  private users: User[] = [
    { id: 1, name: "Akbar", age: 15 }
  ];

  findAll() {
    return this.users;
  }

  create(data: Partial<User>) {
    const newUser = { id: Date.now(), ...data };
    this.users.push(newUser);
    return newUser;
  }

  update(id: number, data: Partial<User>) {
    const index = this.users.findIndex(u => u.id === id);
    this.users[index] = { ...this.users[index], ...data };
    return this.users[index];
  }

  remove(id: number) {
    this.users = this.users.filter(u => u.id !== id);
    return { success: true };
  }
}
