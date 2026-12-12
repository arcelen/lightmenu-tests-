import { expect,test } from "@playwright/test";
import {SUPABASE_ANON_KEY,SUPABASE_URL} from '../../config/env';

test('menu items can be sorted by name ascending', async({request}) => {
    const res = await request.get(`${SUPABASE_URL}/rest/v1/menu_items?order=name.asc`, {
        headers: {apikey: SUPABASE_ANON_KEY},
    });
    expect(res.status()).toBe(200);
    const body = await res.json();
    
    for (let i=0; i<body.length -1;i++){
    expect(body[i].name.localeCompare(body[i+1].name)).toBeLessThanOrEqual(0);
};

    
});
