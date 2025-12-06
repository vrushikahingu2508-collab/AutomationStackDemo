import {test,expect} from "@playwright/test"

test("Test For PhpTravelsTest Sign up",async({page})=>{

    await page.goto("https://phptravels.net/signup")

    await page.locator("#firstname").fill("Ruhi")
    await page.locator("#last_name").fill("Sharma")
    await page.locator("//*[@id='signup']/div/div/div/div[3]/div[1]/div/div/button").click()
    await page.locator("//input[@type='search']").fill("india")
    await page.locator("//*[@id='bs-select-1-99']/span").click()
    await page.locator("#phone").fill("9835267189")
    await page.locator("#user_email").fill("ruhi@gmail.com")
    await page.locator("#password").fill("Ruli@123")

    await page.waitForTimeout(10000);

    await page.locator("#submitBTN").click();

    await page.waitForTimeout(3000);

    console.log (await page.locator("//*[@id='fadein']/main/div/div/div/p/strong").textContent());


    await expect(page.locator("//*[@id='fadein']/main/div/div/div/p/strong")).toHaveText("Your account has been created")
    await expect(page).toHaveURL(/signup_success/)
})