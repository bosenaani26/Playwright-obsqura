import{test,expect} from '@playwright/test'
test.beforeEach('login in Playwright',async({page})=>{
  await page.goto('https://www.saucedemo.com/')
})

test('@smoke login_valid_credentials',async({page,context})=>{
const username = page.locator("//input[@id='user-name']")
  await username.fill("problem_user")
  const password = page.locator("//input[@id='password']")
  await password.fill("secret_sauce")
  const submit1 = page.locator("//input[@id='login-button']")
  await submit1.click()
})

test('@smoke login_valid_username and invalid_password',async({page,context})=>{
const username = page.locator("//input[@id='user-name']")
  await username.fill("problem_user")
  const password = page.locator("//input[@id='password']")
  await password.fill("secret_sauce1")
  const submit1 = page.locator("//input[@id='login-button']")
  await submit1.click()
})

test('login_invalid_username and valid_password',async({page,context})=>{
const username = page.locator("//input[@id='user-name']")
  await username.fill("problem_user1")
  const password = page.locator("//input[@id='password']")
  await password.fill("secret_sauce")
  const submit1 = page.locator("//input[@id='login-button']")
  await submit1.click()
})

test('login_invalid_username and invalid_password',async({page,context})=>{
const username = page.locator("//input[@id='user-name']")
  await username.fill("problem_user1")
  const password = page.locator("//input[@id='password']")
  await password.fill("secret_sauce1")
  const submit1 = page.locator("//input[@id='login-button']")
  await submit1.click()
})