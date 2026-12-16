import {chromium,test} from "@playwright/test"

//Task1
test.only("flipkart",async({page})=>{
    await page.goto("https://www.flipkart.com/")
    await page.locator('//span[@role="button"]').click()
    await page.locator('(//input[@class="nw1UBF v1zwn26"])[1]').fill("samsung")
    await page.locator('//button[@type="submit"]').click()
for(let i=0;i<=24;i++){
    let product=await page.locator(`(//div[@class="RG5Slk"])[${i+1}]`).textContent()
    let price=await page.locator(`(//div[@class="hZ3P6w DeU9vF"])[${i+1}]`).textContent()
    console.log(` ${product} => ${price}`);
    

}   
})





//Task2
test("Pro-Kabbadi",async({page})=>{

    let teamName:string="Telugu Titans"
    await page.goto("https://www.prokabaddi.com/teams")
    await page.locator(`//a[contains(.,"${teamName}")] | //div[contains(.,"${teamName}")]`).last().click()
})
