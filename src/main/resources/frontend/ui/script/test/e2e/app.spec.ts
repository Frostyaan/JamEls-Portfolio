import { expect, test } from '@playwright/test';

test('submits a course application without exposing review contacts', async ({ page }) => {
  await page.route('**/api/reviews', route => route.fulfill({ json: [{ id: 1, authorName: 'Demo', message: 'A helpful course' }] }));
  await page.route('**/api/website-applications', route => route.fulfill({ status: 204 }));
  await page.goto('/');
  await expect(page.getByRole('heading', { name: /Курси англійської мови/ })).toBeVisible();
  const form = page.locator('.enroll-section form');
  await form.locator('input[name=name]').fill('Demo');
  await form.locator('input[name=phone]').fill('+12025550100');
  await form.locator('select').selectOption({ label: 'Дошкільнята' });
  await form.getByRole('button', { name: 'Залишити заявку' }).click();
  await expect(form.getByText('Заявку надіслано!')).toBeVisible();
  await expect(page.getByText('A helpful course')).toBeVisible();
  await expect(page.getByText('Контакти авторів відгуків')).toHaveCount(0);
});
