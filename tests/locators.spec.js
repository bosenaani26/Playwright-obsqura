import{test,expect} from '@playwright/test'
test('locators',async({page})=>{
    await page.goto('https://selenium.qabible.in/simple-form-demo.php')
    const msgBox =page.locator('#single-input-field')
    page.locator('.form-control')
    const button = page.locator("//button[@id='button one']")
    await msgBox.type("helloworld")
    await msgBox.fill("Welcome")
})


test.only('Special locator in playwright',async({page})=>{
 await page.goto('https://groceryapp.uniqassosiates.com/admin/login')
 const username  =page.locator("//input[@name='username']")
 await username.fill("admin")
 const password  =page.locator("//input[@name='password']")
 await password.fill("admin")
 const signin  =page.locator("//button[@type='submit']")
 await signin.click()

 await page.goto('https://groceryapp.uniqassosiates.com/admin/list-admin')
 //await page.getByRole('button',{name:'Active'}).nth(4).click()
 await page.getByText('Inactive').nth(0).click()

 //await page.getByText('Active').first().click()
//await page.getByText('Inactive').last().click()
})
