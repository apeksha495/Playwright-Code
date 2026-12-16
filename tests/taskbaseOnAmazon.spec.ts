import {test} from "@playwright/test"
test("search shoes",async({page})=>{
    await page.goto("https://www.amazon.in/")
    await page.locator('(//input[@type="text"])').fill("shoes")

    //by using this also we can print the suggestion in console

     //let result=await page.locator('(//div[@class="s-suggestion-container"])').allTextContents()
    //console.log(result);
    
    //wait for text
    await page.locator('//div[@class="s-suggestion-container"]',{hasText:"shoes for men casual"}).waitFor()
    let result=await page.locator('//div[@class="s-suggestion-container"]').allTextContents()
    console.log(result);
    


})