import{test,expect} from '@playwright/test'
import { LoginPage } from '../Pages/LoginPage'
import { Inventory } from '../Pages/Inventory'
import { Checkout } from '../Pages/Checkout'
test('checkout',async({page})=>{
const loginpage =new LoginPage(page)
const inventory = new Inventory(page)
const checkout = new Checkout(page)
await loginpage.goto()
await loginpage.login('standard_user','secret_sauce')
await expect(page).toHaveURL(/inventory.html/)
await inventory.SaucelabbikelightAddtocart()
await inventory.gotocart()
await checkout.checkoutdetails('bosena','ani','111')
await expect(page.locator('.complete-header')).toHaveText('Thank you for your order!')
})