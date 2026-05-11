import{test,expect} from '@playwright/test'
test.only('Alert in Playwright',async({page})=>{
  await page.goto('https://selenium.qabible.in/javascript-alert.php')
  page.on('dialog',async dialog =>{
    expect(dialog.message()).toBe('I am a Javascript alert box!')
    await dialog.accept();
})

const clickmebtn = page.locator("//button[@class='btn btn-success']")
await clickmebtn.click()

})