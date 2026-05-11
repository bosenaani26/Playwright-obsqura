import{test,expect} from '@playwright/test'
test.beforeEach('login in Playwright',async({page})=>{
  await page.goto('https://www.saucedemo.com/')
})

const validLoginData=require('../Utils/testcredentials.json') //data import
test('login in Playwright',async({page,context})=>{

  const usernamevalue = validLoginData.username
  const passwordvalue = validLoginData.password
   const username = page.locator("//input[@id='user-name']")
   await username.fill(usernamevalue)
     const password = page.locator("//input[@id='password']")
   await password.fill(passwordvalue)

/*
  const username = page.locator("//input[@id='user-name']")
  await username.fill("problem_user")
  const password = page.locator("//input[@id='password']")
  await password.fill("secret_sauce")
*/
  const submit1 = page.locator("//input[@name='login-button']")
  await submit1.click()

  await expect(page.locator("//span[@data-test='title']")).toHaveText('Products')
})

 test('multiple window in Playwright',async({page,context})=>{

  const username = page.locator("//input[@id='user-name']")
  await username.fill("problem_user")
  const password = page.locator("//input[@id='password']")
  await password.fill("secret_sauce1")

  const submit1 = page.locator("//input[@name='login-button']")
  await submit1.click()

  await expect(page.locator("//span[@data-test='title']")).toHaveText('password do not match')
})