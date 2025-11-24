import {test} from "@playwright/test"

import { LoginPage } from "../pages/loginPage";
import { ProductPage } from "../pages/productPage";

test("Test for Stack Demo",async({page})=>{

    const login = new LoginPage(page);
    const product = new ProductPage(page);

    await login.openApplication();
    await login.performLogin();
    await login.assertLogin();

    console.log("Total : "+await product.getTotalProduct());
    await product.getHighestPriceValue();
    await product.getVendorsList();

    await product.addToCartProcess()
    await product.shippingAddress()
    await product.confirmation()

    

    await login.logout()
    


})