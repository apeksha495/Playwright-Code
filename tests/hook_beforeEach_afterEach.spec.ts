import {test} from "@playwright/test"

test.beforeEach("login",async({page})=>{
     await page.goto("https://www.saucedemo.com")

    await page.locator('#user-name').fill("standard_user")
    await page.locator('#password').fill("secret_sauce")
    await page.getByRole('button',{name:"Login"}).click()
})

test.afterEach("logout",async({page})=>{
    await page.locator('#react-burger-menu-btn').click()
    await page.locator('#logout_sidebar_link').click()
})


test("first scenerio",async({page})=>{
     //  await page.goto("https://www.saucedemo.com")

    // await page.locator('#user-name').fill("standard_user")
    // await page.locator('#password').fill("secret_sauce")
    // await page.getByRole('button',{name:"Login"}).click()

    await page.locator('#add-to-cart-sauce-labs-onesie').click()

     // await page.locator('#react-burger-menu-btn').click()
    // await page.locator('#logout_sidebar_link').click()
})


test("second scenerio",async({page})=>{
    //  await page.goto("https://www.saucedemo.com")

    // await page.locator('#user-name').fill("standard_user")
    // await page.locator('#password').fill("secret_sauce")
    // await page.getByRole('button',{name:"Login"}).click()

    await page.locator('#add-to-cart-sauce-labs-bike-light').click()

   
    // await page.locator('#react-burger-menu-btn').click()
    // await page.locator('#logout_sidebar_link').click()
})