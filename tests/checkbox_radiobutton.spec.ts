import {test} from "@playwright/test"

//check
test ("chechbox",async({page})=>{
    await page.goto("https://demoapps.qspiders.com/ui/checkbox?sublist=0")
    await page.locator('#domain_b').check()
    await page.waitForTimeout(3000)
    await page.locator('#domain_b').uncheck()
     //await page.locator('#domain_b').check()
})


//radio
test.only("Radio",async({page})=>{
    await page.goto("https://demoapps.qspiders.com/ui/radio?sublist=0")
    await page.locator('#attended_a').check()
    //radio mai uncheck action work nahi hota
   // await page.locator('#attended_a').uncheck()
    
})