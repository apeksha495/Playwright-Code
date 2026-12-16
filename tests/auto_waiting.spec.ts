import {test} from "@playwright/test"
//test.use({actionTimeout:7000})
test("auto wait",async({page})=>{
    await page.goto("https://www.saucedemo.com/")

    await page.locator('#user-name').fill("standard_user",{timeout:3000})

    //!yaha playwright check kar raha hai ki 'me' element page mai visible hai kya jab 3sec mai nahi mila to error throw kar diya
   //await page.locator('me').fill("standard_user",{timeout:3000})
    
       //!yaha bhi same kar raha hai
    await page.locator('#password').fill("secret_sauce")
    //await page.locator('rd').fill("secret_sauce")


    await page.locator('#login-button').click()
    //await page.locator('ton').click({3000})

})
