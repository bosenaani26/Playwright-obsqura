import{test,expect} from '@playwright/test'
import { LoginPageMain } from '../Pages/LoginPageMain'
import validLoginData from '../Utils/testcredentials.json'
test('Login page using valid credentials',async({page})=>
{
const loginpage= new LoginPageMain(page)
await loginpage.goto()
//await loginpage.login('standard_user','secret_sauce')
const usernamevalue = validLoginData.username
const passwordvalue = validLoginData.password
await loginpage.login(usernamevalue,passwordvalue)
})