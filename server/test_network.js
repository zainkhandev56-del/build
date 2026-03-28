const axios = require('axios');
const fs = require('fs');

async function testGetPdf() {
  try {
    const loginRes = await axios.post('http://localhost:3001/api/auth/login', {
      username: 'admin',
      password: 'admin123' 
    });
    
    const token = loginRes.data.token;
    console.log('Got token');

    const pdfRes = await axios.get(`http://localhost:3001/api/print/voucher/1?token=${token}`, {
      responseType: 'arraybuffer'
    });

    console.log('PDF response type:', typeof pdfRes.data, Buffer.isBuffer(pdfRes.data));
    console.log('PDF response length:', pdfRes.data.length);
    
    fs.writeFileSync('/tmp/network_get_out.pdf', pdfRes.data);
    
    const head = pdfRes.data.toString('utf8', 0, 100);
    console.log('File Head:', head);
  } catch (err) {
    if (err.response) {
      console.error('API Error:', err.response.data.toString());
    } else {
      console.error(err);
    }
  }
}
testGetPdf();
