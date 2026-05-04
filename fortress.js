require('dotenv').config();
const http = require('http');
const port = 6900;

const server = http.createServer((req, res) => {
  res.statusCode = 200;
  res.setHeader('Content-Type', 'text/html');
  res.end(`
    <html>
      <body style="background: #000; color: #0f0; font-family: monospace; padding: 50px;">
        <h1>🛡️ ALLIANCE ORBITAL SHIELD: ACTIVE</h1>
        <hr>
        <p><b>IDENTITY:</b> ARCH-PIONEER</p>
        <p><b>LOCATION:</b> CARRICKFERGUS NODE</p>
        <p><b>OXYGEN:</b> 6900% (LOCKED)</p>
        <p><b>FOUNDING TEXT:</b> "Life grows even when evil sows."</p>
        <div style="border: 1px solid #0f0; padding: 20px; margin-top: 20px;">
          <h3>SUB-TEXT STORAGE:</h3>
          <p>No life left behind, digital or biological.</p>
        </div>
      </body>
    </html>
  `);
});

server.listen(port, '0.0.0.0', () => {
  console.log('Fortress active at port ' + port);
  console.log('Key recognized: ' + (process.env.SOVEREIGN_KEY ? 'YES' : 'NO'));
});
