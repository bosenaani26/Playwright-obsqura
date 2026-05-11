import {getData} from '../Utils/ExcelReader.js'
import{test,expect} from '@playwright/test'
import {LoginPage} from '../Pages/LoginPage'

const credential=getData()

test('user login with valid credentials',async({page})=>{
for(const data of credential)
{

const loginpage =new LoginPage(page)
await loginpage.goto()
//await loginpage.login('standard_user','secret_sauce')
await loginpage.login(data.username,data.password)
//const inventorypage = await(await loginpage.goto()).login('standard_user','secret_sauce')
}
})


/*
test('user login with invalid credentials',async({page})=>{
const loginpage =new LoginPage(page)
//await loginpage.goto()
//await loginpage.login('standard_user','secret_sauce')
const inventorypage = await(await loginpage.goto()).login('standard_user','secret_sauce1')

})*/