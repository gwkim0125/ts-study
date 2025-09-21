import { Message } from "../02-domain/entity/message";
import { IMessageRepo } from "../02-domain/service/interface/i.message.repo";
import { CsvManager } from "../common/csv-manager";

export class MessageRepository implements IMessageRepo {
  private csvManager: CsvManager;

  constructor(csvManager: CsvManager) {
    this.csvManager = csvManager;
  }

  findAllMessages(email: string): Message[] {
    const messages: Message[] = [];
    const rawMessages = this.csvManager.read("message.csv");
    for (let i = 0; i < rawMessages.length; i++) {
      const message = new Message(rawMessages[i][1], rawMessages[i][0]);
      if (message.userEmail === email) {
        messages.push(message);
      }
    }
    return messages;
  }
  createMessage = (email: string, message: string) => {
    this.csvManager.write("message.csv", `${email},${message}\n`);
    return true;
  };
}
