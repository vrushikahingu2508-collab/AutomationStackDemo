import {expect} from "@playwright/test"
import { log } from "console";

exports.DreamTotal = class DreamTotal{


    constructor(){
        this.goodDream = "xpath=.//*[@id='dreamsTotal']/tbody/tr[1]/td[2]";
        this.badDream = "xpath=.//*[@id='dreamsTotal']/tbody/tr[2]/td[2]";
        this.totalDream = "//*[@id='dreamsTotal']/tbody/tr[3]/td[2]";
        this.recurringDream = "//*[@id='dreamsTotal']/tbody/tr[5]/td[2]";
        this.dreamName = "//*[@id='dreamsDiary']/tbody/tr/td[1]";
    }

    async verifyDreams(dTotal){



        const gdText = await dTotal.locator(this.goodDream).textContent();
        expect(gdText).toBe("6");
        console.log("Good Dreams matched with 6 ")


        const bdText = await dTotal.locator(this.badDream).textContent();
        expect(bdText).toBe("4");
        console.log("Bad Dreams matched with 4 ")

         const tdText = await dTotal.locator(this.totalDream).textContent();
        expect(tdText).toBe("10");
        console.log("Total Dreams matched with 10 ")

         const rdText = await dTotal.locator(this.recurringDream).textContent();
        expect(rdText).toBe("2");
        console.log("Recurring Dreams matched with 2 ")
    }

    async recurringName(dreamDiary)
    {
        let map = new Map();

        let name = await dreamDiary.locator(this.dreamName).all();

        for(let ele of name)
        {
            let key = await ele.textContent();
            map.set(key, (map.get(key) || 0) + 1);

        }

        console.log(map);
        




    }

}