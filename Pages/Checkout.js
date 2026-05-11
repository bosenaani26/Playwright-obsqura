export class Checkout
{

    constructor(page)
    {
    this.page=page
    this.checkoutbtn=page.locator('#checkout')
    this.firstname=page.locator('#first-name')
    this.lastname=page.locator('#last-name')
    this.postalcode=page.locator('#postal-code')
    this.continuebtn=page.locator('#continue')
    this.finishbtn=page.locator('#finish')
    }

     async checkoutdetails(fname,lname,postal)
     {
        await this.checkoutbtn.click()
        await this.firstname.fill(fname)
        await this.lastname.fill(lname)
        await this.postalcode.fill(postal)
        await this.continuebtn.click()
        await this.finishbtn.click()
     }
}