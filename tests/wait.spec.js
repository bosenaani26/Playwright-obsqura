import{test,expect} from '@playwright/test'
test('wait in Playwright',async({page})=>{
    await page.goto('https://selenium.qabible.in/simple-form-demo.php')
    await page.waitForLoadState('networkidle')
    const msgBox = page.locator("//input[@id='single-input-field']")
    await msgBox.fill('testData')
})