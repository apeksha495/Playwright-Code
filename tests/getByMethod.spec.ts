import {test} from "@playwright/test"

test("label",async({page})=>{
    await page.goto("http://demoapps.qspiders.com/ui?scenario=1")
     
    //getByLabel
    await page.getByLabel('Name').fill("johon")
    await page.getByLabel('Email Id').fill("johon@123gmail.com")

    //getByPlaceholder
    await page.getByPlaceholder('Enter your name').fill("johon")

    //getByRole
    await page.getByRole('button',{name:"Register"}).click()

})

test('method1',async({page})=>{
    await page.goto("https://demoapps.qspiders.com/ui/image/linkImage?sublist=1")

    //getByaltText()
   // await page.getByAltText("broken image").first().click()
   //await page.getByAltText("broken image").nth(2).click()
  // await page.getByAltText("broken image").last().click()

  //getByTitle()
  await page.getByTitle("Men's Clothing").click()

})

test('method2',async({page})=>{
    await page.goto("https://demoapps.qspiders.com/ui/image/compareImage?sublist=2")

    //getByText()
    await page.getByText("Similar Images").click()
})

test.only('method3',async({page})=>{
    await page.goto("https://www.saucedemo.com/")

    //getByTestId()
    await page.getByTestId("username").fill("standard_user")
})


