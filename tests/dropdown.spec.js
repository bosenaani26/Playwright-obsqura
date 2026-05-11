import{test,expect} from '@playwright/test'
//Dropdown
test('wait in Playwright',async({page})=>{
  await page.goto('https://webdriveruniversity.com/Dropdown-Checkboxes-RadioButtons/index.html')
  const dropdown1 = page.locator("//select[@id='dropdowm-menu-1']")
 // await dropdown1.selectOption({index:3})
 //await dropdown1.selectOption({value:'sql'})
 await dropdown1.selectOption({label:'C#'})
})

//checkbox
test('handling checkbox in Playwright',async({page})=>{
  await page.goto('https://webdriveruniversity.com/Dropdown-Checkboxes-RadioButtons/index.html')
  const checkbox1 = page.locator("//input[@value='option-4']")
  //await checkbox1.check()
   await checkbox1.uncheck()
   console.log(await checkbox1.isChecked())
})
//Radio button
test('handling radiobox in Playwright',async({page})=>{
  await page.goto('https://webdriveruniversity.com/Dropdown-Checkboxes-RadioButtons/index.html')
  const radiobtn1 = page.locator("//input[@value='orange']")
  await radiobtn1.click()
})