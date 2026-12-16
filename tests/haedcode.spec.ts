import {test} from "@playwright/test"

test("flipkart",async({page})=>{
    await page.goto("https://www.flipkart.com/")
   await page.locator('//span[@role="button"]').click()
    await page.locator('(//input[@class="nw1UBF v1zwn26"])[1]').fill("samsung")
    await page.locator('//button[@type="submit"]').click()

    //hard code
    await page.waitForTimeout(5000)
    let product=await page.locator('//div[@class="RG5Slk"]').allTextContents()
    console.log(product);
    
    })