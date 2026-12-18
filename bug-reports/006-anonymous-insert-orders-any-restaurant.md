# Bug report 006 - Anonymous requests can insert orders for any restaurant

**App** lightmenu.app
**Date** 2026-12-18
**Severity** High/Critical
**Status** Open

## Summary
If someone has the SUPABASE_ANON_KEY he could anonymously create an order to a kitchen even though they're not a staff member. this makes all restaurants exposed in term of rls.

## Steps to reproduce
1. Send a POST to {SUPABASE_URL}/rest/v1/orders with only the apikey header (anon key, no bearer/user token)
2. Include a restaurant_id for a restaurant you have no staff access to
3. Observe the response

## Expected
An anonymous request (anon key only, no auth token) should be rejected, e.g. 401, like the menu_items insert test confirmed.

## Actual result
The request succeeded with 201 Created, and the row was actually inserted into the live orders table.

## Impact
Fake orders on real restaurants. in physical form such as tickets or digital form such as kitchen display and could make confusion and a mess during a real service.