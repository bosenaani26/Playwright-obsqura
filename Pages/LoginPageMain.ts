import { Inventory } from "./Inventory"
import {Page, Locator} from '@playwright/test'   //type import


export class LoginPageMain
{
    page:Page
    username:Locator
    password:Locator
    loginbutton:Locator

    constructor(page:Page)
    {
    this.page=page
    this.username=page.locator('#user-name')
    this.password=page.locator('#password')
    this.loginbutton=page.locator('#login-button')
    }

    async goto(){
     await this.page.goto('https://www.saucedemo.com/')
     return this
     }
     async login(user:string,pass:string):Promise<Inventory>//async use promise
     {
        await this.username.fill(user)
        await this.password.fill(pass)
        await this.loginbutton.click()
        return new Inventory(this.page)
     }
}