import { expect, test } from "@playwright/test";
import { QrCodePage } from '../pages/qrcode';

// Both restaurants belong to the test account. Reservations are a per-restaurant
// setting: El Sueño offers them, Vinitus is walk-in only.
const restaurants = [
  { slug: 'vinitus', name: 'VINITUS', takesReservations: false },
  { slug: 'restaurante-el-sueno', name: 'Restaurante El Sueño', takesReservations: true },
];