import { test, expect } from '@playwright/test';

test.describe('CT-02: Adicionar filme ao carrinho', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/'); // já pega do baseURL configurado
  });

  test('deve adicionar Homem Aranha ao carrinho', async ({ page }) => {
    const spiderManCard = page.locator('xpath=/html/body/div/div/main/section/div[3]/div/img');
    await expect(spiderManCard).toBeVisible();

    const addToCartButton = page.locator('xpath=/html/body/div/div/main/section/div[3]/div/button');
    await addToCartButton.click();

    const cartCounter = page.locator('xpath=/html/body/div/div/header/button/div[1]/p');
    await expect(cartCounter).toHaveText('1 item');

    const cartButton = page.locator('xpath=/html/body/div/div/header/button/div[1]/div');
    await cartButton.click();

    const cartItem = page.locator('xpath=//div[contains(@class,"sc-gGKoUb")]');
    await expect(cartItem).toContainText('Homem Aranha');
    await expect(cartItem).toContainText('R$ 29,90');
  });
});
