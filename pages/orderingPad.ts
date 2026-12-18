import {Page, Locator} from '@playwright/test';

export class OrderingPadPage{
    readonly skipBtn: Locator;
    readonly cardBtn: Locator;
    readonly tableNum: Locator;
    readonly ordrStart: Locator;
    
    readonly categoryPad: Locator;

    readonly padClose: Locator;
    readonly padSend: Locator;
    readonly padSent: Locator;
    
    

constructor (private page: Page){
    this.skipBtn = page.getByRole('button', { name: 'Passer — je découvre seul' });
    this.cardBtn = page.locator('div').filter({ hasText: 'ServeurPrenez les commandes,' });
    this.tableNum = page.getByPlaceholder('—');
    this.ordrStart= page.getByRole('button', { name: 'Start Order' });
    this.categoryPad= page.getByRole('button', { name: 'AZ' });
    this.padClose= page.getByRole('button', { name: 'CLOSE' });
    this.padSend= page.getByRole('button', { name: 'Send' });
    this.padSent= page.getByText('Sent to kitchen!');

}

itemPad(itemName: string): Locator {
    return this.page.getByRole('button', {name : itemName});
}
guestNum(count: string): Locator {
    return this.page.getByRole('button', { name: count, exact: true });
}
async goto(restaurantId: string){
    await this.page.goto(`/waiterordering?restaurantId=${restaurantId}`);
    try {
        await this.skipBtn.waitFor({ state: 'visible', timeout: 3000 });
        await this.skipBtn.click();
    } catch {

    }
}; 
}

