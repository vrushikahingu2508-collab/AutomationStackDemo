import { expect } from "@playwright/test";

exports.DreamDiary = class DreamDiary{


    constructor(){
        this.totalEntries = "//table[@id='dreamsDiary']/tbody/tr";
        this.dreamType = "//table[@id='dreamsDiary']/tbody/tr/td[3]";
    }

    async dreamDiaryPage(dreamDiary)
    {
        //There are exactly 10 dream entries.
        const count = await dreamDiary.locator(this.totalEntries).count()
        expect(count).toBe(10);
        console.log("Total Entries Match (10)");
        

        //The dream types are only “Good” or “Bad”
        let element = await dreamDiary.locator(this.dreamType).all();

        for(const ele of element)
        {
            expect(["Good", "Bad"]).toContain(await ele.textContent());
        }
        console.log("All dream entries has Good and Bad as type")

        //Each row has all three columns filled: Dream Name, Days Ago, Dream Type.
        let rows = await dreamDiary.locator(this.totalEntries).all()
        for(let col of rows){
            const name = await col.locator("xpath=./td[1]").innerText()  
            expect(name.trim().length).toBeGreaterThan(0)

            const days = await col.locator("xpath=./td[2]").innerText()
            expect(days.trim().length).toBeGreaterThan(0)

            const type = await col.locator("xpath=./td[3]").innerText()
            expect(type.trim().length).toBeGreaterThan(0)
        }
        console.log("Each row has all three columns filled");
    }
}