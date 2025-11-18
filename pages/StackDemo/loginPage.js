export class LoginPage{
    webLocators = {
        signIn : 'Sign In',
        userNameBox : 'Select Username',
        userNameOption : 'div#react-select-2-option-0-0',
        passwordBox : 'Select Password',
        passwordOption : 'div#react-select-3-option-0-0',
        loginButton : 'button[type="submit"]'

    }

    openUrl(){
        //we can pass url from configure file (cypress.config.js)
        //add env:{ key:'value'}
        cy.visit(Cypress.env('URL'))
    }

    openSigInPage(){
        cy.contains(this.webLocators.signIn).click()
    }

    performLogin(){
        cy.contains(this.webLocators.userNameBox).click();
        cy.get(this.webLocators.userNameOption).click();
        cy.contains(this.webLocators.passwordBox).click();
        cy.get(this.webLocators.passwordOption).click();
        cy.get(this.webLocators.loginButton).click();
    }

        performLoginWithEmptyData(){
        cy.get(this.webLocators.loginButton).click(); 
    }

}