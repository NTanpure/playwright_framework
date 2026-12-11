
//Test File

import {test, expect} from "../Fixtures/testFixctures.js"


// npx playwright test ProductPage.spec.js --project=chromium --headed

test.describe("Verify Products", ()=>{


       
    test("verify product page and Count", async({loggedInPage,productPage})=>{

        await productPage.verifyProductpage();
        const count = await  productPage.getProductCount()   //6
        await expect(count).toBe(6)

    })

    test("Add product and Check Count", async({loggedInPage,productPage})=>{

        await productPage.addproduct("Sauce Labs Backpack")
        let count = await productPage.getCartCount()  //"1"
        await expect(count).toBe("1",{timeout:10000});

    })

})


// Important Points