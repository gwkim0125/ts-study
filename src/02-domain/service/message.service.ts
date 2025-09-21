import { MessageDto } from "../dto/message.dto";
import { UserDto } from "../dto/user.dto";
import { IUserRepo } from "./interface/i.user.repo";
import { IMessageRepo } from "./interface/i.message.repo";

export class MessageService {
  private userRepo: IUserRepo;
  private messageRepo: IMessageRepo;

  constructor(userRepo: IUserRepo, messageRepo: IMessageRepo) {
    this.userRepo = userRepo;
    this.messageRepo = messageRepo;
  }

  loadMyMessages = (email: string) => {
    const user = this.userRepo.findUserByEmail(email);
    if (user === null) {
      return [];
    }

    const messageDtos: MessageDto[] = [];
    const messages = this.messageRepo.findAllMessages(email);
    for (let i = 0; i < messages.length; i++) {
      const writer = new UserDto(user.email, user.nickname);
      const dto = new MessageDto(messages[i].content, writer);
      messageDtos.push(dto);
    }
    return messageDtos;
  };

  writeMessage = (email: string, message: string) => {
    const user = this.userRepo.findUserByEmail(email);
    if (user === null) {
      return false;
    }

    this.messageRepo.createMessage(email, message);
    return true;
  };
}
