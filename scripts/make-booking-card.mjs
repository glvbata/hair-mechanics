/**
 * Generate the online-booking (Booksy) QR code + a printable card.
 *
 * The QR points at https://hairmechanics.net/book-online (public/book-online.html,
 * which logs the scan in GA4 then forwards to Booksy), NOT the raw Booksy URL —
 * so the printed card never goes stale if the Booksy link changes.
 *
 * Outputs:
 *   - public/assets/booksy-qr.png   (1000px, for print / Instagram / flyers)
 *   - public/assets/booksy-qr.svg   (tiny + crisp, shown on the site)
 *   - docs/booking-card.html        (printable card — open + Print to PDF)
 *
 * Run: npm run booking-card
 */

import QRCode from 'qrcode';
import { mkdir, writeFile } from 'fs/promises';

// ?src=qr separates printed-card scans from other traffic in GA4.
const BOOK_URL = 'https://hairmechanics.net/book-online?src=qr';
const PNG_PATH = 'public/assets/booksy-qr.png';
const SVG_PATH = 'public/assets/booksy-qr.svg';
const CARD_PATH = 'docs/booking-card.html';

const QR_OPTS = {
  margin: 2,
  color: { dark: '#0D0D0D', light: '#FFFFFF' },
  errorCorrectionLevel: 'H', // survives scuffs on a printed card
};

async function main() {
  await mkdir('public/assets', { recursive: true });
  await mkdir('docs', { recursive: true });

  await QRCode.toFile(PNG_PATH, BOOK_URL, { ...QR_OPTS, width: 1000 });
  console.log(`✓ QR (png) → ${PNG_PATH}`);

  await writeFile(SVG_PATH, await QRCode.toString(BOOK_URL, { ...QR_OPTS, type: 'svg' }));
  console.log(`✓ QR (svg) → ${SVG_PATH}`);

  const qrDataUrl = await QRCode.toDataURL(BOOK_URL, { ...QR_OPTS, width: 600, margin: 1 });

  // Two cards per page (cut in half) — same layout as the review card.
  const card = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8" />
<title>Hair Mechanics — Book Online Card (print me)</title>
<style>
  * { box-sizing: border-box; margin: 0; padding: 0; }
  body { font-family: 'Oswald', Arial, sans-serif; background: #fff; color: #0D0D0D; }
  .sheet { display: flex; flex-direction: column; gap: 24px; padding: 40px; }
  .card {
    border: 2px dashed #ccc; border-radius: 16px; padding: 40px;
    display: flex; align-items: center; gap: 40px; page-break-inside: avoid;
  }
  .qr { width: 220px; height: 220px; flex-shrink: 0; }
  .qr img { width: 100%; height: 100%; }
  .copy h1 { font-size: 34px; text-transform: uppercase; letter-spacing: 1px; line-height: 1.1; }
  .copy .gold { color: #C99A22; }
  .copy p { font-size: 18px; color: #333; margin-top: 12px; line-height: 1.4; }
  .copy .url { font-size: 16px; color: #888; margin-top: 16px; }
  @media print { .note { display: none; } .card { border-color: #ddd; } }
  .note { padding: 20px 40px; color: #666; font-size: 14px; }
</style>
</head>
<body>
  <div class="note">Print this page (Ctrl/Cmd+P). Two cards — cut along the dashed line. Put one at the register and one by the door.</div>
  ${[0, 1]
    .map(
      () => `
  <div class="sheet">
    <div class="card">
      <div class="qr"><img src="${qrDataUrl}" alt="Scan to book online at Hair Mechanics" /></div>
      <div class="copy">
        <h1>Skip the wait.<br/><span class="gold">Book your next cut.</span></h1>
        <p>Scan with your phone camera to pick<br/>your stylist, service and time on Booksy.</p>
        <p class="url">or visit hairmechanics.net/book-online</p>
      </div>
    </div>
  </div>`,
    )
    .join('')}
</body>
</html>`;

  await writeFile(CARD_PATH, card);
  console.log(`✓ Printable card → ${CARD_PATH}`);
}

main().catch((e) => {
  console.error('Failed:', e.message);
  process.exit(1);
});
