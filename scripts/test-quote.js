const test = require('node:test');
const assert = require('node:assert/strict');
const vm = require('node:vm');
const fs = require('node:fs');
const source = fs.readFileSync(require.resolve('../assets/js/booking-context.js'), 'utf8');

function setup(service, hash = '') {
  let submit;
  const elements = {
    service: { value: '' }, customer: { value: 'Test Customer' },
    notes: { value: 'Roof & deck? #2 + exterior' }, city: { value: 'Gulf Breeze' },
  };
  const ids = {
    'quick-quote': { inert: true, elements, addEventListener(type, fn) { submit = fn; } },
    'full-request': { open: true, addEventListener(type, callback) { this.toggle = callback; } },
    'request-embed': { replaceWith() { delete ids['request-embed']; } },
    'draft-status': {},
  };
  const location = { search: '?service=' + service, hash };
  vm.runInNewContext(source, { location, document: { getElementById: id => ids[id] }, URLSearchParams });
  return { elements, location, ids, submit };
}

test('service context stays editable and web requests can be opened directly', () => {
  const web = setup('property-media', '#full-request');
  assert.equal(web.ids['full-request'].open, true);
  assert.equal(web.ids['request-embed'], undefined);
  const initial = setup('unknown');
  assert.ok(initial.ids['request-embed']);
  initial.ids['full-request'].open = true;
  initial.ids['full-request'].toggle();
  assert.equal(initial.ids['request-embed'], undefined);
  assert.equal(web.elements.service.value, 'Property photography');
  assert.equal(setup('unknown').elements.service.value, '');
});

test('draft is addressed to EAZ and project details are encoded only in the mail body', () => {
  const { elements, ids, location, submit } = setup('construction-progress');
  assert.equal(ids['quick-quote'].inert, false);
  assert.equal(elements.service.value, 'Construction progress');
  let prevented = false;
  submit({ preventDefault() { prevented = true; } });
  assert.ok(prevented);
  const draft = new URL(location.href);
  assert.equal(draft.protocol, 'mailto:');
  assert.equal(draft.pathname, 'info@eazdrones.com');
  assert.deepEqual([...draft.searchParams.keys()], ['subject','body']);
  assert.equal(draft.hash, '');
  assert.ok(draft.searchParams.get('body').includes(elements.notes.value));
  assert.ok(draft.searchParams.get('body').includes(elements.city.value));
  assert.ok(draft.searchParams.get('body').includes(elements.customer.value));
});
