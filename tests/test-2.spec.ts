import { test, expect } from "@playwright/test";

test("test", async ({ page }) => {
  // Launch URL:
  await page.goto("https://katalon-demo-cura.herokuapp.com/");
  //Clck on Appointment link
  await page.getByRole("link", { name: "Make Appointment" }).click();
  await expect(page.getByText("Please login to make")).toBeVisible();

  //Login

  await page.getByLabel("Username").fill("John Doe");
  await page.getByLabel("Password").fill("ThisIsNotAPassword");
  await page.getByRole("button", { name: "Login" }).click();

  //Asser a text
  await expect(page.locator("h2")).toContainText("Make Appointment");
});
