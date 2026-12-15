import {test, expect} from '@playwright/test';
import {SUPABASE_ANON_KEY,SUPABASE_URL} from '../../config/env';

test ('anonymous user cannot insert a menu item', async({request}) => {
    const res = await request.post(`${SUPABASE_URL}/rest/v1/menu_items`, {
        headers: { apikey : SUPABASE_ANON_KEY},
        data: {name : 'hacked item', price : 0},
    });
    expect(res.status()).toBe(401);
})

test ('the rejected insert did not actually create anything', async({request}) => {
    const res= await request.get(`${SUPABASE_URL}/rest/v1/menu_items?name=eq.hacked item`, 
        {
            headers : {apikey : SUPABASE_ANON_KEY},
        });


        expect(res.status()).toBe(200);
        const body = await res.json();
        expect(body.length).toBe(0);
})