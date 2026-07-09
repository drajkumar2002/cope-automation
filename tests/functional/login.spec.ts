import { test, expect } from "@playwright/test";

test.describe("Login Functioality", () => {
  test.beforeEach("Go to Login Page", async ({ page }) => {
    await page.goto("https://katalon-demo-cura.herokuapp.com/");
    await page.locator('//a[@id="btn-make-appointment"]').click();
    await expect(
      page.locator('//p[ contains(text(),"Please login to make")]'),
    ).toBeVisible();

    //  Assert if the tilte is correct
    await expect(page).toHaveTitle("CURA Healthcare Service");
    //  Assert header text
    await expect(page.locator("//h1")).toHaveText("CURA Healthcare Service");
  });

  test("Should login Sucessfully ", async ({ page }) => {
    //Successful Login
    await page.locator('//input[@id="txt-username"]').fill("John Doe");
    await page
      .locator('//input[@id="txt-password"]')
      .fill("ThisIsNotAPassword");
    await page.locator('//button[@type="submit"]').click();

    //Assertion after login
    await expect(page.locator("//h2")).toHaveText("Make Appointment");
    await expect(page).toHaveURL(/katalon/);
  });

  test("Should prevent login with incorrect creds ", async ({ page }) => {
    //Unsuccessful Login

    //Login
    await page.locator('//input[@id="txt-username"]').fill("Rajkumar");
    await page
      .locator('//input[@id="txt-password"]')
      .fill("ThisIsNotAPassword");
    await page.locator('//button[@type="submit"]').click();

    //Assert a text for login failure
    await expect(page.locator("#login")).toContainText(
      "Login failed! Please ensure the username and password are valid.",
    );
  });
});
