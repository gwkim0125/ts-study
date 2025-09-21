import { UserDto } from "./user.dto";

export class MessageDto {
  public content: string;
  public writer: UserDto;

  constructor(content: string, writer: UserDto) {
    this.content = content;
    this.writer = writer;
  }
}
