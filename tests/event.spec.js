import{test,expect} from '@playwright/test'

test('Mousehover in Playwright',async({page})=>{
  await page.goto('https://selenium.qabible.in/')
  const othermenu = page.locator("//a[@id='others']")
  othermenu.hover()

  


})