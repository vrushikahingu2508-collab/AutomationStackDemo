export class HomePage {
    webLocators = {
        totalProduct: 'small > span',//'//div[@id="__next"]/div/div/main/div[2]/div/small/span',
        dropdownSelect: 'div > select',
        fristPriceProduct: 'div > div > b',
        vendorsList: 'span.checkmark'
    }

    productAva() {
        cy.get(this.webLocators.totalProduct).then(($el) => {
            console.log($el.text())
            const text = $el.text();
            cy.log(text);   // prints in Cypress runner
        });
    }

    getHighestToLowest() {

        cy.get(this.webLocators.dropdownSelect).select('highestprice')
        cy.wait(2000)
        /* console.log("------------")
         cy.getText(this.webLocators.fristPriceProduct).then((text)=>{
             console.log("Highest Price: "+text)
         })*/
    }

    getLowestToHighest() {
        cy.get(this.webLocators.dropdownSelect).select(1)
        cy.wait(2000)
    }

    getVendorsList() {
        cy.get(this.webLocators.vendorsList).each(($vendor, index) => {
            cy.log(`Value ${index}: ${$vendor.text().trim()}`);
        });
    }

    asPerVendorsSelection(vendorName) {
        cy.get(this.webLocators.vendorsList).each(($vendor) => {
            const text = $vendor.text().trim();
            if (text === vendorName) {
                cy.wrap($vendor).click();
            }
        });
    }

}