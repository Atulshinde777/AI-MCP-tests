import { test, expect } from "@playwright/test";

test("Validating GET response", async ({ request }) => {

    let response = await request.get("https://api.qaautomationlabs.com/v1/products?page=1&limit=10");

    await expect(response.status()).toBe(200);

    let body = await response.json(); // fetching Data.

    await expect(body.data[0].name).toBe("Quantum SSD 1TB B");

})