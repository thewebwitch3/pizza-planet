/*
  +----------------------------------------------------------------------------+
  | Pizza Planet Ordering Chatbot                                              |
  | Purpose: Handles documentation navigation and interactions.                |
  | Author: Alysha Pursley                                                     |
  | Copyright (c) 2026 Alysha Pursley.                                         |
  | Rights: Proprietary; see LICENSE                                           |
  +----------------------------------------------------------------------------+
*/
'use strict';
document.documentElement.classList.add('js');
const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => [...document.querySelectorAll(selector)];
const search = $('#docs-search');
const sections = $$('[data-doc-section]');
const navLinks = $$('[data-nav]');
const menu = $('#docs-nav');
const toggle = $('#nav-toggle');
const header = $('.site-header');

// The primary website menu follows the same behavior as the ordering site.
const siteToggle = $('.site-header .mobile-toggle');
const siteMenu = $('#mobile-navigation');
function setSiteMenu(open, restoreFocus = false) {
  siteMenu.classList.toggle('open', open);
  siteToggle.setAttribute('aria-expanded', String(open));
  siteToggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  siteToggle.textContent = open ? '✕' : '☰';
  if (restoreFocus) siteToggle.focus();
}
siteToggle.addEventListener('click', () =>
  setSiteMenu(!siteMenu.classList.contains('open'))
);
siteMenu.addEventListener('click', (event) => {
  if (event.target.closest('a')) setSiteMenu(false);
});
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && siteMenu.classList.contains('open'))
    setSiteMenu(false, true);
});
const desktop = window.matchMedia('(min-width: 1024px)');
desktop.addEventListener('change', (event) => {
  if (event.matches) setSiteMenu(false);
});

// Use the CSS breakpoint values for header height; no inline styles are needed under the page CSP.
function openMenu(open) {
  menu.classList.toggle('open', open);
  toggle.setAttribute('aria-expanded', String(open));
  toggle.textContent = open ? 'Close' : 'Menu';
}
toggle.addEventListener('click', () =>
  openMenu(!menu.classList.contains('open'))
);
function setCurrent(id) {
  navLinks.forEach((link) => {
    if (link.dataset.nav === id) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  });
}
function applySearch() {
  const terms = search.value.trim().toLowerCase().split(/\s+/).filter(Boolean);
  let count = 0;
  sections.forEach((section) => {
    const content = section.textContent.toLowerCase();
    const match = terms.every((term) => content.includes(term));
    section.hidden = !match;
    const link = navLinks.find((item) => item.dataset.nav === section.id);
    link.closest('li').hidden = !match;
    if (match) count += 1;
  });
  $$('.nav-group').forEach((group) => {
    group.hidden = ![...group.querySelectorAll('li')].some((li) => !li.hidden);
  });
  $('#search-status').textContent = terms.length
    ? `${count} of ${sections.length} matching sections`
    : `${sections.length} sections`;
  $('#no-results').hidden = count !== 0;
  if (terms.length) openMenu(true);
  updateCurrent();
}
search.addEventListener('input', applySearch);
$('#clear-search').addEventListener('click', () => {
  search.value = '';
  applySearch();
  search.focus();
});
function revealTarget() {
  const id = location.hash.slice(1);
  const section = sections.find((item) => item.id === id);
  if (!section) return;
  if (section.hidden) {
    search.value = '';
    applySearch();
    section.scrollIntoView();
  }
  setCurrent(id);
}
navLinks.forEach((link) =>
  link.addEventListener('click', () => {
    setCurrent(link.dataset.nav);
    openMenu(false);
    const target = document.getElementById(link.dataset.nav);
    if (target) target.focus({ preventScroll: true });
  })
);
menu.addEventListener('keydown', (event) => {
  if (
    event.key === 'Escape' &&
    menu.classList.contains('open') &&
    toggle.offsetParent !== null
  ) {
    openMenu(false);
    toggle.focus();
  }
});
window.addEventListener('hashchange', revealTarget);
let scrollPending = false;
function updateCurrent() {
  const visible = sections.filter((section) => !section.hidden);
  const threshold = header.offsetHeight + 70;
  let current = visible[0];
  visible.forEach((section) => {
    if (section.getBoundingClientRect().top <= threshold) current = section;
  });
  if (
    window.innerHeight + window.scrollY >=
    document.documentElement.scrollHeight - 4
  )
    current = visible.at(-1);
  if (current) setCurrent(current.id);
  else navLinks.forEach((link) => link.removeAttribute('aria-current'));
}
window.addEventListener(
  'scroll',
  () => {
    if (!scrollPending) {
      scrollPending = true;
      requestAnimationFrame(() => {
        updateCurrent();
        scrollPending = false;
      });
    }
  },
  { passive: true }
);
window.addEventListener('resize', updateCurrent);
let toastTimer;
function announce(message) {
  const toast = $('#toast');
  toast.textContent = message;
  toast.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toast.hidden = true;
  }, 3000);
}
async function copy(text) {
  try {
    if (navigator.clipboard && window.isSecureContext)
      await navigator.clipboard.writeText(text);
    else {
      const input = document.createElement('textarea');
      input.value = text;
      input.setAttribute('readonly', '');
      document.body.append(input);
      input.select();
      const copied = document.execCommand('copy');
      input.remove();
      if (!copied) throw new Error('Clipboard unavailable');
    }
    announce('Copied: ' + text);
  } catch {
    announce('Clipboard unavailable. Copy the displayed value manually.');
  }
}
$$('[data-copy]').forEach((button) =>
  button.addEventListener('click', () => copy(button.dataset.copy))
);
$$('[data-copy-code]').forEach((button) =>
  button.addEventListener('click', () =>
    copy(button.closest('.code-block').querySelector('code').textContent)
  )
);
$$('[data-tree]').forEach((button) =>
  button.addEventListener('click', () =>
    $$('#file-tree details').forEach((item) => {
      item.open = button.dataset.tree === 'open';
    })
  )
);
// Pricing snapshot of the current GitHub Pages demo; intentionally independent of its runtime.
const PRICES = Object.freeze({ small: 8.99, medium: 13.99, large: 17.99 });
const TAX = 0.1,
  DELIVERY = 5,
  COUPON_THRESHOLD = 50;
const round = (amount) => Math.round(amount * 100) / 100;
const money = (amount) => `$${amount.toFixed(2)}`;
function calculateTotals(subtotal, delivery, tip) {
  subtotal = round(subtotal);
  const tax = round(subtotal * TAX);
  const fee = delivery ? DELIVERY : 0;
  const cost = round(subtotal + fee);
  const total = round(cost + tax + tip);
  return { subtotal, tax, fee, 'tip-total': tip, cost, total };
}
const lines = $('#pizza-lines');
let nextId = 0;
function addLine(size = 'medium', quantity = 1) {
  const id = ++nextId;
  const row = document.createElement('div');
  row.className = 'pizza-line';
  row.innerHTML = `<div><label for="size-${id}">Size</label><select id="size-${id}" class="line-size"><option value="small">Small · $8.99</option><option value="medium">Medium · $13.99</option><option value="large">Large · $17.99</option></select></div><div><label for="qty-${id}">Qty</label><input id="qty-${id}" class="line-qty" type="number" min="1" max="50" step="1" inputmode="numeric" required></div><button type="button" class="remove" aria-label="Remove pizza line">×</button>`;
  row.querySelector('select').value = size;
  row.querySelector('input').value = quantity;
  row.querySelector('button').addEventListener('click', () => {
    row.remove();
    updateCalculator();
  });
  row.addEventListener('input', updateCalculator);
  row.addEventListener('change', updateCalculator);
  lines.append(row);
  updateCalculator();
  return row;
}
function updateCalculator() {
  const rows = [...lines.children];
  const delivery = $('[name="fulfillment"]:checked').value === 'delivery';
  const tipInput = $('#calc-tip');
  $('#tip-wrap').hidden = !delivery;
  const receipt = $('#receipt-lines');
  receipt.replaceChildren();
  let subtotal = 0,
    valid = true;
  rows.forEach((row, i) => {
    const size = row.querySelector('select').value;
    const qty = row.querySelector('input');
    const quantity = Number(qty.value);
    const ok =
      qty.value !== '' &&
      Number.isInteger(quantity) &&
      quantity >= 1 &&
      quantity <= 50;
    qty.setAttribute('aria-invalid', String(!ok));
    const remove = row.querySelector('button');
    remove.disabled = rows.length === 1;
    remove.setAttribute('aria-label', `Remove pizza line ${i + 1}`);
    const line = document.createElement('div');
    const label = document.createElement('span');
    label.textContent = `#${i + 1} · ${ok ? quantity : '?'} × ${size}`;
    const value = document.createElement('span');
    value.textContent = ok ? money(round(PRICES[size] * quantity)) : '—';
    line.append(label, value);
    receipt.append(line);
    if (ok) subtotal += round(PRICES[size] * quantity);
    else valid = false;
  });
  const tip = delivery ? Number(tipInput.value) : 0;
  const validTip =
    !delivery ||
    (tipInput.value !== '' &&
      /^\d+(\.\d{1,2})?$/.test(tipInput.value) &&
      Number.isFinite(tip) &&
      tip >= 0 &&
      tip <= 200);
  tipInput.setAttribute('aria-invalid', String(!validTip));
  const good = valid && validTip;
  $('#calc-error').textContent = !valid
    ? 'Enter a whole-number quantity from 1 to 50.'
    : !validTip
      ? 'Enter a tip from $0 to $200 with up to two decimal places.'
      : '';
  const totals = calculateTotals(subtotal, delivery, tip);
  Object.entries(totals).forEach(([key, value]) => {
    $(`#calc-${key}`).textContent = good ? money(value) : '—';
  });
  $('#calc-coupon').hidden = !good || totals.total < COUPON_THRESHOLD;
}
$('#add-line').addEventListener('click', () =>
  addLine().querySelector('select').focus()
);
$$('[name="fulfillment"]').forEach((radio) =>
  radio.addEventListener('change', updateCalculator)
);
$('#calc-tip').addEventListener('input', updateCalculator);
function resetCalculator() {
  lines.replaceChildren();
  $('[name="fulfillment"][value="carry out"]').checked = true;
  $('#calc-tip').value = '0';
  addLine('medium', 2);
}
$('#reset-calc').addEventListener('click', resetCalculator);
resetCalculator();
revealTarget();
updateCurrent();
