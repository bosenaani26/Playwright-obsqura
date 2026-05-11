import{test,expect} from '@playwright/test'

test('calendar picker',async({page})=>{
 await page.goto('https://selenium.qabible.in/date-picker.php')
 const dateinput = page.locator('#single-input-field')
 await dateinput.click()
 const targetyear=1992
 await expect(page.locator('.datepicker-dropdown')).toBeVisible()
 const switchbutton = page.locator('.datepicker-switch:visible')
 await switchbutton.click()
 await switchbutton.click()
 let attempts =10
 while(attempts--){
    //backward click
 const decadeText =await switchbutton.innerText()
 const startYear=parseInt(decadeText.split('-')[0].trim())
 if(targetyear>=startYear && targetyear<=startYear+9)
 break
 await page.locator('.prev:visible').click()
}
await page.locator('.year:visible').filter({hasText:'1997'}).click()
await page.locator('.month:visible').filter({hasText:'Feb'}).click()
await page.locator('.day:visible').filter({hasText:'10'}).click()
await page.locator('#button-one').click()
})