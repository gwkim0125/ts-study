import { User } from "../../entity/user";

export interface IUserRepo {
  findUserByEmail(email: string): User | null;
  createUser(email: string, password: string, nickname: string): boolean;
}
