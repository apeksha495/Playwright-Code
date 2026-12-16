import{test} from "@playwright/test"

//Click
test.only("click",async({page})=>{
    await page.goto("https://demoapps.qspiders.com/ui/button?sublist=0")
    await page.getByRole('button',{name:"Yes"}).click()
})

//Right Click
test("right click",async({page})=>{
    await page.goto("")
    await page.getByRole()
})