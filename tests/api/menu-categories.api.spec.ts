import {test, expect} from '@playwright/test';
import {SUPABASE_URL,SUPABASE_ANON_KEY} from '../../config/env';

test('anonymous users can read menu categories, including items with no category', async({request}) => {
    const res= await request.get(`${SUPABASE_URL}/rest/v1/menu_categories`,{
        headers : { apikey :SUPABASE_ANON_KEY},
    });
    expect(res.status()).toBe(200);

});
restaurants.forEach((restaurant) => {
test('menu_items can be filtered to items with no category', async({request}) => {
    
    const rest= await request.get(`${SUPABASE_URL}/rest/v1/menu_items?menu_category_id=is.null`,{
        headers : {apikey : SUPABASE_ANON_KEY},
    });
    expect(rest.status()).toBe(200);
    const body = await rest.json();
    for (const item of body) {
        expect(item.menu_category_id).toBeNull();
    }
})});