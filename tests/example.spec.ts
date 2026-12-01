import {test} from '../fixture/fixtures'

test("add_to_cart_functionality",async({navenna})=>{
    await navenna.page.goto("https://www.google.com")
    // await navenna.getStore().clickStore()
    await navenna.getAbout().clickAbout()
    await navenna.page.pause()
})