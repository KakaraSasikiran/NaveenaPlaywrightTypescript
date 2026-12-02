import { Page } from "@playwright/test";

export class About{

    constructor(private page:Page){
        this.page = page
    }

    async clickAbout(){
        await this.page.getByRole("link",{name:"About",exact:true}).click()
    }
    async clickAnyMedicineByText(medicineName:string){
        await this.page.locator("article[class='product-card']").filter({
            hasText:medicineName
        }).filter({
            has:this.page.locator("div[class='product-foot']")
        }).first().click()
    }
}