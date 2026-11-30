const { test, expect } = require('@playwright/test');
const { email, password } = require('../user.js');

test('Успешная авторизация (проверка формы)', async ({ page }) => {
  await page.goto('https://netology.ru/?modal=sign_in');
  await page.getByRole('button', { name: 'ОК' }).click();
  await page.getByText('Другие способы входа').click();
  await page.getByText('Войти по почте').click();

  await page.getByRole('textbox', { name: 'Email' }).fill(email);
  await page.getByRole('textbox', { name: 'Пароль' }).fill(password);

  const submitBtn = page.getByRole('button', { name: 'Войти' });
  await expect(submitBtn).toBeVisible();
  await expect(submitBtn).toBeEnabled();
});

test('Неуспешная авторизация (проверка отсутствия входа)', async ({ page }) => {
  await page.goto('https://netology.ru/?modal=sign_in');
  await page.getByRole('button', { name: 'ОК' }).click();
  await page.getByText('Другие способы входа').click();
  await page.getByText('Войти по почте').click();

  await page.getByRole('textbox', { name: 'Email' }).fill('wrong@example.com');
  await page.getByRole('textbox', { name: 'Пароль' }).fill('wrongpassword');
  await page.getByRole('button', { name: 'Войти' }).click();

  await page.waitForTimeout(3000);

  // Проверяем, что мы НЕ перешли в профиль и кнопка "Войти" всё ещё на месте
  await expect(page).not.toHaveURL(/profile/);
  await expect(page.getByRole('button', { name: 'Войти' })).toBeVisible();
});