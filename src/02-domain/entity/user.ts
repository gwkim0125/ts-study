export class User {
  private _email: string;
  private _password: string;
  private _nickname: string;

  constructor(email: string, password: string, nickname: string) {
    this._email = email;
    this._password = password;
    this._nickname = nickname;
  }

  get nickname() {
    return this._nickname;
  }
  get email() {
    return this._email;
  }
  get password() {
    return this._password;
  }

  isPasswordMatch(password: string) {
    if (this.password === password) {
      return true;
    } else {
      return false;
    }
  }
}
