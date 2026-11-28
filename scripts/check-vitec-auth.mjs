import nextEnv from '@next/env';
import { resolve } from 'node:path';
import { existsSync } from 'node:fs';

// Read-only requests; never log credentials, API bodies, or raw errors.
const production = process.argv.includes('--production');
const quiet = { info() {}, error() {} };
const inherited = ['VITEC_USERNAME', 'VITEC_PASSWORD', 'VITEC_AUTH_KEY', 'VITEC_CUSTOMER_ID']
  .filter(key => process.env[key] !== undefined);
function configuration(directory) {
  const loaded = nextEnv.loadEnvConfig(directory, !production, quiet, true);
  const env = { ...loaded.combinedEnv };
  const basic = env.VITEC_USERNAME && env.VITEC_PASSWORD
    ? Buffer.from(`${env.VITEC_USERNAME}:${env.VITEC_PASSWORD}`).toString('base64') : undefined;
  return { basic, key: env.VITEC_AUTH_KEY, customer: env.VITEC_CUSTOMER_ID || 'M10076',
    files: loaded.loadedEnvFiles.map(file => file.path) };
}
const current = configuration(process.cwd());
const oldDirectory = resolve(process.cwd(), '../website');
const old = existsSync(oldDirectory) ? configuration(oldDirectory) : undefined;
console.log(`Environment: ${production ? 'production' : 'development'}`);
console.log(`Inherited environment overrides: ${inherited.join(', ') || 'none'}`);
console.log(`New site env files: ${current.files.join(', ') || 'none'}`);
console.log(`Client credential source: ${current.basic ? 'username/password' : current.key ? 'auth key' : 'missing'}`);
if (current.basic && current.key) console.log(`Credential sources agree: ${current.basic === current.key}`);
if (old) {
  console.log(`Old site env files: ${old.files.join(', ') || 'none'}`);
  console.log(`Old/new auth keys agree: ${old.key === current.key}`);
  console.log(`New customer matches old site's hardcoded customer: ${current.customer === 'M10076'}`);
}
async function check(label, credential, legacy = false) {
  if (!credential) {
    console.log(`${label}: missing credentials`);
    process.exitCode = 1;
    return;
  }
  try {
    const response = await fetch('https://connect.maklare.vitec.net/Estate/GetEstateList', {
      method: 'POST',
      headers: { Authorization: `Basic ${credential}`, 'Content-Type': 'application/json',
        ...(legacy ? {} : { Accept: 'application/json' }) },
      body: JSON.stringify({ customerId: legacy ? 'M10076' : current.customer,
        statuses: legacy ? [{ id: 3 }, { id: 2 }, { id: 4 }] : [{ id: '2' }, { id: '3' }, { id: '4' }],
        countyMunicipalityCode: '1480' }),
      ...(legacy ? {} : { redirect: 'error' }),
      signal: AbortSignal.timeout(15000),
    });
    console.log(`${label}: HTTP ${response.status}`);
    await response.body?.cancel();
    if (!response.ok) process.exitCode = 1;
  } catch (error) {
    const code = error?.cause?.code;
    console.error(`${label}: ${['EAI_AGAIN', 'ENOTFOUND', 'ECONNREFUSED', 'ETIMEDOUT'].includes(code) ? code : 'network request failed'}`);
    process.exitCode = 1;
  }
}
await check('New client request / new environment', current.basic || current.key);
await check('Exact old request / new environment', current.key, true);
if (old) await check('Exact old request / old environment', old.key, true);
