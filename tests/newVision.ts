import { test, expect, Locator } from '@playwright/test';

test("validate multi WindoScreen", async ({ page }) => {

    await page.goto("https://gauravkhurana.com/test-automation-play/"); // navigates to website.

    await page.getByRole("tab", { name: "Advanced" }).click();

    const multiWindow: Locator = page.getByText("Multiple Windows");

    await expect(multiWindow).toBeVisible(); // return boolean value

    const newWin: Locator = page.getByTestId("open-new-window");

    const [childWindow] = await Promise.all([
        page.waitForEvent("popup"),
        newWin.click()
    ]);

    await childWindow.waitForLoadState();
    const presentText = await childWindow.locator("p").textContent();
    console.log(`Present text in new window is ${presentText}`);

    await page.waitForTimeout(2000); // wait for 2 seconds

    const expectedMsg = "This is a new window for automation testing.";
    expect(presentText).toBe(expectedMsg);

    await childWindow.locator("#close-window").click();

    await page.waitForTimeout(2000); // wait for 2 seconds

})

test("validate opening a new tab from the Advanced module", async ({ page }) => {

    await page.goto("https://gauravkhurana.com/test-automation-play/");
    await page.getByRole("tab", { name: "Advanced" }).click();

    const [newTab] = await Promise.all([
        page.waitForEvent("popup"),
        page.getByTestId("open-new-tab").click()
    ]);

    await newTab.waitForLoadState();
    await expect(newTab).toHaveURL("https://example.com/");

    await newTab.close();
})

test("validate dynamic ID regeneration in the Advanced module", async ({ page }) => {

    await page.goto("https://gauravkhurana.com/test-automation-play/");
    await page.getByRole("tab", { name: "Advanced" }).click();

    const dynamicElement = page.getByTestId("dynamic-id-element");
    const originalId = await dynamicElement.getAttribute("id");

    await page.getByTestId("regenerate-id").click();

    const regeneratedId = await dynamicElement.getAttribute("id");
    expect(originalId).not.toBeNull();
    expect(regeneratedId).not.toBe(originalId);
})