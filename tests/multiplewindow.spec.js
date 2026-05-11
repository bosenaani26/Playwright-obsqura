import{test,expect} from '@playwright/test'
test('multiple window in Playwright',async({page,context})=>{
  await page.goto('https://demo.guru99.com/popup.php')
  const popup = context.waitForEvent('page')
  const clickbtn1 = page.locator("//a[text()='Click Here']")
  await clickbtn1.click()

  const newpopup = await popup
  await newpopup.waitForLoadState()
  const email = newpopup.locator("//input[@name='emailid']")
  await email.fill("test@gmail.com")

  const submit1 = newpopup.locator("//input[@value='Submit']")
  await submit1.click()

})