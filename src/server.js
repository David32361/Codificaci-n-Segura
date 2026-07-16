require('dotenv').config({ quiet: true });

const https = require('https');
const app = require('./app');
const { getHttpsCredentials } = require('./utils/httpsCredentials');

const port = process.env.PORT || 3443;

async function main() {
  const credentials = await getHttpsCredentials();

  https.createServer(credentials, app).listen(port, () => {
    console.log(`Servidor HTTPS escuchando en https://localhost:${port}`);
  });
}

main().catch((error) => {
  console.error('No se pudo iniciar el servidor HTTPS:', error);
  process.exit(1);
});
