import { Page, expect } from '@playwright/test';

export class ProductsPage {
  readonly page: Page;
  readonly title;

  constructor(page: Page) {
    this.page = page;
    // Selector actualizado
    this.title = page.locator('.title');
  }

  async verifyIsOnProductsPage() {
    // Esperar a que la URL de inventario cargue y que el título sea visible
    await this.page.waitForURL(/inventory/);
    await expect(this.title).toBeVisible({ timeout: 5000 });
  }
}
