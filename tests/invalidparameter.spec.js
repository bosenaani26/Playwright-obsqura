import{test,expect} from '@playwright/test'
const dataset = require('../Utils/parameterisedtest.json')
test.beforeEach('login in Playwright',async({page})=>{
  await page.goto('https://www.saucedemo.com/')
})
for(const data of dataset){
test(`invalid in Playwright ${data.username} ${data.password}`,async({page,context})=>{
  const username = page.locator("//input[@id='user-name']")
  await username.fill(data.username)
  const password = page.locator("//input[@id='password']")
  await password.fill(data.password)
  const submit1 = page.locator("//input[@name='login-button']")
  await submit1.click()
  //await expect(page.locator("//span[@data-test='title']")).toHaveText('password do not match')
})
}