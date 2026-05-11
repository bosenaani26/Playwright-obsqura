import{test,expect} from '@playwright/test'//offical test runner pf playwright
test('Browser Context Playwright Test', async({browser})=>{  //test testcase,
const context = await browser.newContext() //to launch the browser
const page =await context.newPage()   //to display as a tab/page -new page
await page.goto("https://selenium.qabible.in/")  //url launch
})

test.only("Page playwright test",async({page})=>
{
await page.goto("https://selenium.qabible.in/")
const title = await page.title()
console.log("Page title is: ",title)
await expect(page).toHaveTitle("Obsqura Testing")
})
