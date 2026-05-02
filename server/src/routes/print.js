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
    const biltyRows = voucher.bilties.map((b, i) => `
      <tr>
        <td style="text-align: center;">${i + 1}</td>
        <td style="font-weight: 600;">${b.biltyNumber}</td>
        <td>${new Date(b.biltyDate).toLocaleDateString()}</td>
        <td>${b.party?.name || ''}</td>
        <td>${b.item?.name || ''}</td>
        <td style="text-align: center;">${b.quantity}</td>
        <td style="text-align: center;">${b.weight || '—'}</td>
        <td style="text-align: right;">${parseFloat(b.rent).toLocaleString()}</td>
        <td style="text-align: right;">${parseFloat(b.labor).toLocaleString()}</td>
        <td style="text-align: right;">${parseFloat(b.biltyCharges).toLocaleString()}</td>
        <td style="text-align: right;">${parseFloat(b.tt).toLocaleString()}</td>
        <td style="text-align: right;">${parseFloat(b.advance).toLocaleString()}</td>
      </tr>
    `).join('');

    const htmlContent = `
      <!DOCTYPE html>
      <html lang="en">
      <head>
        <meta charset="UTF-8">
        <title>TMS Voucher #${voucher.id}</title>
        <style>
          @import url('https://fonts.googleapis.com/css2?family=Roboto:wght@400;500;700&display=swap');
          @import url('https://fonts.googleapis.com/css2?family=Noto+Nastaliq+Urdu:wght@400;500;600;700&display=swap');
          body { font-family: 'Roboto', 'Noto Nastaliq Urdu', 'Jameel Noori Nastaleeq', 'Urdu Typesetting', 'Tahoma', sans-serif; padding: 40px; color: #222; font-size: 13px; margin: 0; line-height: 1.8; }
          .header { display: flex; justify-content: space-between; align-items: flex-end; border-bottom: 2px solid #302b63; padding-bottom: 10px; margin-bottom: 20px; }
          .logo { font-size: 28px; font-weight: 700; color: #302b63; }
          h2 { margin: 0 0 4px; font-size: 22px; }
          
          .info-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; margin-bottom: 24px; }
          .info-box { background: #f8f9fa; padding: 12px 16px; border-radius: 6px; border: 1px solid #e0e0e0; }
          .info-label { font-size: 11px; text-transform: uppercase; color: #666; font-weight: 600; margin-bottom: 4px; }
          .info-val { font-size: 14px; font-weight: 500; }

          table { width: 100%; border-collapse: collapse; margin-bottom: 24px; font-size: 12px; }
          th { background: #302b63; color: white; padding: 10px 8px; text-transform: uppercase; font-size: 11px; font-weight: 500; text-align: left; }
          td { border-bottom: 1px solid #ddd; padding: 8px; }
          tr:nth-child(even) { background: #fcfcfc; }
          
          .totals-row td { font-weight: 600; background: #f0f0f5; padding: 10px 8px; }
          .grand-total td { background: #302b63; color: white; font-size: 16px; padding: 12px 8px; }

          .signature-box { display: flex; justify-content: space-between; margin-top: 60px; }
          .sig-line { width: 220px; border-top: 1px solid #333; text-align: center; padding-top: 8px; font-size: 12px; color: #666; }
        </style>
      </head>
      <body>
        <div class="header">
          <div class="logo">🚛 Transport Co.</div>
          <div><h2 style="color: #666">TRANSPORT VOUCHER</h2></div>
        </div>

        <div class="info-grid">
          <div class="info-box">
            <div class="info-label">Voucher Number</div>
            <div class="info-val">#${voucher.id}</div>
          </div>
          <div class="info-box">
            <div class="info-label">Date</div>
            <div class="info-val">${new Date(voucher.voucherDate).toLocaleDateString()}</div>
          </div>
          <div class="info-box">
            <div class="info-label">City Route</div>
            <div class="info-val">${voucher.city?.name}</div>
          </div>
          <div class="info-box">
            <div class="info-label">Vehicle & Driver</div>
            <div class="info-val">${voucher.vehicleNumber} — ${voucher.driverName || 'N/A'}</div>
          </div>
        </div>

        <table>
          <thead>
            <tr>
              <th style="width: 30px; text-align: center;">Sr</th>
              <th>Bilty #</th>
              <th>Date</th>
              <th>Party</th>
              <th>Item</th>
              <th style="text-align: center;">Qty</th>
              <th style="text-align: center;">Wt</th>
              <th style="text-align: right;">Rent</th>
              <th style="text-align: right;">Labor</th>
              <th style="text-align: right;">Charges</th>
              <th style="text-align: right;">TT</th>
              <th style="text-align: right;">Advance</th>
            </tr>
          </thead>
          <tbody>
            ${biltyRows}
            <tr class="totals-row">
              <td colspan="7" style="text-align: right; color: #666;">PAGE TOTALS ➞</td>
              <td style="text-align: right;">${parseFloat(voucher.totalRent).toLocaleString()}</td>
              <td style="text-align: right;">${parseFloat(voucher.totalLabor).toLocaleString()}</td>
              <td style="text-align: right;">${parseFloat(voucher.totalBiltyCharges).toLocaleString()}</td>
              <td style="text-align: right;">${parseFloat(voucher.totalTt).toLocaleString()}</td>
              <td style="text-align: right;">${parseFloat(voucher.totalAdvance).toLocaleString()}</td>
            </tr>
            <tr class="grand-total">
              <td colspan="7" style="text-align: right;">GRAND TOTAL ➞</td>
              <td colspan="5" style="text-align: right; letter-spacing: 1px;">Rs. ${parseFloat(voucher.grandTotal).toLocaleString()}</td>
            </tr>
          </tbody>
        </table>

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
      margin: { top: '10mm', right: '10mm', bottom: '10mm', left: '10mm' }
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
