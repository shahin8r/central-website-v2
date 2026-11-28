import nextEnv from '@next/env';
import { resolve } from 'node:path';
import { existsSync } from 'node:fs';

// Read-only requests. Verbose diagnostics redact credentials and omit successful response bodies.
const production = process.argv.includes('--production');
const verbose = process.argv.includes('--verbose');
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
// Log the same Request object passed to fetch, not a separately rebuilt example.
const credentialSecrets = [current.basic, current.key, old?.basic, old?.key]
  .filter(Boolean)
  .flatMap(value => {
    const decoded = Buffer.from(value, 'base64').toString('utf8');
    const separator = decoded.indexOf(':');
    return [value, decoded, ...(separator < 0 ? [] : [decoded.slice(0, separator), decoded.slice(separator + 1)])];
  })
  .filter(Boolean)
  .sort((a, b) => b.length - a.length);
function redact(value) {
  let result = String(value);
  for (const secret of credentialSecrets) result = result.split(secret).join('[REDACTED]');
  return result;
}
async function diagnosticFetch(label, input, init) {
  const request = new Request(input, init);
  if (verbose) {
    console.log(`\n[${new Date().toISOString()}] ${label}`);
    console.log(`${request.method} ${request.url}`);
    console.log('Application request headers (fetch may add transport headers):');
    for (const [name, value] of request.headers) {
      console.log(`  ${name}: ${name === 'authorization' ? 'Basic [REDACTED]' : redact(value)}`);
    }
    console.log(`Redirect policy: ${request.redirect}`);
    console.log(`Request body: ${request.body === null ? '(none)' : redact(await request.clone().text())}`);
  }
  const started = Date.now();
  const response = await fetch(request);
  if (verbose) {
    console.log(`Response: HTTP ${response.status} ${response.statusText} (${Date.now() - started} ms)`);
    for (const name of ['date', 'content-type', 'www-authenticate', 'x-request-id', 'request-id', 'x-correlation-id', 'traceparent']) {
      const value = response.headers.get(name);
      if (value) console.log(`  ${name}: ${redact(value)}`);
    }
    if (!response.ok) {
      // Read only a bounded preview and leave the original response for callers.
      const reader = response.clone().body?.getReader();
      const chunks = [];
      let length = 0;
      if (reader) {
        try {
          while (length < 4096) {
            const { value, done } = await reader.read();
            if (done) break;
            const chunk = value.slice(0, 4096 - length);
            chunks.push(Buffer.from(chunk));
            length += chunk.length;
          }
        } finally {
          void reader.cancel().catch(() => {});
        }
      }
      const body = Buffer.concat(chunks).toString('utf8');
      console.log(`Error response body (max 4096 bytes): ${body ? JSON.stringify(redact(body)) : '(empty)'}`);
    } else {
      console.log('Response body: omitted (may contain listing/contact data)');
    }
  }
  return response;
}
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
    const response = await diagnosticFetch(label, 'https://connect.maklare.vitec.net/Estate/GetEstateList', {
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

// Optional read-only module check: yarn vitec:check --viewings ESTATE_ID
const viewingFlag = process.argv.indexOf('--viewings');
if (viewingFlag !== -1) {
  const estateId = process.argv[viewingFlag + 1];
  if (!estateId || estateId.startsWith('--')) {
    console.error('Provide an estate ID after --viewings.');
    process.exitCode = 1;
  } else {
    try {
      const url = `https://connect.maklare.vitec.net/Viewing/${encodeURIComponent(current.customer)}/${encodeURIComponent(estateId)}`;
      const request = new Request(url, {
        method: 'GET',
        headers: { Authorization: `Basic ${current.basic || current.key}`, Accept: 'application/json' },
        redirect: 'error',
      });
      console.log(`Viewing request: ${request.method} ${request.url}`);
      console.log(`Viewing request body: ${request.body === null ? 'none' : 'present'}`);
      console.log(`Viewing Authorization matches estate request: ${request.headers.get('authorization') === `Basic ${current.basic || current.key}`}`);
      console.log(`Customer/estate IDs have surrounding whitespace: ${current.customer !== current.customer.trim() || estateId !== estateId.trim()}`);
      // Check the ID against this customer's active/upcoming/sold list without
      // the municipality filter; never log listing bodies or contact data.
      try {
        const listingResponse = await diagnosticFetch('Customer estate ID check', 'https://connect.maklare.vitec.net/Estate/GetEstateList', {
          method: 'POST',
          headers: { Authorization: request.headers.get('authorization'), 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({ customerId: current.customer, statuses: [{ id: '2' }, { id: '3' }, { id: '4' }] }),
          redirect: 'error', signal: AbortSignal.timeout(15000),
        });
        if (listingResponse.ok) {
          const groups = await listingResponse.json();
          const found = Array.isArray(groups) && groups.some(group => group && typeof group === 'object' &&
            Object.values(group).some(items => Array.isArray(items) && items.some(item => item?.id === estateId)));
          console.log(`Estate ID found in customer estate list (statuses 2/3/4): ${found}`);
          if (!found) console.log('Customer/estate relationship is unconfirmed; the estate may be outside these statuses.');
        } else {
          console.log(`Customer estate ID check: HTTP ${listingResponse.status}`);
          await listingResponse.body?.cancel();
        }
      } catch {
        console.log('Customer estate ID check: unavailable; relationship remains unconfirmed.');
      }
      const response = await diagnosticFetch('Viewing module access', request, {
        redirect: 'error', signal: AbortSignal.timeout(15000),
      });
      console.log(`Viewing module access: HTTP ${response.status}`);
      await response.body?.cancel();
      if (!response.ok) process.exitCode = 1;
    } catch (error) {
      const code = error?.cause?.code;
      console.error(`Viewing module access: ${['EAI_AGAIN', 'ENOTFOUND', 'ECONNREFUSED', 'ETIMEDOUT'].includes(code) ? code : 'network request failed'}`);
      process.exitCode = 1;
    }
  }
}
