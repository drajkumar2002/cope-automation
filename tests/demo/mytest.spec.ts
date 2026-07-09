import { test, expect } from "@playwright/test";

test("Should load home page with currect title ", async ({ page }) => {
  //  Target web app: 'await page.goto('https://katalon-demo-cura.herokuapp.com/');'
  //  Go to the home page
  await page.goto("https://katalon-demo-cura.herokuapp.com/");

  //  Assert if the tilte is correct
  await expect(page).toHaveTitle("CURA Healthcare Service");
  //  Assert header text
  await expect(page.locator("//h1")).toHaveText("CURA Healthcare Service");
  //  Done! 🎉
});

test("Should do something", async ({ page }) => {
  //✅✅✅Steps
  await page.goto("https://katalon-demo-cura.herokuapp.com/");

  const makeAppointment = page.getByRole("link", { name: "Make Appointment" });
  console.log(JSON.stringify(makeAppointment));
  await makeAppointment.click();
  //await page.getByRole('link', { name: 'Make Appointment' }).click();
  await expect(
    page.getByRole("link", { name: "Make Appointment" }),
  ).toBeVisible();


 await page.getByRole('link', { name: 'Make Appointment' }).click();
});


