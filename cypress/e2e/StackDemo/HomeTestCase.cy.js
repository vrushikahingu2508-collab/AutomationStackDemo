import { HomePage } from "../../../pages/StackDemo/HomePage";
import { LoginPage } from "../../../pages/StackDemo/loginPage";

const home = new HomePage();
const login = new LoginPage()

describe("Test for product!!!",()=>{

    it("Test for total product!!!",()=>{

        login.openUrl()
        login.openSigInPage()
        login.performLogin()
        home.productAva();
        home.getHighestToLowest()
        home.getLowestToHighest()
        home.getVendorsList()
        home.asPerVendorsSelection("Google")

    })


})