import { test, expect } from '@playwright/test';

test.describe('CT-07: Fluxo completo de compra - Adicionar ao carrinho e finalizar pedido', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/'); // usa o baseURL configurado
  });

  test('deve adicionar Homem Aranha ao carrinho e finalizar pedido', async ({ page }) => {
    // 1. Localizar o card do filme Homem Aranha
    const spiderManCard = page.locator('xpath=/html/body/div/div/main/section/div[3]/div/img');
    await expect(spiderManCard).toBeVisible();

    // 2. Clicar no botão "Adicionar ao Carrinho"
    const addToCartButton = page.locator('xpath=/html/body/div/div/main/section/div[3]/div/button');
    await addToCartButton.scrollIntoViewIfNeeded();
    await addToCartButton.click();

    // 3. Abrir o carrinho pelo botão no header
    const cartButton = page.locator('xpath=/html/body/div/div/header/button');
    await cartButton.scrollIntoViewIfNeeded();
    await cartButton.click();

    // 4. Validar se o item está no carrinho
    const cartItem = page.locator('xpath=/html/body/div/div/main/div/div/div[2]/img');
    await expect(cartItem).toBeVisible();

    // 5. Clicar no botão "Finalizar Pedido"
    const checkoutButton = page.locator('xpath=/html/body/div/div/main/div/div/div[3]/button');
    await checkoutButton.scrollIntoViewIfNeeded();
    await checkoutButton.click();

    // 6. Validar redirecionamento para a tela de sucesso
    await expect(page).toHaveURL('http://wemovies-qa.s3-website.us-east-2.amazonaws.com/purchase-made');

    // 7. Validar mensagem de sucesso
    const successMessage = page.locator('xpath=/html/body/div/div/main/div/h3');
    await expect(successMessage).toHaveText('Compra realizada com sucesso!');
  });
});
