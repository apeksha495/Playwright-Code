import {test} from "@playwright/test"

test("alert",async({page})=>{
    await page.goto("https://testautomationpractice.blogspot.com/")
    

    page.on("dialog",async(dialog)=>{
        await dialog.dismiss()
    })
    await page.locator('#alertBtn').click()
    await page.locator('#confirmBtn').click()
    await page.locator('#promptBtn').click()
})


test.only("alert1",async({page})=>{
    await page.goto("https://testautomationpractice.blogspot.com/")

page.once("dialog",async(dialog)=>{
    await dialog.accept()
})
   await page.locator('#alertBtn').click()

   page.once("dialog",async(dialog)=>{
    await dialog.dismiss()
   })
    await page.locator('#confirmBtn').click()

    page.once("dialog",async(dialog)=>{
    await dialog.accept("johon")
   })
    await page.locator('#promptBtn').click()

})