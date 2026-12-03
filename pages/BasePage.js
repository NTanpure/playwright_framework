import Logger from "../utils/Logger";

class BasePage
{
    constructor(page)
    {
        this.page = page;  //page
    }

// User defined reusable methods

async NavigateTo(path='/')  
{
    Logger.info(`Navigating to URL: ${path}`);
    await this.page.goto(path)
    Logger.sucess(`Successfully navigated to: ${path}`);
}

//Enter input values
async type(locator, text)
{
    Logger.info(`Entering text: ${text}`);
    await locator.waitFor({'state': 'visible'})
    await locator.fill(text)
    Logger.sucess(`Text entered successfully: ${text}`);
}

//Click on link/Buttons
async clickonElement(locator)  ////button[@id='add-to-cart-sauce-labs-backpack']
{
    Logger.info(`Clicking on element`);
    await locator.waitFor({'state': 'visible'})
    await locator.click()
    Logger.sucess("Element clicked successfully")
}

//to get text of Webpage
async getText(locator)  //("//span[@class='shopping_cart_badge']")
{
    Logger.info(`Getting text from element`);
    await locator.waitFor({'state': 'visible'})
    return await locator.textContent();  //Thank you for your order!
}

}

export default BasePage;