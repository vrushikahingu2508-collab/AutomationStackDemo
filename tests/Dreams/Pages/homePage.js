
exports.HomePage = class HomePage {

    constructor(browser) {
        this.browser = browser;
        this.dreamBtn = "#dreamButton";


    }

    async openApplication() {
        const context = await this.browser.newContext()
        const page = await context.newPage()
        await page.goto("https://arjitnigam.github.io/myDreams/")

        /*  const [dreamDiary,dreamTotal] = await Promise.all([
              context.waitForEvent("page"),
              context.waitForEvent("page"),
              page.locator(this.dreamBtn).click()
          ]);
          */

        /*  await  page.click(this.dreamBtn)

        // Wait for 2 new pages to open
        const pages = await Promise.all([
            context.waitForEvent("page"),
            context.waitForEvent("page"),
           
        ]);

        let dreamDiary, dreamTotal;

        for (const p of pages) {
            const url = p.url();
            console.log("Url : "+url);
            

            if (url.includes("diary")) {
                dreamDiary = p;
                console.log("dd:"+dreamDiary);
                
            } else if (url.includes("total")) {
                dreamTotal = p;
                 console.log("dt:"+dreamTotal);
            }
        }*/

        /* const popupPromise1 = context.waitForEvent("page");
         const popupPromise2 = context.waitForEvent("page");
 
         await page.click(this.dreamBtn);
 
         const dreamDiary = await popupPromise1;
         const dreamTotal = await popupPromise2;
 
         console.log("Diary URL: ", dreamDiary.url());
         console.log("Total URL: ", dreamTotal.url());*/

        let pages = [];

        context.on("page", p => {
            pages.push(p);
        });

        await page.click(this.dreamBtn);

        // wait until both pages actually open
        await page.waitForTimeout(2000);

        if (pages.length < 2) {
            throw new Error("Two popups not opened");
        }

        const [dreamDiary, dreamTotal] = pages;

        // Debug check
        console.log("Diary URL:", dreamDiary.url());
        console.log("Total URL:", dreamTotal.url());


        return [dreamDiary, dreamTotal];

    }


}