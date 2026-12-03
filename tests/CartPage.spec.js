
//Test File

import {test,expect} from "../Fixtures/testFixctures.js"


// npx playwright test CartPage.spec.js --project=chromium --headed
// npx playwright test --project=chromium --headed


test.describe("Verify cart", ()=>{


    test("Verify cart Page", async({loggedInPage,cartPage})=>{

        await cartPage.verifyCartPage()

    })

    test("Add product and Check Count", async({loggedInPage,cartPage,productPage})=>{

        await productPage.addproduct("Sauce Labs Backpack")
        let count = await cartPage.getCartItemcount()  //"1"
        await expect(count).toBe("1")

    })

    test("Verify final Order", async({loggedInPage,cartPage,productPage})=>{

        await productPage.addproduct("Sauce Labs Backpack")
        await cartPage.checkout()
        await cartPage.checkoutInfo("Virat", "Kohli","400400")
        let Amount = await cartPage.verifyTotal()  //Total: $32.39
        await expect(Amount).toContain("$32.39")
        let Message = await cartPage.verifyOrder()  //Thank you for your order!
        await expect(Message).toContain("Thank you for your order!")

    })



})