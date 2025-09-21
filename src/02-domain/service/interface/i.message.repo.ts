import { Message } from "../../entity/message";

export interface IMessageRepo {
  findAllMessages(email: string): Message[];
  createMessage(email: string, message: string): boolean;
}
