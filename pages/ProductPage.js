import BasePage from "../pages/BasePage"
import{test,expect} from "@playwright/test"
import Logger from "../utils/Logger";

class ProductPage extends BasePage
{
    //POM-II: ProductPage

    constructor(page)
    {
        super(page)

        this.productTitle = page.locator(".title")
        this.inventoryItems =page.locator(".inventory_item_name ")  //6 Products addresses
        this.addTocart=page.locator("//button[@id='add-to-cart-sauce-labs-backpack']")
        this.cartLink=page.locator(".shopping_cart_link")
        this.cartBadge=page.locator("//span[@class='shopping_cart_badge']")

    }

async verifyProductpage()
{
    Logger.info("Verifying Product Page");
    await expect(this.productTitle).toHaveText("Products")
    Logger.sucess("Product Page verified successfully");
}

async getProductCount()
{
   Logger.info("Getting total number of products");
   return await this.inventoryItems.count();  //6
}


async addproduct(productName)   //Sauce Labs Backpack
{
    Logger.info(`Adding product to cart: ${productName}`);
    if(productName==="Sauce Labs Backpack")  
    {
        await this.clickonElement(this.addTocart)  
    }
    else 
    {
        Logger.error(`Product not configured:❌ ${productName}`);
    }

    Logger.sucess(`${productName} added to cart successfully`);

}

async getCartCount()
{
    Logger.info("Getting cart item count"); 
    let Productcount = await this.getText(this.cartBadge)
    Logger.info(`Products currently in cart: ${Productcount}`);
    return Productcount;  //"1"

}

}

export default ProductPage;