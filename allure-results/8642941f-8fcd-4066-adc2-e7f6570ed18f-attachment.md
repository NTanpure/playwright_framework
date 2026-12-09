# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: ProductPage.spec.js >> Verify Products >> verify product page and Count
- Location: tests\ProductPage.spec.js:13:9

# Error details

```
Test timeout of 30000ms exceeded while setting up "loggedInPage".
```

```
Test timeout of 30000ms exceeded while running "afterEach" hook.
```

# Page snapshot

```yaml
- generic [ref=e3]:
  - generic [ref=e4]: Swag Labs
  - main [ref=e5]:
    - form "Login" [ref=e9]:
      - textbox "Username" [ref=e11]
      - textbox "Password" [ref=e13]
      - button "Login" [ref=e15] [cursor=pointer]
    - generic [ref=e17]:
      - generic [ref=e18]:
        - heading "Accepted usernames are:" [level=4] [ref=e19]
        - text: standard_userlocked_out_userproblem_userperformance_glitch_usererror_uservisual_user
      - generic [ref=e20]:
        - heading "Password for all users:" [level=4] [ref=e21]
        - text: secret_sauce
```

# Test source

```ts
  1  | 
  2  | import {test as base, expect} from "@playwright/test"
  3  | 
  4  | import LoginPage from "../pages/LoginPage.js"
  5  | import ProductPage from "../pages/ProductPage.js"
  6  | import CartPage from "../pages/CartPage.js"
  7  | 
  8  | 
  9  | const test = base.extend({
  10 | 
  11 | 
  12 |     loginPage : async({page},use) =>{
  13 | 
  14 |         //Create object of LoginPage
  15 |         const login =new LoginPage(page)
  16 | 
  17 |         // Pass object into use method
  18 |         await use(login)
  19 | 
  20 |     },
  21 | 
  22 |     productPage : async({page},use) =>{
  23 | 
  24 |         //Create object of Product Page
  25 |         const product =new ProductPage(page)
  26 | 
  27 |         // Pass object into use method
  28 |         await use(product)
  29 | 
  30 |     },
  31 | 
  32 |     cartPage : async({page},use) =>{
  33 | 
  34 |         //Create object of cart Page
  35 |         const cart =new CartPage(page)
  36 | 
  37 |         // Pass object into use method
  38 |         await use(cart)
  39 | 
  40 |     },
  41 | 
  42 |     //works as before-each
  43 | 
  44 |     loggedInPage : async({page},use) =>{
  45 | 
  46 |         const loginPage= new LoginPage(page)
  47 |         await loginPage.EnterURL();
  48 |         await loginPage.login('standard_user','secret_sauce')
  49 | 
  50 |         await page.waitForURL("https://www.saucedemo.com/inventory.html")
  51 |         await use(page)
  52 | 
  53 |     }
  54 | 
  55 | })
  56 | 
  57 |                             
> 58 | test.afterEach(async({page},testInfo) =>{
     |      ^ Test timeout of 30000ms exceeded while running "afterEach" hook.
  59 | 
  60 | 
  61 | if(testInfo.status !== testInfo.expectedStatus)  
  62 | {
  63 | 
  64 |     console.log("Test failed")
  65 |     console.log("Taking Screenshot")
  66 |         
  67 |         //Take screenshot
  68 |     let Screenshots = await page.screenshot({fullPage:true})
  69 | 
  70 | 
  71 |     //Attach screenshot to Allure
  72 |     await testInfo.attach("Failed Test Screenshot", {body: Screenshots, contentType: "image/png"})
  73 | 
  74 |     console.log("Screenshot Attached to Allure")
  75 | }
  76 | 
  77 | 
  78 | 
  79 | 
  80 | 
  81 | })
  82 | 
  83 | 
  84 | 
  85 | 
  86 | 
  87 | 
  88 | 
  89 | export {test, expect}
```