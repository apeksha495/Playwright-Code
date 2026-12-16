import{test}from"@playwright/test"
test("single dropdown",async({page})=>{
    await page.goto("https://demoapps.qspiders.com/ui/dropdown?sublist=0")
    await page.locator('#select3').click()
   // await page.locator('#select3').selectOption("India")
    await page.locator('#select3').selectOption({index:7})
})

test("multiple dropdown",async({page})=>{
    await page.goto("https://demoapps.qspiders.com/ui/dropdown/multiSelect?sublist=1")
    await page.locator('#select-multiple-native').click()
    await page.locator('#select-multiple-native').selectOption(["Fjallraven - Foldsac...","Mens Casual Premium ..."])
    await page.locator('//button[text()="Add"]').click()

})

test("custom dropdown",async({page})=>{
    await page.goto("https://www.amazon.in/s?k=shoes&crid=3AMQJGKYMO2A4&sprefix=shoes%2Caps%2C427&ref=nb_sb_noss_2")
    await page.locator('//span[@id="a-autoid-0-announce"]').click()
    await page.locator('//a[@class="a-dropdown-link"]').first().waitFor()
    let option=await page.locator('//a[@class="a-dropdown-link"]').all()
    for(let value of option){
        let text:string|null=await value.textContent()
        if(typeof text === "string"){
            if(text.includes("Best Sellers")){
                await value.click()
            }
        }
    }
})

test.only("demoQA",async({page})=>{
    await page.goto("https://demoqa.com/select-menu")
    await page.locator('(//div[@class="css-1wy0on6"])[3]').click()
    
})