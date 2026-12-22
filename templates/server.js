'use strict';

/**
 * CloudLinux / LiteSpeed Passenger startup wrapper for Next.js standalone apps.
 * Place at /home/CPANEL_USER/nodeapp/server.js
 */
const fs = require('node:fs');
const path = require('node:path');

const envPath = path.join(__dirname, '.env');
if (typeof process.loadEnvFile === 'function' && fs.existsSync(envPath)) {
  process.loadEnvFile(envPath);
}

process.env.NODE_ENV = process.env.NODE_ENV || 'production';
process.env.HOSTNAME = process.env.HOSTNAME || '0.0.0.0';

require('./next-server.js');
