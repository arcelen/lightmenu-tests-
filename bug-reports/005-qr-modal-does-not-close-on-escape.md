# Bug report 005 - QR code modal does not close on Escape key

**App** lightmenu.app
**Date** 2026-12-15
**Severity** Low
**Status** Open

## Summary
Pressing Escape while the QR Code modal is open does nothing. The modal stays open and visible. Found via an automated Playwright test (see tests/qrcode.authed.spec.ts, test marked with test.fail()).

## Steps to reproduce
1. Log into lightmenu.app
2. Open dashboard
3. Click "Generate QR Code" on any restaurant card
4. With the QR Code modal open, press Escape

## Expected
The modal closes, same as clicking the X close button.

## Actual result
Nothing happens. The modal (heading "QR Code") remains visible.

## Impact
Minor usability/accessibility gap - closing dialogs with Escape is a common keyboard convention. Does not block any workflow since the close button still works.
