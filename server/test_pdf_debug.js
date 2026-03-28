const puppeteer = require('puppeteer');
const fs = require('fs');
const path = require('path');

async function debugPDF() {
  try {
    const executablePath = puppeteer.executablePath().replace('app.asar', 'app.asar.unpacked');
    console.log('Using executablePath:', executablePath);
    
    const browser = await puppeteer.launch({ 
      headless: 'new',
      executablePath,
      args: ['--no-sandbox', '--disable-setuid-sandbox'] 
    });
    
    const page = await browser.newPage();
    const html = `<html><body><h1>Test PDF Backend Gen</h1></body></html>`;
    
    await page.setContent(html, { waitUntil: 'networkidle0' });

    const pdfBuffer = await page.pdf({
      format: 'A4',
      landscape: true,
      printBackground: true,
      margin: { top: '10mm', right: '10mm', bottom: '10mm', left: '10mm' }
    });

    await browser.close();
    
    fs.writeFileSync('test_output.pdf', pdfBuffer);
    console.log('Successfully wrote test_output.pdf, size:', pdfBuffer.length);
    
    const head = pdfBuffer.slice(0, 50).toString('utf8');
    console.log('PDF Header characters:', head);
  } catch (err) {
    console.error('Test failed:', err);
  }
}

debugPDF();
