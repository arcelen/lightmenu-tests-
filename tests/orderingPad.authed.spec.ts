import { test,expect } from '@playwright/test';
import { OrderingPadPage } from '../pages/orderingPad';
import { VINITUS_ID } from '../config/restaurants';

test('waiter can create a new order', async({page}) => {
    const pad = new OrderingPadPage(page);
    await pad.goto(VINITUS_ID);
    await pad.tableNum.fill('77');
    await pad.ordrStart.click();
    await pad.guestNum('2').click();
    await pad.categoryPad.click();
    await pad.itemPad('burger').first().click();
    await pad.padClose.click();
    await pad.padSend.click();
    await expect(pad.padSent).toBeVisible();
});