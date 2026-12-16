import {test} from "@playwright/test"

//interacting methods
test("methods1",async({page})=>{
    await page.goto("https://demoapps.qspiders.com/ui?scenario=1")

    //textContents()
    let text:string|null=await page.locator('//section[text()="Image"]').textContent()
    console.log(text);

    //alltextContents()
    let text1:String[]=await page.locator('[class="poppins text-[14px]"]').allTextContents()
    console.log(text1);   
})

//verifying method
test.only("method2",async({page})=>{
    await page.goto("https://demoapps.qspiders.com/ui/checkbox?sublist=0")
    let result:boolean=await page.locator('#domain_a').isVisible()
    console.log(result);

   // await page.locator('#domain_a').check()
    let result1:boolean=await page.locator('#domain_a').isChecked()
    console.log(result1);
    

    
})