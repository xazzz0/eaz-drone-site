const test = require('node:test');
const assert = require('node:assert/strict');
const vm = require('node:vm');
const fs = require('node:fs');
const source = fs.readFileSync(require.resolve('../assets/js/booking-context.js'), 'utf8');
const page = fs.readFileSync(require.resolve('../pages/booking.html'), 'utf8');

function setup(search) {
  const link = { href: page.match(/id="open-request" href="([^"]+)"/)[1] };
  const frames = [];
  const ids = { 'open-request': link, 'full-request': { appendChild: frame => frames.push(frame) } };
  const document = {
    createElement(tag) { assert.equal(tag, 'iframe'); return {}; },
    getElementById: id => ids[id],
  };
  vm.runInNewContext(source, { location: { search }, document, URL, URLSearchParams });
  assert.equal(frames.length, 1);
  assert.ok(frames[0].title);
  const frame = new URL(frames[0].src);
  assert.equal(frame.searchParams.get('embedded'), 'true');
  frame.searchParams.delete('embedded');
  assert.equal(frame.href, link.href);
  return frame;
}

test('web form loads immediately and the standalone link works without scripts', () => {
  assert.doesNotMatch(page, /<details|quick-quote|mailto:[^"]*\?/);
  assert.doesNotMatch(source, /mailto:/);
  const url = setup('');
  assert.equal(url.origin, 'https://docs.google.com');
  assert.match(url.pathname, /^\/forms\/d\/e\/[\w-]+\/viewform$/);
  assert.equal(url.search, '');
});

test('only known project types are carried into Google Forms', () => {
  const project = 'entry.2121460144';
  assert.equal(setup('?service=construction-progress').searchParams.get(project), 'Construction Progress Photography');
  assert.equal(setup('?service=property-media').searchParams.get(project), 'Real Estate Photography & Videography');
  assert.equal(setup('?service=other&entry.2121460144=untrusted').search, '');
});
