const fs = require('fs');
const vm = require('vm');
const html = fs.readFileSync('home.html', 'utf8');

// Simple DOM Mock
const elements = new Map();
function getOrCreateElem(id, tag = 'div') {
  if (elements.has(id)) return elements.get(id);
  const el = {
    id,
    tagName: tag.toUpperCase(),
    style: {},
    classList: {
      add: () => {},
      remove: () => {},
      contains: () => false,
      toggle: () => {}
    },
    innerHTML: '',
    innerText: '',
    value: '',
    children: [],
    appendChild: function(c) { this.children.push(c); return c; },
    addEventListener: () => {},
    querySelectorAll: () => [],
    querySelector: () => null,
    setAttribute: () => {},
    getAttribute: () => null,
    focus: () => {},
    blur: () => {}
  };
  elements.set(id, el);
  return el;
}

// Extract element IDs from html
const idMatches = [...html.matchAll(/id=["']([a-zA-Z0-9_\-]+)["']/g)];
idMatches.forEach(m => getOrCreateElem(m[1]));

const doc = {
  getElementById: (id) => getOrCreateElem(id),
  querySelectorAll: (sel) => [],
  querySelector: (sel) => null,
  addEventListener: (event, handler) => {
    if (event === 'DOMContentLoaded') {
      // Run it
      setTimeout(handler, 0);
    }
  },
  createElement: (tag) => ({
    tagName: tag.toUpperCase(),
    style: {},
    classList: { add: () => {}, remove: () => {} },
    innerHTML: '',
    appendChild: () => {}
  }),
  body: getOrCreateElem('body', 'body')
};

const context = {
  window: {
    addEventListener: (event, handler) => {},
    scrollTo: () => {},
    location: { href: '', reload: () => {} }
  },
  document: doc,
  localStorage: {
    store: {},
    getItem: function(k) { return this.store[k] || null; },
    setItem: function(k, v) { this.store[k] = v; }
  },
  sessionStorage: {
    store: { 'hackmate_logged_in_user': 'user-innovator' },
    getItem: function(k) { return this.store[k] || null; },
    setItem: function(k, v) { this.store[k] = v; }
  },
  console: console,
  navigator: { userAgent: 'Mozilla/5.0' },
  setTimeout: setTimeout,
  clearTimeout: clearTimeout,
  setInterval: setInterval,
  clearInterval: clearInterval
};
context.window.document = doc;
context.window.localStorage = context.localStorage;
context.window.sessionStorage = context.sessionStorage;

const scriptMatches = [...html.matchAll(/<script[\s\S]*?>([\s\S]*?)<\/script>/gi)];
const fullScript = scriptMatches.map(m => m[1]).join('\n');

try {
  vm.createContext(context);
  vm.runInContext(fullScript, context);
  console.log('Script ran successfully!');
  
  // Call renderFeedView
  if (context.renderFeedView) {
    context.renderFeedView();
    console.log('renderFeedView ran successfully!');
  }
} catch (e) {
  console.error('CRASHED WITH ERROR:', e);
}
