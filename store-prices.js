// Approved 2026-12-29. See ops/workspace/status.json t27 and PR #61.
// USD cents except Kmong (whole KRW). Payhip uses the unchanged listed prices.
// No cross-store fallback. Etsy shows local prices on its listing.
export const start = Date.parse('2026-12-28T21:45:00+09:00');
export const end = Date.parse('2027-01-07T00:00:00+09:00');
const offers = {
  gumroad: { free: 0, model: 2900, ai: 3900, ghq: 5900, pf: 1900, hosp: 3900 },
  payhip: { free: 0, model: 2900, ai: 3900, ghq: 5900, pf: 1900, hosp: 3900,
    sox: 4900, recon: 900, allaccess: 12900, bundle: 6500 },
  kmong: { allaccess: 129000 }
};
// Do not assume original prices have been restored after expiry.
const sprint = { recon: 500, sox: 2900, pro: 4900, allaccess: 7900, bundle: 6500 };
const singles = ['sox', 'model', 'ai', 'ghq', 'pf', 'hosp', 'recon'];
const usd = cents => 'US$' + (cents / 100).toLocaleString('en-US');

export function amount(store, id, now) {
  if (store === 'gumroad' && now >= start && now < end && Object.hasOwn(sprint, id)) {
    return sprint[id];
  }
  return Object.hasOwn(offers, store) && Object.hasOwn(offers[store], id)
    ? offers[store][id] : null;
}

export function total(store, ids, now) {
  const values = ids.map(id => amount(store, id, now));
  return values.includes(null) ? null : values.reduce((a, b) => a + b, 0);
}

export function priceLabel(store, id, now) {
  if (store === 'etsy') return 'Check local price';
  const value = amount(store, id, now);
  if (value === null) return 'Check current price';
  if (store === 'kmong') return '₩' + value.toLocaleString('en-US');
  if (id === 'free') return store === 'gumroad' ? 'US$0+' : 'Free';
  if (id === 'sox') {
    const pro = amount(store, 'pro', now);
    return 'Toolkit ' + usd(value) + (pro === null ? '' : ' / Pro ' + usd(pro));
  }
  if (id === 'allaccess') {
    const sum = total(store, singles, now);
    if (sum !== null && sum > value) {
      return usd(value) + ' (' + usd(sum) + ' at individual list prices)';
    }
  }
  return usd(value);
}

// STARTER15 eligibility is not publicized or inferred. Keep the separate links
// until all eligible routes and a replacement bundle price are verified.
export function pairNotice(now) {
  const sum = total('gumroad', ['sox', 'model'], now);
  const pair = amount('gumroad', 'bundle', now);
  if (sum === null || pair === null || sum >= pair) {
    return 'Compare the standard Toolkit and 3-Year Model on Gumroad, or view the pair on Payhip.';
  }
  return 'On Gumroad, the standard Toolkit and 3-Year Model cost ' + usd(sum) +
    ' separately before coupons. The bundle costs ' + usd(pair) + '.';
}

if (typeof document !== 'undefined') {
  const links = Array.from(document.querySelectorAll('a[data-offer]'), link => ({
    link, title: link.textContent.trim(), aria: link.getAttribute('aria-label')
  }));
  let timer;
  function refresh() {
    const now = Date.now();
    for (const {link, title, aria} of links) {
      const id = link.dataset.product || link.dataset.umamiEventProduct;
      const basic = link.hasAttribute('data-basic') && id === 'sox'
        ? amount(link.dataset.offer, id, now) : null;
      const suffix = ' · ' + (basic === null ? priceLabel(link.dataset.offer, id, now) : usd(basic));
      link.textContent = title + suffix;
      if (aria) link.setAttribute('aria-label', title + suffix + aria.slice(title.length));
    }
    document.querySelectorAll('[data-pair-notice]').forEach(node => {
      node.textContent = pairNotice(now);
    });
    clearTimeout(timer);
    const next = now < start ? start : end;
    if (next > now) timer = setTimeout(refresh, Math.min(next - now, 2147483647));
  }
  refresh();
  window.addEventListener('pageshow', refresh);
  document.addEventListener('visibilitychange', refresh);
}
