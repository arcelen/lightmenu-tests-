import {Page,Locator} from '@playwright/test'


export class QrCodePage{
    
    readonly headQr: Locator;
    readonly textQr:Locator;
    readonly downQr:Locator;
    readonly tableQr:Locator;
    readonly closeQr:Locator;
    readonly skipTour:Locator;
    readonly addTablesHeading:Locator;
    readonly backToMenuQr:Locator;

 generateQrBtn(restaurantName: string):Locator {
        return this.page.locator('.group').filter({hasText: restaurantName}).getByRole('button', {name: 'Generate QR Code'});
    }
constructor(private page: Page){
    
    this.headQr= page.locator('.w-9.h-9.rounded-xl.bg-teal-500\\/10');
    this.textQr= page.getByRole('heading', { name: 'QR Code' });
    this.downQr= page.getByRole('button', { name: 'Download QR' });
    this.tableQr=page.getByRole('button', { name: 'Table QR Codes' });
    this.closeQr=page.locator('.w-8.h-8.rounded-full');
    this.skipTour = page.getByRole('button', { name: 'Skip the tour' });
    this.addTablesHeading = page.getByRole('heading', {name :'Add tables'});
    this.backToMenuQr = page.getByText('Back to Menu QR');
}

titleQr(restaurantName: string): Locator {
    return this.page.getByRole('paragraph').filter({hasText: new RegExp(`^${restaurantName}$`)});
}


async goto(){
        await this.page.goto('/dashboard');
        try {
    await this.skipTour.waitFor({ state: 'visible', timeout: 3000 });
    await this.skipTour.click();
} catch {

}
    };


};