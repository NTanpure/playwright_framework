
import {test as base, expect} from "@playwright/test"

import LoginPage from "../pages/LoginPage.js"
import ProductPage from "../pages/ProductPage.js"
import CartPage from "../pages/CartPage.js"


const test = base.extend({


    loginPage : async({page},use) =>{

        //Create object of LoginPage
        const login =new LoginPage(page)

        // Pass object into use method
        await use(login)

    },

    productPage : async({page},use) =>{

        //Create object of Product Page
        const product =new ProductPage(page)

        // Pass object into use method
        await use(product)

    },

    cartPage : async({page},use) =>{

        //Create object of cart Page
        const cart =new CartPage(page)

        // Pass object into use method
        await use(cart)

    },

    //works as before-each

    loggedInPage : async({page},use) =>{

        const loginPage= new LoginPage(page)
        await loginPage.EnterURL();
        await loginPage.login('standard_user','secret_sauce')

        await page.waitForURL("https://www.saucedemo.com/inventory.html")
        await use(page)

    }

})

                            
test.afterEach(async({page},testInfo) =>{


if(testInfo.status !== testInfo.expectedStatus)  
{

    console.log("Test failed")
    console.log("Taking Screenshot")
        
        //Take screenshot
    let Screenshots = await page.screenshot({fullPage:true})


    //Attach screenshot to Allure
    await testInfo.attach("Failed Test Screenshot", {body: Screenshots, contentType: "image/png"})

    console.log("Screenshot Attached to Allure")
}





})







export {test, expect}