const https = require('https');
const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

const POSTGRES_URL = 'https://get.enterprisedb.com/postgresql/postgresql-14.10-1-windows-x64-binaries.zip';
const RESOURCES_DIR = path.join(__dirname, '../resources');
const POSTGRES_DIR = path.join(RESOURCES_DIR, 'postgres');
const ZIP_PATH = path.join(RESOURCES_DIR, 'postgres.zip');

if (!fs.existsSync(RESOURCES_DIR)) fs.mkdirSync(RESOURCES_DIR, { recursive: true });

async function downloadPostgres() {
  if (fs.existsSync(POSTGRES_DIR) && fs.existsSync(path.join(POSTGRES_DIR, 'bin/postgres.exe'))) {
    console.log('✅ PostgreSQL portable binaries already exist.');
    return;
  }

  console.log('⬇️ Downloading PostgreSQL 14 for Windows (this may take a minute)...');
  
  return new Promise((resolve, reject) => {
    const file = fs.createWriteStream(ZIP_PATH);
    https.get(POSTGRES_URL, (response) => {
      if (response.statusCode !== 200) {
        return reject(new Error(`Failed to download: ${response.statusCode}`));
      }
      response.pipe(file);
      file.on('finish', () => {
        file.close();
        console.log('✅ Download complete.');
        
        console.log('📦 Extracting...');
        try {
          // On Mac we can use unzip
          execSync(`unzip -q ${ZIP_PATH} -d ${RESOURCES_DIR}`);
          // EnterpriseDB extracts to a 'pgsql' folder, rename it to 'postgres'
          if (fs.existsSync(path.join(RESOURCES_DIR, 'pgsql'))) {
            fs.renameSync(path.join(RESOURCES_DIR, 'pgsql'), POSTGRES_DIR);
          }
          fs.unlinkSync(ZIP_PATH);
          console.log('✅ Extracted to resources/postgres');
          resolve();
        } catch (err) {
          console.error('❌ Extraction failed:', err);
          reject(err);
        }
      });
    }).on('error', (err) => {
      fs.unlinkSync(ZIP_PATH);
      reject(err);
    });
  });
}

downloadPostgres().catch(console.error);
