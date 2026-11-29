import {Page,Locator} from '@playwright/test'


export class QrCodePage{
    readonly genBtn: Locator;
    readonly headQr: Locator;
    readonly textQr:Locator;
    readonly downQr:Locator;
    readonly tableQr:Locator;
    readonly backQr:Locator;

constructor(private page: Page){
    this.genBtn= page.getByRole('button', { name: 'Générer QR Code' });
    this.headQr= page.locator('.w-9.h-9.rounded-xl.bg-teal-500\\/10');
    this.textQr= page.getByRole('heading', { name: 'QR Code' });
    this.downQr= page.getByRole('button', { name: 'Télécharger QR' });
    this.tableQr=page.getByRole('button', { name: 'QR codes des tables Un code' });
    this.backQr=page.getByRole('button', { name: '← Retour au QR du menu' });
}

titleQr(restaurantName: string): Locator {
    return this.page.getByRole('paragraph').filter({ hasText: restaurantName });
}


async goto(){
        await this.page.goto('/dashboard');
    };


};