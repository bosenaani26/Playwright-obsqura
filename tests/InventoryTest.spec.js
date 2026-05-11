import{test,expect} from '@playwright/test'
import { LoginPage } from '../Pages/LoginPage'
import { Inventory } from '../Pages/Inventory'
test('Inventory',async({page})=>{
const inventory = new Inventory(page)
const loginpage =new LoginPage(page)
await loginpage.goto()
await loginpage.login('standard_user','secret_sauce')
await expect(page).toHaveURL(/inventory.html/)
await inventory.SaucelabbikelightAddtocart()
await inventory.gotocart()
})