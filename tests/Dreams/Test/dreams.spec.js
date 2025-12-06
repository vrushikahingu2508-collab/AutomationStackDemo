import {test} from "@playwright/test";
import{ HomePage } from "../Pages/homePage"
import {DreamDiary} from "../Pages/dreamDiary"
import {DreamTotal} from "../Pages/dreamTotal"


test("Test for Dreams",async ({browser})=>{

    const home = new HomePage(browser)
    const ddPage = new DreamDiary();
    const dtPage = new DreamTotal();

   const [dreamDiary,dreamTotal] = await home.openApplication();
   await ddPage.dreamDiaryPage(dreamDiary);
   await dtPage.verifyDreams(dreamTotal);
   await dtPage.recurringName(dreamDiary);

})