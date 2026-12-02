import {expect, test} from '../fixture/fixtures'

test.describe("hello",()=>{
    test.beforeEach(async({page})=>{
        await page.goto("https://www.way2automation.com/MediShopWebApp/login.html")
    })
   
    test("hello",async({navenna})=>{
        await navenna.page.getByText("Browse the catalogue as a guest").click()
        await navenna.page.getByRole("link",{name:"Shop",exact:true}).click()
        await navenna.getAbout().clickAnyMedicineByText("Aspirin 75mg")
        await navenna.page.pause()
    })
})