import { expect, test } from "@playwright/test";
import { SUPABASE_ANON_KEY, SUPABASE_URL } from '../../config/env';
import { VINITUS_ID } from '../../config/restaurants';

test('order created via the API persists correctly', async ({ request }) => {
    const insertRes = await request.post(`${SUPABASE_URL}/rest/v1/orders`, {
        headers: { apikey: SUPABASE_ANON_KEY, Prefer: 'return=representation' },
        data: {
            restaurant_id: VINITUS_ID,
            table_number: 888,
            waiter_id: 'test@example.com',
            waiter_name: 'test',
            status: 'sent_to_kitchen',
            total_amount: 4.5,
            guest_count: 2,
        },
    });
    expect(insertRes.status()).toBe(201);
    const [created] = await insertRes.json();

    const getRes = await request.get(`${SUPABASE_URL}/rest/v1/orders?id=eq.${created.id}`, {
        headers: { apikey: SUPABASE_ANON_KEY },
    });
    expect(getRes.status()).toBe(200);
    const body = await getRes.json();
    expect(body[0].status).toBe('sent_to_kitchen');
    expect(body[0].total_amount).toBe(4.5);

    await request.delete(`${SUPABASE_URL}/rest/v1/orders?id=eq.${created.id}`, {
        headers: { apikey: SUPABASE_ANON_KEY },
    });
});

test('anonymous insert into orders for a restaurant the caller has no access to should be rejected', async ({ request }) => {
    const res = await request.post(`${SUPABASE_URL}/rest/v1/orders`, {
        headers: { apikey: SUPABASE_ANON_KEY, Prefer: 'return=representation' },
        data: {
            restaurant_id: VINITUS_ID,
            table_number: 999,
            waiter_id: 'anonymous@example.com',
            waiter_name: 'anonymous',
            status: 'sent_to_kitchen',
            total_amount: 1,
            guest_count: 1,
        },
    });

    // cleanup first, regardless of outcome - this insert currently succeeds (see bug-reports/006)
    if (res.ok()) {
        const [created] = await res.json();
        await request.delete(`${SUPABASE_URL}/rest/v1/orders?id=eq.${created.id}`, {
            headers: { apikey: SUPABASE_ANON_KEY },
        });
    }

    test.fail(true, 'Anonymous requests can insert orders for any restaurant - see bug-reports/006-anonymous-insert-orders-any-restaurant.md');
    expect(res.status()).toBe(401);
});
