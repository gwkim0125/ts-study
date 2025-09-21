import { User } from "../02-domain/entity/user";
import { IUserRepo } from "../02-domain/service/interface/i.user.repo";
import { CsvManager } from "../common/csv-manager";

export class UserRepo implements IUserRepo {
  private csvManager: CsvManager;

  constructor(csvManager: CsvManager) {
    this.csvManager = csvManager;
  }

  findUserByEmail = (email: string) => {
    const rawUsers = this.csvManager.read("user.csv");
    for (let i = 0; i < rawUsers.length; i++) {
      const rawUser = rawUsers[i];
      const user = new User(rawUser[0], rawUser[1], rawUser[2]);
      if (user.email === email) {
        return user;
      }
    }

    return null;
  };
  createUser = (email: string, password: string, nickname: string) => {
    this.csvManager.write("user.csv", `${email},${password},${nickname}\n`);
    return true;
  };
}
