import{test,expect} from '@playwright/test'//offical test runner pf playwright
test('visualtest Context Playwright Test', async({page})=>{ 
await page.goto('https://www.saucedemo.com/') 
await page.waitForLoadState('networkidle')
await expect(page).toHaveScreenshot('loginpage.png',{
    threshold:0.2,
    //0.2 means 20% difference
    maxDiffPixels: 7000
})

   
})