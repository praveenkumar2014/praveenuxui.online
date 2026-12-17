const assert = require('assert');
const fs = require('fs');
const http = require('http');
const path = require('path');
const vm = require('vm');

function fetchUrl(url) {
  return new Promise((resolve, reject) => {
    http.get(url, (res) => {
      const chunks = [];
      res.on('data', (c) => chunks.push(c));
      res.on('end', () => {
        resolve({
          statusCode: res.statusCode,
          headers: res.headers,
          body: Buffer.concat(chunks)
        });
      });
    }).on('error', reject);
  });
}

async function runTests() {
  let passed = 0;
  function test(name, fn) {
    try {
      const res = fn();
      if (res && typeof res.then === 'function') {
        return res.then(() => {
          console.log(`PASS: ${name}`);
          passed++;
        });
      }
      console.log(`PASS: ${name}`);
      passed++;
    } catch (err) {
      console.error(`FAIL: ${name}`);
      throw err;
    }
  }

  // 1. Artifact existence
  await test('Required build files exist', () => {
    for (const file of ['index.html', 'DESIGN_SYSTEMS.md', 'assets/avatar.png', 'scripts/all_systems.json', 'server.cjs', 'robots.txt', 'sitemap.xml', '.env.example']) {
      assert(fs.existsSync(file), `Missing file: ${file}`);
    }
  });

  // 2. Data schema validation
  await test('all_systems.json schema and count', () => {
    const systems = JSON.parse(fs.readFileSync('scripts/all_systems.json', 'utf8'));
    assert(systems.length === 229, `Expected 229 systems, got ${systems.length}`);
    for (const s of systems) {
      assert(typeof s.name === 'string' && s.name.length > 0, 'Invalid name');
      assert(typeof s.url === 'string' && s.url.startsWith('https://'), `Invalid URL for ${s.name}`);
      assert(typeof s.desc === 'string' && s.desc.length > 0, `Invalid desc for ${s.name}`);
      assert(typeof s.category === 'string' && s.category.length > 0, `Invalid category for ${s.name}`);
      assert(/^#[0-9A-Fa-f]{6}$/.test(s.color), `Invalid hex color ${s.color} for ${s.name}`);
      assert(s.source === 'awesome-ios' || s.source === 'getdesign.md', `Invalid source for ${s.name}`);
    }
    const dominos = systems.find(s => s.name === "Domino's");
    assert(dominos, "Domino's should exist in systems");
  });

  // 3. HTML & inline JS syntax validation
  await test('index.html structure and JS syntax', () => {
    const html = fs.readFileSync('index.html', 'utf8');
    assert(html.includes('simulator-preview-stage'), 'Missing live simulator');
    assert(html.includes('praveen_saved_systems'), 'Missing bookmarks logic');
    assert(html.includes('data-set-theme="linear"'), 'Missing theme switcher');
    const scriptMatch = html.match(/<script>([\s\S]*?)<\/script>\s*<\/body>/);
    assert(scriptMatch, 'Inline <script> not found');
    new vm.Script(scriptMatch[1]);
  });

  await test('SEO metadata and structured data are present', () => {
    const html = fs.readFileSync('index.html', 'utf8');
    assert(html.includes('<link rel="canonical" href="https://praveenuxui.online/">'), 'Missing canonical URL');
    assert(html.includes('<meta property="og:image"'), 'Missing Open Graph image');
    const jsonLdMatch = html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/);
    assert(jsonLdMatch, 'Missing JSON-LD profile data');
    const profile = JSON.parse(jsonLdMatch[1]);
    assert.strictEqual(profile['@type'], 'ProfilePage');
    assert.strictEqual(profile.mainEntity.name, 'Praveen Kumar');
  });

  // 4. HTTP endpoints test against running server (or fallback port)
  const port = parseInt(process.env.TEST_PORT || '3001', 10);
  const baseUrl = `http://localhost:${port}`;

  await test(`GET ${baseUrl}/ returns 200 HTML`, async () => {
    const res = await fetchUrl(`${baseUrl}/`);
    assert.strictEqual(res.statusCode, 200);
    assert(res.headers['content-type'].includes('text/html'));
    assert(res.body.toString('utf8').includes('Praveen Kumar'));
  });

  await test(`GET ${baseUrl}/assets/avatar.png returns 200 PNG`, async () => {
    const res = await fetchUrl(`${baseUrl}/assets/avatar.png`);
    assert.strictEqual(res.statusCode, 200);
    assert.strictEqual(res.headers['content-type'], 'image/png');
    assert(res.body.length > 10000);
  });

  await test(`GET ${baseUrl}/DESIGN_SYSTEMS.md returns 200 Markdown`, async () => {
    const res = await fetchUrl(`${baseUrl}/DESIGN_SYSTEMS.md`);
    assert.strictEqual(res.statusCode, 200);
    assert(res.headers['content-type'].includes('text/markdown'));
    assert(res.body.toString('utf8').includes('229+ design systems'));
  });

  await test(`GET ${baseUrl}/does-not-exist returns 404`, async () => {
    const res = await fetchUrl(`${baseUrl}/does-not-exist`);
    assert.strictEqual(res.statusCode, 404);
  });

  await test('Environment and project configuration files are not publicly served', async () => {
    for (const file of ['.env', '.env.example', 'package.json', 'server.cjs', 'scripts/all_systems.json']) {
      const res = await fetchUrl(`${baseUrl}/${file}`);
      assert.strictEqual(res.statusCode, 404, `${file} should not be publicly accessible`);
    }
  });

  await test(`Path traversal protection returns 403 or 404`, async () => {
    const statusCode = await new Promise((resolve, reject) => {
      const req = http.request({ hostname: 'localhost', port, path: '/%2e%2e/package.json', method: 'GET' }, (res) => {
        res.resume();
        resolve(res.statusCode);
      });
      req.on('error', reject);
      req.end();
    });
    assert(statusCode === 403 || statusCode === 404, `Unexpected status ${statusCode}`);
  });

  console.log(`\nAll ${passed} tests passed!`);
}

runTests().catch((err) => {
  console.error(err);
  process.exit(1);
});
