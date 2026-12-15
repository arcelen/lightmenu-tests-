import { expect, test } from "@playwright/test";
import { QrCodePage } from '../pages/qrcode';

// Both restaurants belong to the test account. Reservations are a per-restaurant
// setting: El Sueño offers them, Vinitus is walk-in only.
const restaurants = [
  { slug: 'vinitus', name: 'VINITUS', takesReservations: false },
  { slug: 'casa-castro', name: 'CASA CASTRO', takesReservations: true },
];
restaurants.forEach((restaurant) =>{
test (`qr code modals can opens and generate for ${restaurant.name}` ,async ({page}) => {
  const qr = new QrCodePage(page);
  await qr.goto();
  await qr.generateQrBtn(restaurant.name).click();
  await expect(qr.textQr).toBeVisible();
  await expect(qr.titleQr(restaurant.name)).toBeVisible();
  await qr.closeQr.click();
});
});

test ('table QR codes view opens from the QR modal', async ({page}) => {
  const qr = new QrCodePage(page);
  await qr.goto();
  await qr.generateQrBtn('VINITUS').click();
  await qr.tableQr.click();
  await expect(qr.addTablesHeading).toBeVisible();
  await expect(qr.backToMenuQr).toBeVisible();
})

test('clicking Download QR navigates to the generated QR image', async({page}) => {
  const qr = new QrCodePage(page);
  await qr.goto();
  await qr.generateQrBtn('VINITUS').click();

  await qr.downQr.click();
  await page.waitForURL(/qrserver\.com/);

  expect(page.url()).toContain('qrserver.com');
});
test.fail(true, 'QR modal does not close on Escape - known bug, see bug-reports/005-qr-modal-does-not-close-on-escape.md');
test ('QR modal closes with escape key', async({page}) => {
    const qr =new QrCodePage(page);
    await qr.goto();
    await qr.generateQrBtn('VINITUS').click();
    await expect(qr.textQr).toBeVisible();

    await page.keyboard.press('Escape');
    await expect(qr.textQr).not.toBeVisible();
})