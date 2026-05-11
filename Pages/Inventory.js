export class Inventory
{
    constructor(page)
    {
    this.page=page
    this.Saucelabbikelightaddcartbtn=page.locator('#add-to-cart-sauce-labs-bike-light')
    this.shoppingcarticon = page.locator('[data-test="shopping-cart-link"]')
    }
     async SaucelabbikelightAddtocart()
     { 
        await this.Saucelabbikelightaddcartbtn.click()
        return this
     }
    
      async gotocart()
     {  
        //await this.shoppingcarticon.waitFor({ state: 'visible' })
        await this.shoppingcarticon.click()
        return this
     }
}