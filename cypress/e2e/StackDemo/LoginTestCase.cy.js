import { LoginPage } from '../../../pages/StackDemo/loginPage.js';
import testData from '../../fixtures/testData.json'

const login = new LoginPage();

describe("Test Suite For Login!!!", () => {

    beforeEach(()=>{
         login.openUrl();

        login.openSigInPage();
    })

    it("Test for valid credentials!!", () => {

        login.performLogin(); 

    })

    it ("Test for empty textfields ",()=>{

        login.performLoginWithEmptyData()

    })

    afterEach(()=>{
        cy.url().should('include', testData.endPointParameters.loginDone,"Test Fail!!")
    })

})

