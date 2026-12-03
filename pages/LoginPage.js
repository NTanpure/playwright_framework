
import BasePage from "./BasePage";
import {ROUTES} from "../utils/constants"
import Logger from "../utils/Logger";

class Loginpage extends BasePage
{
    // POM-I: Loginpage
    constructor(page)  //page
    {
        super(page)  //page

        this.usernameInput = page.locator("#user-name")
        this.passwordInput = page.locator("#password")
        this.loginButton =page.locator("#login-button")
    }

async EnterURL()
{
    Logger.info("Opening SauceDemo Login Page");
    await this.NavigateTo(ROUTES.LOGIN)  //   '/'
    Logger.sucess("Login Page opened successfully");
}

async login(username, password)    //"standard_user","secret_sauce"
{
    Logger.info(`Attempting login with username: ${username}`);
    await this.type(this.usernameInput, username)  
    await this.type(this.passwordInput,password)  
    await this.clickonElement(this.loginButton)
    Logger.sucess("Entered User and Password sucessfully")
}

}

export default Loginpage;
