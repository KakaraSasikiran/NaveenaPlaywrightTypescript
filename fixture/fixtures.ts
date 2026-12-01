import {test as Base,Page} from '@playwright/test'
import { About } from '../pages/About';
import { Naveena } from '../pages/Navenna';

type myfixtures={
    navenna:Naveena    
}

export const test = Base.extend<myfixtures>({
    navenna:async({page},use)=>{
        await use(new Naveena(page))
    }
})

export {expect}from "@playwright/test"