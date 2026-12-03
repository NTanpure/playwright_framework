
//Test file

import {test, expect} from "../Fixtures/testFixctures.js"

import { TITLES } from "../utils/constants";

// npx playwright test positiveLoginpage.spec.js --project=chromium --headed

// npx playwright test --project=chromium --headed --workers=1



test.describe("Login - Positive", ()=>{

    
    test("Login- Positive test case", async({loggedInPage})=>{
        
        await expect(TITLES.PRODUCTS).toBe("Products") 
                
    })    




})



 /* 
   loginpage = 
            {
                usernameInput = locator("#user-name")
                passwordInput = locator("#password")
                loginButton =locator("#login-button")

            }
    */