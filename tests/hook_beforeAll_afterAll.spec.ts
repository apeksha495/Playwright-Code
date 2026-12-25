import {test} from "@playwright/test"

let page:any;
test.beforeAll("login",async({browser})=>{
    page = await browser.newPage()
     await page.goto("https://www.saucedemo.com")

    await page.locator('#user-name').fill("standard_user")
    await page.locator('#password').fill("secret_sauce")
    await page.getByRole('button',{name:"Login"}).click()
})

test.afterAll("logout",async()=>{
    await page.locator('#react-burger-menu-btn').click()
    await page.locator('#logout_sidebar_link').click()
})


test("first scenerio",async()=>{
     //  await page.goto("https://www.saucedemo.com")

    // await page.locator('#user-name').fill("standard_user")
    // await page.locator('#password').fill("secret_sauce")
    // await page.getByRole('button',{name:"Login"}).click()

    await page.locator('#add-to-cart-sauce-labs-onesie').click()

     // await page.locator('#react-burger-menu-btn').click()
    // await page.locator('#logout_sidebar_link').click()
})


test("second scenerio",async()=>{
    //  await page.goto("https://www.saucedemo.com")

    // await page.locator('#user-name').fill("standard_user")
    // await page.locator('#password').fill("secret_sauce")
    // await page.getByRole('button',{name:"Login"}).click()

    await page.locator('#add-to-cart-sauce-labs-bike-light').click()

   
    // await page.locator('#react-burger-menu-btn').click()
    // await page.locator('#logout_sidebar_link').click()
})