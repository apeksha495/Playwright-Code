import {test} from "@playwright/test"

test("pagefixture",async({page})=>{
    await page.goto("https://www.flipkart.com/")
})


test("browserfixture",async({browser})=>{
    let context=await browser.newContext()
    let page=await context.newPage()
    await page.goto("https://www.flipkart.com/")
})

test.only("browserName",async({browser,browserName})=>{
    let context=await browser.newContext()
    let page=await context.newPage()
    await page.goto("https://www.flipkart.com/")
})