import {expect, test} from '@playwright/test';
import { SUPABASE_URL, SUPABASE_ANON_KEY } from '../../config/env';

test('items availability test', async({request}) => {
    const res= await request.get(`${SUPABASE_URL}/rest/v1/menu_items?is_available=eq.true`,{
        headers : {apikey: SUPABASE_ANON_KEY},
    });
    expect(res.status()).toBe(200);
    const body= await res.json();
    for(const item of body){
        expect(item.is_available).toBe(true);
    };
})