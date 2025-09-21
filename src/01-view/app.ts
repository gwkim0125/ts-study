import { UserDto } from "../02-domain/dto/user.dto";
import { AuthScreen } from "./screen/auth-screen";
import { MainScreen } from "./screen/main-screen";

export class App {
  private authScreen: AuthScreen;
  private mainScreen: MainScreen;
  private user: UserDto | null;

  public constructor(authScreen: AuthScreen, mainScreen: MainScreen) {
    this.authScreen = authScreen;
    this.mainScreen = mainScreen;
    this.user = null;
  }

  public run = async () => {
    let isSignInSuccess = false;
    while (true) {
      const authChoice = await this.authScreen.select();
      if (authChoice === "E") {
        this.user = await this.authScreen.signIn();
        if (this.user !== null) {
          isSignInSuccess = true;
        }
      } else if (authChoice === "R") {
        await this.authScreen.signUp();
      } else {
        console.log("잘못된 입력입니다.");
      }

      if (isSignInSuccess === true) {
        break;
      }
    }

    if (this.user === null) {
      console.log("심각한 오류로 인해서 프로그램을 종료합니다.");
      process.exit(0);
    }

    while (true) {
      const menuChoice = await this.mainScreen.select();
      if (menuChoice === "1") {
        await this.mainScreen.writeMessage(this.user.getEmail());
      } else if (menuChoice === "2") {
        await this.mainScreen.loadMessages(this.user.getEmail());
      } else {
        console.log("프로그램을 종료합니다.");
        process.exit(0);
      }
    }
  };
}
