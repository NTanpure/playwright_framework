
import BasePage from "../pages/BasePage"
import {test,expect} from "@playwright/test"
import Logger from "../utils/Logger"

class CartPage extends BasePage
{
    //POM-III: CartPage
    constructor(page)
    {
        super(page)

        this.cartContainer=page.locator("#shopping_cart_container")
        this.pageTitle =page.locator('.title');
        this.cartItems = page.locator('.cart_quantity');
        this.checkoutButton = page.locator("#checkout")
        this.continueShoppingButton =page.getByRole('button', {name: 'Continue Shopping'});
        this.firstName=page.locator("#first-name")
        this.lastname=page.locator("#last-name")
        this.postal=page.locator("#postal-code")
        this.continueButton= page.locator("#continue")
        this.total=page.locator(".summary_total_label")
        this.finishButton=page.locator("#finish")
        this.ordermessage=page.locator("//h2[text()='Thank you for your order!']")

    }


async verifyCartPage()
{
    Logger.info("Opening Cart Page");
    await this.clickonElement(this.cartContainer)
    await expect(this.pageTitle).toHaveText("Your Cart")
    Logger.sucess("Cart Page verified successfully");
}

async getCartItemcount()
{
    Logger.info("Opening Cart to get item count");
    await this.clickonElement(this.cartContainer)
    let itemcount = await this.getText(this.cartItems)  //"1"
    Logger.info(`Cart item count: ${itemcount}`);
    return itemcount;
}

async checkout()
{
    Logger.info("Starting checkout process");
    await this.clickonElement(this.cartContainer)
    await this.clickonElement(this.checkoutButton)
    Logger.sucess("Checkout page opened successfully");
}


async checkoutInfo(FirstName, LastName,PostalCode)
{
    Logger.info(`Entering checkout information for: ${FirstName} ${LastName} ${PostalCode}`);
    await this.type(this.firstName,FirstName)
    await this.type(this.lastname,LastName)
    await this.type(this.postal,PostalCode)
    await this.clickonElement(this.continueButton)
    Logger.sucess("Checkout information submitted successfully");

}

async verifyTotal()
{
    Logger.info("Getting final order total");
    let TotalAmount =await this.getText(this.total)  //Total: $32.39
    Logger.info(`Final order total: ${TotalAmount}`);
    return TotalAmount;
}

async verifyOrder()
{
    Logger.info("Completing the order");
    await this.clickonElement(this.finishButton)
    let message =  await this.getText(this.ordermessage)  //Thank you for your order!
    Logger.sucess(`Order completed successfully: ${message}`);
    return message;
}

}

export default CartPage;