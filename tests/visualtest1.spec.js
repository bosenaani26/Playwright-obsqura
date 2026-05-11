import{test,expect} from '@playwright/test'
test('Dynamic visual testing in Playwright',async({page})=>{
  await page.goto('https://selenium.qabible.in/')
  await page.waitForLoadState('networkidle')
  await page.locator('.carousel.slide').evaluate((element)=>{
    element.style.display='none'
  }
)
await expect(page).toHaveScreenshot('obsqura.png',{threshold:0.02,maxDiffPixels:2400})
})