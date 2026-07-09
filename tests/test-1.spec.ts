import { test, expect } from '@playwright/test';

test (" ", async ({page}) => {
  await page.goto("https://katalon-demo-cura.herokuapp.com/");
  await page.locator('//a[@id="btn-make-appointment"]').click();
  await expect(page.locator('//p[ contains(text(),"Please login to make")]')).toBeVisible();

  //Login
  await page.locator('//input[@id="txt-username"]').fill("John Doe");
  await page.locator('//input[@id="txt-password"]').fill('ThisIsNotAPassword');
  await page.locator('//button[@type="submit"]').click();

  //Assertion after login
  await expect(page.locator("//h2")).toHaveText("Make Appointment");
 
})