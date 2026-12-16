import {test} from "@playwright/test"
 test ("file upload",async({page})=>{
    await page.goto("https://testautomationpractice.blogspot.com/")

    //singlefile 
    await page.locator('#singleFileInput').setInputFiles("C:/Users/ACER/Desktop/tests/tests/files/Playwright - Introduction (1).txt")
    await page.getByRole('button',{name:"Upload Single File"}).click()

    //clear file
    await page.locator('#singleFileInput').setInputFiles([])

 })

  test("multiple file upload",async({page})=>{
    await page.goto("https://testautomationpractice.blogspot.com/")

    //multiplefile 
    await page.locator('#multipleFilesInput').setInputFiles(["C:/Users/ACER/Desktop/tests/tests/files/Playwright - Introduction (1).txt","C:/Users/ACER/Desktop/tests/tests/files/Wait Statements.txt"])
    await page.getByRole('button',{name:"Upload Multiple Files"}).click()

    //to clear the files
    await page.locator('#multipleFilesInput').setInputFiles([])
    await page.getByRole('button',{name:"Upload Multiple Files"}).click()

  })


  test.only("download",async({page})=>{
    await page.goto("https://demoapps.qspiders.com/ui/download?sublist=0")

    await page.locator('#writeArea').fill("hi everyone")
    let [page1]=await Promise.all([page.waitForEvent("download"),page.locator("#downloadButton").click()])
  })