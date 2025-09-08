import { test, expect } from '@playwright/test';

test.describe('CT-01: Validar home do WeMovies', () => {
  test('deve estar na página inicial correta', async ({ page }) => {
    // 1. Acessar a página inicial
    await page.goto('/');

    // 2. Validar que a URL está correta
    await expect(page).toHaveURL("http://wemovies-qa.s3-website.us-east-2.amazonaws.com");
  });
});
