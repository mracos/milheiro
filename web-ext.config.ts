import { defineWebExtConfig } from 'wxt';

// `npm run dev` opens no browser: load .output/chrome-mv3-dev unpacked in your
// own Chrome profile once, and the dev build reloads itself there on every
// save, signed in as you (LATAM answers a fresh automation profile with 403s).
export default defineWebExtConfig({
  disabled: true,
});
