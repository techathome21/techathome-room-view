const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');

const source = fs.readFileSync('techathome-room-view.js', 'utf8');

function load() {
  const registry = new Map();
  class HTMLElement { attachShadow(){ this.shadowRoot={}; } }
  const context = {
    HTMLElement,
    customElements: { get: n => registry.get(n), define: (n,c) => registry.set(n,c) },
    window: { customCards: [] },
    document: { createElement: n => ({ localName:n }) },
    console: { info(){} },
    CustomEvent: class {}
  };
  vm.runInNewContext(source, context);
  return { registry, cards: context.window.customCards };
}

test('registers the preserved card and visual editor identifiers once', () => {
  const {registry,cards}=load();
  assert.ok(registry.has('techathome-room-view'));
  assert.ok(registry.has('techathome-room-view-editor'));
  assert.equal(cards.filter(c=>c.type==='techathome-room-view').length,1);
});

test('keeps minimum configuration and editor contracts', () => {
  assert.match(source,/getStubConfig\(\)\{return \{area_id:''\}\;\}/);
  assert.match(source,/temperature_entity/);
  assert.match(source,/humidity_entity/);
  assert.match(source,/config-changed/);
});

test('covers native area discovery, registry subscriptions and cleanup', () => {
  for (const token of ['area_registry_updated','device_registry_updated','entity_registry_updated','label_registry_updated']) assert.match(source,new RegExp(token));
  assert.match(source,/for\(const off of this\._off\)off\(\)/);
  assert.match(source,/disabled_by/);
});

test('covers lighting, covers, climate, metrics and unavailable states', () => {
  for (const token of ["['light','switch'].includes(d)","d==='cover'","d==='climate'",'temperature','humidity','Indisponível']) assert.ok(source.includes(token), token);
  assert.match(source,/supported_features/);
});

test('production metadata contains no LAB description', () => {
  const {cards}=load();
  assert.equal(cards[0].description.includes('LAB'),false);
  assert.ok(cards[0].description.includes('1.0.0-rc.2'));
});
