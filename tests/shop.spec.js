import { expect, test } from "@playwright/test";

// Each look is a variant of the same screenshot: cart.png, cart@mobile.png and cart@dark.png.
const LOOKS = [
  { suffix: "", options: { viewport: { width: 1280, height: 800 }, colorScheme: "light" } },
  { suffix: "@mobile", options: { viewport: { width: 390, height: 844 }, colorScheme: "light" } },
  { suffix: "@dark", options: { viewport: { width: 1280, height: 800 }, colorScheme: "dark" } },
];

for (const { suffix, options } of LOOKS) {
  test.describe(`shop${suffix}`, () => {
    test.use(options);

    /** Writes a PNG for Pixelhook. The folder is the group, and the file name is the name. */
    const shoot = (page, name) =>
      page.screenshot({ path: `pixelhook/${name}${suffix}.png`, fullPage: true, animations: "disabled" });

    test.beforeEach(async ({ page }) => {
      // The footer shows a date, which would change every screenshot every day.
      await page.clock.setFixedTime(new Date("2026-01-15T12:00:00"));
    });

    test("lists the plants", async ({ page }) => {
      await page.goto("/");
      await expect(page.getByRole("listitem")).toHaveCount(3);
      await shoot(page, "home/plants");
    });

    test("shows an empty cart", async ({ page }) => {
      await page.goto("/cart");
      await expect(page.getByText("It is empty.")).toBeVisible();
      await shoot(page, "cart/empty");
    });

    test("adds up the cart and takes an order", async ({ page }) => {
      await page.goto("/");
      await page.getByRole("button", { name: "Add Boston fern to cart" }).click();
      await page.getByRole("button", { name: "Add Boston fern to cart" }).click();
      await page.getByRole("button", { name: "Add Small cactus to cart" }).click();
      await page.getByRole("link", { name: "Cart (3)" }).click();
      await expect(page.locator("[data-total]")).toHaveText("$45.00");
      await shoot(page, "cart/filled");

      await page.getByRole("link", { name: "Check out" }).click();
      await expect(page.getByRole("heading", { name: "Checkout" })).toBeVisible();
      await shoot(page, "checkout/form");

      await page.getByRole("button", { name: "Place order" }).click();
      await expect(page.getByRole("alert")).toHaveText("Please enter a valid name.");
      await shoot(page, "checkout/error");

      await page.getByLabel("Name").fill("Ada Example");
      await page.getByLabel("Email").fill("ada@example.com");
      await page.getByLabel("Address").fill("1 Garden Street");
      await page.getByRole("button", { name: "Place order" }).click();
      await expect(page.getByRole("heading", { name: "Thank you!" })).toBeVisible();
      await shoot(page, "checkout/done");
    });
  });
}
