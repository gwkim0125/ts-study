export class Message {
  private _content: string;
  private _userEmail: string;

  constructor(content: string, userEmail: string) {
    this._content = content;
    this._userEmail = userEmail;
  }

  get content() {
    return this._content;
  }
  get userEmail() {
    return this._userEmail;
  }
}
