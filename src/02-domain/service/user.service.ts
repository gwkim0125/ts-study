import { UserDto } from "../dto/user.dto";
import { IUserRepo } from "./interface/i.user.repo";

export class UserService {
  private userRepo: IUserRepo;

  constructor(userRepo: IUserRepo) {
    this.userRepo = userRepo;
  }

  signIn = (email: string, password: string) => {
    const user = this.userRepo.findUserByEmail(email);
    if (user === null) {
      return null;
    }
    if (user.isPasswordMatch(password) === false) {
      return null;
    }
    return new UserDto(user.email, user.nickname);
  };
  signUp = (email: string, password: string, nickname: string) => {
    const user = this.userRepo.findUserByEmail(email);
    if (user !== null) {
      return false;
    }

    return this.userRepo.createUser(email, password, nickname);
  };
}
