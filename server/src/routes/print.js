const router = require('express').Router();
const prisma = require('../db');
const puppeteer = require('puppeteer');
const { authMiddleware } = require('../middleware/auth');


// GET /api/print/voucher/:id — Generate Voucher PDF (no auth — read-only)
router.get('/voucher/:id', async (req, res) => {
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

    // 2. Generate HTML
    const biltyRows = voucher.bilties.map((b, i) => {
      const isPaid = b.isPaid;
      const isFree = b.isFree;
      const rent = (isPaid || isFree) ? 0 : (parseFloat(b.rent) || 0);
      const labor = (isPaid || isFree) ? 0 : (parseFloat(b.labor) || 0);
      const charges = (isPaid || isFree) ? 0 : (parseFloat(b.biltyCharges) || 0);
      const advance = (isPaid || isFree) ? 0 : (parseFloat(b.advance) || 0);
      const net = rent + charges + advance + labor;
      const isWeight = b.item?.chargeBy === 'WEIGHT';
      const qty = isWeight ? (parseFloat(b.weightQty) > 0 ? b.weightQty : '—') : b.quantity;
      const wt = isWeight ? b.quantity : (parseFloat(b.weightQty) > 0 ? b.weightQty : '—');
      const tag = isPaid ? '<div style="font-size:8px;font-weight:700;color:#888;text-transform:uppercase;letter-spacing:0.5px">PAID</div>' : (isFree ? '<div style="font-size:8px;font-weight:700;color:#888;text-transform:uppercase;letter-spacing:0.5px">FREE</div>' : '');
      return `
      <tr>
        <td style="text-align:center">${i + 1}</td>
        <td style="font-weight:600">${b.biltyNumber}</td>
        <td>${b.party?.name || ''}</td>
        <td style="text-align:center">${qty}</td>
        <td>${b.item?.name || ''}</td>
        <td style="text-align:center">${wt}</td>
        <td style="text-align:right">${rent.toLocaleString()}</td>
        <td style="text-align:right">${charges.toLocaleString()}</td>
        <td style="text-align:right">${advance.toLocaleString()}</td>
        <td style="text-align:right">${labor.toLocaleString()}</td>
        <td style="text-align:right;font-weight:700">${tag}${net.toLocaleString()}</td>
      </tr>`;
    }).join('');

    // Totals: exclude PAID and FREE bilties (match app logic)
    const unpaidBilties = voucher.bilties.filter(b => !b.isPaid && !b.isFree);
    const totals = unpaidBilties.reduce((acc, b) => ({
      rent: acc.rent + (parseFloat(b.rent)||0),
      labor: acc.labor + (parseFloat(b.labor)||0),
      bb: acc.bb + (parseFloat(b.biltyCharges)||0),
      tt: acc.tt + (parseFloat(b.tt)||0),
      advance: acc.advance + (parseFloat(b.advance)||0),
    }), { rent: 0, labor: 0, bb: 0, tt: 0, advance: 0 });
    const totalNet = totals.rent + totals.labor + totals.bb + totals.tt + totals.advance;
    const deliveryCharges = parseFloat(voucher.deliveryCharges) || 0;
    const laborTip = parseFloat(voucher.laborTip) || 0;
    const vehicleRent = parseFloat(voucher.vehicleRent) || 0;
    const grandAmount = totalNet - deliveryCharges - laborTip - vehicleRent;
    const vDate = new Date(voucher.voucherDate).toLocaleDateString();

    // Truck SVG icon
    const truckSvg = `<svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#222" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2"/><path d="M15 18H9"/><path d="M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.624l-3.48-4.35A1 1 0 0 0 17.52 8H14"/><circle cx="17" cy="18" r="2"/><circle cx="7" cy="18" r="2"/></svg>`;

    const htmlContent = `
      <!DOCTYPE html>
      <html lang="en">
      <head>
        <meta charset="UTF-8">
        <title>Voucher #${voucher.id}</title>
        <style>
          *{margin:0;padding:0;box-sizing:border-box}
          body{font-family:'Arial',sans-serif;padding:20px 24px;color:#222;font-size:12px;line-height:1.5}

          /* Header */
          .header{display:flex;justify-content:space-between;align-items:center;border-bottom:3px solid #222;padding-bottom:10px;margin-bottom:16px}
          .logo-area{display:flex;align-items:center;gap:10px}
          .company-name{font-size:18px;font-weight:800;letter-spacing:0.5px}
          .voucher-label{font-size:18px;font-weight:800;letter-spacing:1px;color:#222}

          /* Voucher Number */
          .voucher-number{text-align:center;margin-bottom:14px;padding:10px 0;border-bottom:2px solid #eee}
          .voucher-number .label{font-size:10px;font-weight:700;text-transform:uppercase;color:#666;letter-spacing:0.8px}
          .voucher-number .value{font-size:22px;font-weight:800;color:#111}

          /* Info Cards */
          .info-section{display:grid;grid-template-columns:1fr 1fr 1fr 1fr;gap:10px;margin-bottom:16px}
          .info-card{padding:10px 16px;background:#f5f5f5;border:1px solid #ddd;border-radius:8px}
          .info-label{font-size:10px;font-weight:700;text-transform:uppercase;color:#666;letter-spacing:0.8px;margin-bottom:2px}
          .info-value{font-size:14px;font-weight:600;color:#111}

          /* Table */
          table{width:100%;border-collapse:collapse;margin-bottom:12px;font-size:11px}
          th{background:#333;color:#fff;padding:7px 6px;text-transform:uppercase;font-size:10px;font-weight:700;text-align:left;white-space:nowrap;letter-spacing:0.5px}
          td{border-bottom:1px solid #ddd;padding:6px;vertical-align:middle}
          tr:nth-child(even){background:#f7f7f7}
          .totals-row td{font-weight:700;background:#eee;border-top:2px solid #333;padding:7px 6px;font-size:12px}

          /* Grand Total */
          .grand-section{margin:16px 0;padding:14px 20px;border:2px solid #222;border-radius:6px}
          .grand-row{display:flex;justify-content:space-between;align-items:center;padding:4px 0;font-size:13px}
          .grand-row.deduction{color:#777}
          .grand-row.deduction .val{color:#c00}
          .grand-row.total{border-top:2px solid #222;margin-top:6px;padding-top:10px}
          .grand-row.total .label{font-size:16px;font-weight:800}
          .grand-row.total .val{font-size:20px;font-weight:800;color:#222}

          /* Signatures */
          .signature-box{display:flex;justify-content:space-between;margin-top:40px}
          .sig-line{width:180px;border-top:1px solid #555;text-align:center;padding-top:6px;font-size:10px;color:#666;font-weight:600}
        </style>
      </head>
      <body>
        <!-- Header -->
        <div class="header">
          <div class="logo-area">
            ${truckSvg}
            <div class="company-name">New Nolakha Goods Transport.Co</div>
          </div>
          <div class="voucher-label">Vehicle Voucher</div>
        </div>

        <!-- Voucher Number — centered on top -->
        <div class="voucher-number">
          <div class="label">Voucher Number</div>
          <div class="value">#${voucher.id}</div>
        </div>

        <!-- Info Cards — 4 rounded boxes -->
        <div class="info-section">
          <div class="info-card">
            <div class="info-label">Date</div>
            <div class="info-value">${vDate}</div>
          </div>
          <div class="info-card">
            <div class="info-label">City</div>
            <div class="info-value">${voucher.city?.name || ''}</div>
          </div>
          <div class="info-card">
            <div class="info-label">Vehicle</div>
            <div class="info-value">${voucher.vehicleNumber}</div>
          </div>
          <div class="info-card">
            <div class="info-label">Driver</div>
            <div class="info-value">${voucher.driverName || 'N/A'}</div>
          </div>
        </div>

        <!-- Table: SR, BILTY#, PARTY, QTY, ITEM, WT, RENT, BB, ADVANCE, LABOR, NET -->
        <table>
          <thead>
            <tr>
              <th style="width:24px;text-align:center">SR</th>
              <th>BILTY#</th>
              <th>PARTY</th>
              <th style="text-align:center">QTY</th>
              <th>ITEM</th>
              <th style="text-align:center">WT</th>
              <th style="text-align:right">RENT</th>
              <th style="text-align:right">BB</th>
              <th style="text-align:right">ADVANCE</th>
              <th style="text-align:right">LABOR</th>
              <th style="text-align:right">NET</th>
            </tr>
          </thead>
          <tbody>
            ${biltyRows}
            <tr class="totals-row">
              <td colspan="6" style="text-align:right">TOTALS &rarr;</td>
              <td></td>
              <td></td>
              <td></td>
              <td style="text-align:right">${totals.labor.toLocaleString()}</td>
              <td style="text-align:right">${totalNet.toLocaleString()}</td>
            </tr>
          </tbody>
        </table>

        <!-- Grand Total with breakdown -->
        <div class="grand-section">
          <div class="grand-row">
            <span class="label">Total Net</span>
            <span class="val" style="font-weight:700">Rs. ${totalNet.toLocaleString()}</span>
          </div>
          ${deliveryCharges > 0 ? `<div class="grand-row deduction"><span class="label">− Delivery Charges</span><span class="val">Rs. ${deliveryCharges.toLocaleString()}</span></div>` : ''}
          ${laborTip > 0 ? `<div class="grand-row deduction"><span class="label">− Labor Tip</span><span class="val">Rs. ${laborTip.toLocaleString()}</span></div>` : ''}
          ${vehicleRent > 0 ? `<div class="grand-row deduction"><span class="label">− Given Rent (Vehicle)</span><span class="val">Rs. ${vehicleRent.toLocaleString()}</span></div>` : ''}
          <div class="grand-row total">
            <span class="label">GRAND TOTAL</span>
            <span class="val">Rs. ${grandAmount.toLocaleString()}</span>
          </div>
        </div>

        <!-- Signatures -->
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
