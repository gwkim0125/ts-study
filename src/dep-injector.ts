import { UserService } from "./02-domain/service/user.service";
import { SignInForm } from "./01-view/auth/sign-in-form";
import { SignUpForm } from "./01-view/auth/sign-up-form";
import { AuthScreen } from "./01-view/screen/auth-screen";
import { App } from "./01-view/app";
import { UserRepo } from "./03-repository/user.repo";
import { MainScreen } from "./01-view/screen/main-screen";
import { MessageService } from "./02-domain/service/message.service";
import { MessageForm } from "./01-view/message/message-form";
import { MessageRepository } from "./03-repository/message.repo";
import { CsvManager } from "./common/csv-manager";

export class DepInjector {
  public static inject = () => {
    const csvManager = new CsvManager();
    const userRepo = new UserRepo(csvManager);
    const messageRepo = new MessageRepository(csvManager);
    const userService = new UserService(userRepo);
    const messageService = new MessageService(userRepo, messageRepo);
    const signInForm = new SignInForm();
    const signUpForm = new SignUpForm();
    const messageForm = new MessageForm();
    const authScreen = new AuthScreen(userService, signInForm, signUpForm);
    const mainScreen = new MainScreen(messageService, messageForm);
    const app = new App(authScreen, mainScreen);
    return app;
  };
}
