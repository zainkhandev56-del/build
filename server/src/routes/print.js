const router = require('express').Router();
const prisma = require('../db');
const puppeteer = require('puppeteer');
const { authMiddleware } = require('../middleware/auth');


// GET /api/print/voucher/:id — Generate Voucher PDF
// Allow token down from query param so we can open nicely in a new tab
router.get('/voucher/:id', async (req, res, next) => {
  // Manual inline auth check to support query param token
  const token = (req.headers.authorization?.split(' ')[1]) || req.query.token;
  if (!token) return res.status(401).json({ error: 'Unauthorized.' });
  try {
    const jwt = require('jsonwebtoken');
    req.user = jwt.verify(token, process.env.JWT_SECRET || 'local-offline-secret-key-tms');
    next();
  } catch (err) {
    return res.status(403).json({ error: 'Invalid token.' });
  }
}, async (req, res) => {
  try {
    const voucherId = parseInt(req.params.id);

    // 1. Fetch full voucher data
    const voucher = await prisma.voucher.findUnique({
      where: { id: voucherId },
      include: {
        city: true,
        bilties: {
          include: { party: true, item: true, city: true },
          orderBy: { biltyNumber: 'asc' },
        },
      },
    });

    if (!voucher) return res.status(404).json({ error: 'Voucher not found.' });

    // 2. Generate HTML (matching industry standard design)
    // Calculate Net for each bilty: rent + labor + biltyCharges + tt - advance
    const biltyRows = voucher.bilties.map((b, i) => {
      const rent = parseFloat(b.rent) || 0;
      const labor = parseFloat(b.labor) || 0;
      const charges = parseFloat(b.biltyCharges) || 0;
      const tt = parseFloat(b.tt) || 0;
      const advance = parseFloat(b.advance) || 0;
      const net = rent + labor + charges + tt - advance;
      const wt = parseFloat(b.weightQty) > 0 ? b.weightQty : '—';
      return `
      <tr>
        <td style="text-align: center;">${i + 1}</td>
        <td style="font-weight: 600;">${b.biltyNumber}</td>
        <td>${new Date(b.biltyDate).toLocaleDateString()}</td>
        <td>${b.party?.name || ''}</td>
        <td>${b.item?.name || ''}</td>
        <td style="text-align: center;">${b.quantity}</td>
        <td style="text-align: center;">${wt}</td>
        <td style="text-align: right;">${rent.toLocaleString()}</td>
        <td style="text-align: right;">${labor.toLocaleString()}</td>
        <td style="text-align: right;">${charges.toLocaleString()}</td>
        <td style="text-align: right;">${tt.toLocaleString()}</td>
        <td style="text-align: right;">${advance.toLocaleString()}</td>
        <td style="text-align: right; font-weight: 600;">${net.toLocaleString()}</td>
      </tr>`;
    }).join('');

    // Calculate totals
    const totalLabor = parseFloat(voucher.totalLabor) || 0;
    const totalAdvance = parseFloat(voucher.totalAdvance) || 0;
    const totalNet = voucher.bilties.reduce((sum, b) => {
      const rent = parseFloat(b.rent) || 0;
      const labor = parseFloat(b.labor) || 0;
      const charges = parseFloat(b.biltyCharges) || 0;
      const tt = parseFloat(b.tt) || 0;
      const advance = parseFloat(b.advance) || 0;
      return sum + (rent + labor + charges + tt - advance);
    }, 0);
    const deliveryCharges = parseFloat(voucher.deliveryCharges) || 0;
    const vehicleRent = parseFloat(voucher.vehicleRent) || 0;
    const grandAmount = totalNet - deliveryCharges - vehicleRent;

    const htmlContent = `
      <!DOCTYPE html>
      <html lang="en">
      <head>
        <meta charset="UTF-8">
        <title>Voucher #${voucher.id}</title>
        <style>
          * { margin: 0; padding: 0; box-sizing: border-box; }
          body { font-family: 'Arial', sans-serif; padding: 8px; color: #222; font-size: 11px; line-height: 1.4; }
          .header { text-align: center; margin-bottom: 8px; border-bottom: 2px solid #000; padding-bottom: 6px; }
          .company-name { font-size: 22px; font-weight: 700; letter-spacing: 2px; }
          .info-row { display: flex; justify-content: space-between; margin-bottom: 8px; font-size: 11px; flex-wrap: wrap; gap: 4px; }
          .info-item { padding: 2px 8px; background: #f5f5f5; border: 1px solid #ddd; }
          .info-item strong { margin-right: 4px; }

          table { width: 100%; border-collapse: collapse; margin-bottom: 8px; font-size: 11px; }
          th { background: #222; color: white; padding: 4px 3px; text-transform: uppercase; font-size: 10px; font-weight: 600; text-align: left; white-space: nowrap; }
          td { border-bottom: 1px solid #ccc; padding: 3px; word-wrap: break-word; }
          tr:nth-child(even) { background: #f9f9f9; }

          .totals-row td { font-weight: 700; background: #eee; border-top: 2px solid #000; padding: 5px 3px; }

          .grand-total { text-align: center; margin: 10px 0; padding: 8px; background: #222; color: #fff; font-size: 16px; font-weight: 700; letter-spacing: 1px; }

          .summary { display: flex; justify-content: center; gap: 30px; margin: 8px 0; font-size: 12px; }
          .summary-item { padding: 4px 12px; background: #f0f0f0; border: 1px solid #ccc; }

          .signature-box { display: flex; justify-content: space-between; margin-top: 30px; }
          .sig-line { width: 200px; border-top: 1px solid #333; text-align: center; padding-top: 4px; font-size: 10px; color: #555; }
        </style>
      </head>
      <body>
        <div class="header">
          <div class="company-name">GOODS.CO</div>
        </div>

        <div class="info-row">
          <div class="info-item"><strong>Voucher:</strong> #${voucher.id}</div>
          <div class="info-item"><strong>Vehicle:</strong> ${voucher.vehicleNumber}</div>
          <div class="info-item"><strong>Driver:</strong> ${voucher.driverName || 'N/A'}</div>
          <div class="info-item"><strong>City:</strong> ${voucher.city?.name || ''}</div>
          <div class="info-item"><strong>Date:</strong> ${new Date(voucher.voucherDate).toLocaleDateString()}</div>
        </div>

        <table>
          <thead>
            <tr>
              <th style="width: 24px; text-align: center;">SR</th>
              <th>BILTY#</th>
              <th>DATE</th>
              <th>PARTY</th>
              <th>ITEM</th>
              <th style="text-align: center;">QTY</th>
              <th style="text-align: center;">WT</th>
              <th style="text-align: right;">RENT</th>
              <th style="text-align: right;">LABOR</th>
              <th style="text-align: right;">BB</th>
              <th style="text-align: right;">TT</th>
              <th style="text-align: right;">ADVANCE</th>
              <th style="text-align: right;">NET</th>
            </tr>
          </thead>
          <tbody>
            ${biltyRows}
            <tr class="totals-row">
              <td colspan="8" style="text-align: right;">PAGE TOTALS &rarr;</td>
              <td style="text-align: right;">${totalLabor.toLocaleString()}</td>
              <td></td>
              <td></td>
              <td style="text-align: right;">${totalAdvance.toLocaleString()}</td>
              <td style="text-align: right;">${totalNet.toLocaleString()}</td>
            </tr>
          </tbody>
        </table>

        <div class="grand-total">GRAND TOTAL &rarr; Rs. ${grandAmount.toLocaleString()}</div>

        <div class="summary">
          <div class="summary-item"><strong>Labor Total:</strong> Rs. ${totalLabor.toLocaleString()}</div>
          <div class="summary-item"><strong>Advance Total:</strong> Rs. ${totalAdvance.toLocaleString()}</div>
          <div class="summary-item"><strong>Net Total:</strong> Rs. ${totalNet.toLocaleString()}</div>
        </div>

        <div class="signature-box">
          <div class="sig-line">Prepared By / Operator</div>
          <div class="sig-line">Driver Signature</div>
          <div class="sig-line">Manager Approval</div>
        </div>
      </body>
      </html>
    `;

    // 3. Launch Puppeteer — find Chrome executable
    const fs = require('fs');
    const path = require('path');
    function findChrome() {
      // Try puppeteer's bundled chrome first (with asar fix)
      try {
        const pp = puppeteer.executablePath().replace('app.asar', 'app.asar.unpacked');
        if (fs.existsSync(pp)) return pp;
      } catch {}
      // Common Windows Chrome paths
      const winPaths = [
        process.env.LOCALAPPDATA && path.join(process.env.LOCALAPPDATA, 'Google', 'Chrome', 'Application', 'chrome.exe'),
        'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
        'C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe',
        process.env.LOCALAPPDATA && path.join(process.env.LOCALAPPDATA, 'Chromium', 'Application', 'chrome.exe'),
        // Edge as fallback
        'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
        'C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe',
      ].filter(Boolean);
      for (const p of winPaths) {
        if (fs.existsSync(p)) return p;
      }
      // macOS paths
      const macPaths = [
        '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
        '/Applications/Chromium.app/Contents/MacOS/Chromium',
      ];
      for (const p of macPaths) {
        if (fs.existsSync(p)) return p;
      }
      // Linux
      const linuxPaths = ['/usr/bin/google-chrome', '/usr/bin/chromium-browser', '/usr/bin/chromium'];
      for (const p of linuxPaths) {
        if (fs.existsSync(p)) return p;
      }
      return null;
    }
    const executablePath = findChrome();
    const launchOptions = {
      headless: 'new',
      args: ['--no-sandbox', '--disable-setuid-sandbox', '--disable-gpu'],
    };
    if (executablePath) launchOptions.executablePath = executablePath;
    const browser = await puppeteer.launch(launchOptions);
    const page = await browser.newPage();
    
    await page.setContent(htmlContent, { waitUntil: 'domcontentloaded', timeout: 15000 });

    // Convert Uint8Array to Node Buffer so Express doesn't JSON serialize it!
    const rawPdf = await page.pdf({
      format: 'A4',
      landscape: true, // Wide table needs landscape
      printBackground: true,
      margin: { top: '0.5cm', right: '0.5cm', bottom: '0.5cm', left: '0.5cm' }
    });
    
    const pdfBuffer = Buffer.from(rawPdf);

    await browser.close();

    // 4. Send PDF back as response
    res.set({
      'Content-Type': 'application/pdf',
      'Content-Length': pdfBuffer.length,
      // Change to 'attachment; filename=...' to force download instead of viewing
      'Content-Disposition': `inline; filename=Voucher_${voucher.id}.pdf`
    });

    res.send(pdfBuffer);
    
  } catch (err) {
    console.error('PDF Generation Error:', err);
    res.status(500).json({ error: 'Failed to generate PDF.', details: err.stack || err.message });
  }
});

module.exports = router;
