import { expect } from "@playwright/test";


exports.ProductPage = class ProductPage {

    constructor(page) {
        this.page = page;
        this.totalProduct = page.locator("//small[@class = 'products-found']/span");
        this.orderByDD = page.locator("//div[@class = 'shelf-container-header']/div/select");
        this.byValue = "lowestprice";
        this.byIndex = { index: 2 };
        this.byLabel = { label: "Select" }
        this.listOfVendors = page.locator(".filters-available-size");
        this.priceProduct = page.locator(".val")

        this.addToCartBtn = page.locator("//div[@id=3]/div[4]")
        this.productDetails = page.locator("//*[@id='__next']/div/div/div[2]/div[2]/div[2]/div/div[3]")
        this.proPrice = page.locator("//*[@id='__next']/div/div/div[2]/div[2]/div[2]/div/div[4]/p")
        this.incBtn = page.locator("//button[@class='change-product-button']")
        this.totalPrice = page.locator("//p[@class='sub-price__val']")

        this.checkoutbtn = page.locator("//div[@class='buy-btn']")

        this.fristNameId = page.locator("#firstNameInput")
        this.lastNameId = page.locator("#lastNameInput")
        this.addressId = page.locator("#addressLine1Input")
        this.stateId = page.locator("#provinceInput")
        this.codeId = page.locator("#postCodeInput")
        this.submitBtnId = page.locator("#checkout-shipping-continue")

        this.countinue = page.getByText("Continue Shopping »")


    }

    async getTotalProduct() {
        return await this.totalProduct.textContent();
    }

    async getHighestPriceValue() {
        await this.orderByDD.selectOption(this.byValue)
        await this.page.waitForTimeout(2000);
        let lPrice = await this.priceProduct.first().innerText();
        console.log("Lowest Price: " + lPrice)

        await this.page.waitForTimeout(2000);

        await this.orderByDD.selectOption(this.byIndex)
        await this.page.waitForTimeout(2000);
        let hPrice = await this.priceProduct.first().innerText()
        console.log("Highest Price: " + hPrice)

        await this.orderByDD.selectOption(this.byLabel)
        await this.page.waitForTimeout(2000)

    }

    async getVendorsList() {

        for (let i = 0; i < await this.listOfVendors.count(); i++) {
            console.log(await this.listOfVendors.nth(i).innerText());
        }
        /* for(let ele of this.getVendorsList)
         {
             console.log(ele);
             
         }*/
        // we cant use for of and for in because locator is not array it is loactor object
        //want to use for of then handle with elementsHandles()
        ///const elements = await page.locator(".filters-available-size").elementHandles();
        //then use for of but for in is not valid 
    }

    async addToCartProcess() {
        await this.addToCartBtn.click();
        console.log("Product Details ");
        console.log("-------------------");
        console.log(await this.productDetails.textContent());
        console.log("Product Price : " + await this.proPrice.textContent());

        await this.incBtn.last().click()
        await this.incBtn.last().click()
        await this.page.waitForTimeout(2000)
        console.log("Total price: " + await this.totalPrice.textContent())
        await this.incBtn.first().click()
        console.log("Total price: " + await this.totalPrice.textContent())

        await this.checkoutbtn.click()

    }

    async shippingAddress() {
        expect(this.page).toHaveURL(/checkout/)
        await this.fristNameId.fill("abc")
        await this.lastNameId.fill("rtu")
        await this.addressId.fill("3 street gondal")
        await this.stateId.fill("Gujarat")
        await this.codeId.fill("360311")
        await this.submitBtnId.click()
        await this.page.waitForURL(/confirmation/);

        

    }

    async confirmation() {
    
        await expect(this.page).toHaveURL(/confirmation/)
        // expect(this.page).toHaveText("Your Order has been successfully placed.")
        await expect(this.page.getByText("Your Order has been successfully placed.")).toBeVisible();

        const [download] = await Promise.all([
             this.page.waitForEvent('download'),
             this.page.click('#downloadpdf')   // your download button
        ]);

        // Save to local folder
        const filePath = await download.path();
        console.log("Downloaded to: ", filePath);

        expect(download.suggestedFilename()).toBe("confirmation.pdf");

        await this.countinue.click()

        await this.page.waitForURL("https://bstackdemo.com/");



    }






}