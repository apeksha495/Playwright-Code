import {test} from "@playwright/test"


test("ifram",async({page})=>{
 await page.goto("https://demoapps.qspiders.com/ui/frames?sublist=0")   
 let frame1=await page.frameLocator('//iframe')
 await frame1.locator("#username").fill("Apeksha")
 await frame1.locator("#password").fill("Apeksha@123")

 let mainFrame=await page.mainFrame()
 await mainFrame.locator('')

})


test("nested ifram",async({page})=>{
    await page.goto("https://demoapps.qspiders.com/ui/frames/nested?sublist=1")
    let frame1=await page.frameLocator('(//iframe)[1])')
    let frame2=await page.frameLocator('(//div[@class="form_container"])[2]/child::iframe')
    await frame2.locator('#email').fill("apekshanatkar835@gmail.com")
    await frame2.locator('#password').fill("Apeksha@123")
    await frame2.locator('#confirm-password').fill("Apeksha@123")
})

