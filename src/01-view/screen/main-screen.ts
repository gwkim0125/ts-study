import { MessageForm } from "../message/message-form";
import { MessageService } from "../../02-domain/service/message.service";
import { IOUtil } from "../util/io-util";
import { MessageDto } from "../../02-domain/dto/message.dto";

export class MainScreen {
  private messageService: MessageService;
  private messageForm: MessageForm;

  constructor(messageService: MessageService, messageForm: MessageForm) {
    this.messageService = messageService;
    this.messageForm = messageForm;
  }
  public select = async () => {
    return await IOUtil.input(
      "[1] 메세지 작성, [2] 메세지 불러오기, [3] 프로그램 종료하기: ",
    );
  };
  public writeMessage = async (email: string) => {
    const isFormCorrect = await this.messageForm.receiveInput();
    if (!isFormCorrect) {
      return;
    }

    const isSuccessWrite = this.messageService.writeMessage(
      email,
      this.messageForm.getMessage(),
    );

    if (isSuccessWrite) {
      console.log("Your Message is Successfully saved!");
    } else {
      console.log("Your Message is Not correct!");
    }

    return;
  };
  public loadMessages = async (email: string) => {
    const messages = this.messageService.loadMyMessages(email);
    for (let i = 0; i < messages.length; i++) {
      this.printMessage(messages[i]);
    }
  };
  public printMessage = (message: MessageDto) => {
    console.log(`작성자: ${message.writer.getNickname()}: ${message.content}`);
  };
}
