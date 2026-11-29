// Example chart script (from the Gaming and Casino article). Copy it, change SRC and `pages`, run with: node <file>.js
// Renders each chart as a 2x PNG into public/images/articles/ in the site's style: Space Grotesk/Poppins, ink bars, one red highlight.
// Helpers: bars() one value per row · groups() several years per item · lineChart() trends · stacked() parts of a whole.
const { chromium } = require('playwright');
const OUT = require('path').resolve(__dirname, '../../../../public/images/articles') + '/';
const FONTDIR = require('path').resolve(__dirname, '../../../../public/fonts');
// The site's own font files, embedded so the charts render in Space Grotesk and Poppins without any network.
const font = (f) => `data:font/woff2;base64,${require('fs').readFileSync(`${FONTDIR}/${f}`).toString('base64')}`;
const FONTS = `<style>@font-face{font-family:'Space Grotesk';font-weight:300 600;src:url(${font('space-grotesk-300-600-latin.woff2')})}${[300, 400, 500, 600].map((w) => `@font-face{font-family:Poppins;font-weight:${w};src:url(${font(`poppins-${w}-latin.woff2`)})}`).join('')}</style>`;
const CSS = `
:root{--ink:#0A0A0A;--body:#2B2A28;--muted:#5E5A54;--line:#E3DCCF;--sand:#F6F2EA;--sand2:#EFE7DA;--red:#C42F33;--stone:#B5B0A8}
*{box-sizing:border-box;margin:0}
body{font-family:Poppins,sans-serif;color:var(--body);background:#fff;width:720px}
.c{padding:28px 28px 24px;background:var(--sand)}
.k{font-size:10.5px;font-weight:600;letter-spacing:.2em;text-transform:uppercase;color:var(--red)}
.t{font-family:'Space Grotesk',sans-serif;font-size:24px;font-weight:500;letter-spacing:-.02em;color:var(--ink);margin:6px 0 4px;line-height:1.2}
.s{font-size:13px;color:var(--muted);margin-bottom:20px}
.row{display:grid;grid-template-columns:var(--lw,150px) 1fr 92px;align-items:center;gap:14px;padding:7px 0}
.lab{font-size:13.5px;color:var(--ink);font-weight:500}
.track{height:14px;position:relative}
.bar{position:absolute;left:0;top:0;bottom:0;background:var(--ink);border-radius:0 4px 4px 0}
.bar.hi{background:var(--red)}
.val{font-size:13px;color:var(--ink);font-variant-numeric:tabular-nums;text-align:right;white-space:nowrap}
.val b{font-weight:600}
.val span{color:var(--muted)}
.src{margin-top:16px;padding-top:12px;border-top:1px solid var(--line);font-size:11px;color:var(--muted)}
.legend{display:flex;gap:18px;font-size:12px;color:var(--muted);margin:-8px 0 14px}
.legend i{display:inline-block;width:12px;height:12px;border-radius:2px;margin-right:6px;vertical-align:-1px}
.grp{padding:8px 0 12px;border-bottom:1px solid var(--line)}
.grp.last{border-bottom:0}
.gl{font-family:'Space Grotesk',sans-serif;font-size:16px;font-weight:500;color:var(--ink);margin-bottom:4px}
.row2{display:grid;grid-template-columns:44px 1fr 140px;align-items:center;gap:12px;padding:4px 0}
.yr{font-size:12.5px;color:var(--muted);font-variant-numeric:tabular-nums}
`;
const SRC = 'Source: Entrepreneurship in the Gaming and Casino Industry — Research report (Ahmadoff &amp; Company, April 2018), based on Forbes Billionaires.';
const SRCA = SRC.replace('based on Forbes Billionaires.', 'based on Forbes Billionaires. Values read from the report’s charts; approximate.');
function bars({ kicker, title, sub, rows, max, lw }) {
  const m = max ?? Math.max(...rows.map((r) => r[1]));
  return `<div class="c" style="--lw:${lw || 150}px"><div class="k">${kicker}</div><div class="t">${title}</div><div class="s">${sub}</div>
  ${rows.map(([l, v, txt, hi]) => `<div class="row"><div class="lab">${l}</div><div class="track"><div class="bar${hi ? ' hi' : ''}" style="width:${Math.max(0.6, (v / m) * 100)}%"></div></div><div class="val">${txt}</div></div>`).join('')}
  <div class="src">${SRC}</div></div>`;
}


const legend = (items) => `<div class="legend">${items.map(([c, l]) => `<span><i style="background:${c}"></i>${l}</span>`).join('')}</div>`;
function groups({ kicker, title, sub, series, data, max, valFmt, src, hiGroup }) {
  return `<div class="c"><div class="k">${kicker}</div><div class="t">${title}</div><div class="s">${sub}</div>${legend(series)}
  ${data.map(([g, vals], gi) => `<div class="grp${gi === data.length - 1 ? ' last' : ''}"><div class="gl">${g}</div>${vals.map((v, i) => `<div class="row2"><div class="yr">${series[i][1]}</div><div class="track"><div class="bar" style="width:${v ? Math.max(0.8, (v / max) * 100) : 0}%;background:${g === hiGroup && i === vals.length - 1 ? 'var(--red)' : series[i][0]}"></div></div><div class="val">${valFmt(v)}</div></div>`).join('')}</div>`).join('')}
  <div class="src">${src || SRC}</div></div>`;
}
function lineChart({ kicker, title, sub, years, lines, max, step, unit, src, labelW }) {
  const W = 664, H = 300, L = 36, R = labelW || 150, T = 10, B = 30;
  const x = (i) => L + (i * (W - L - R)) / (years.length - 1), y = (v) => T + (1 - v / max) * (H - T - B);
  const ticks = []; for (let v = 0; v <= max; v += step) ticks.push(v);
  const grid = ticks.map((v) => `<line x1="${L}" x2="${W - R}" y1="${y(v)}" y2="${y(v)}" stroke="#E3DCCF" stroke-width="1"/><text x="${L - 8}" y="${y(v) + 4}" text-anchor="end" font-size="11" fill="#5E5A54">${v}</text>`).join('');
  const xl = years.map((yr, i) => `<text x="${x(i)}" y="${H - 8}" text-anchor="middle" font-size="11.5" fill="#5E5A54">${yr}</text>`).join('');
  const last = years.length - 1;
  const paths = lines.map(([n, vs, c, dy]) => `<polyline fill="none" stroke="${c}" stroke-width="2.5" stroke-linejoin="round" points="${vs.map((v, i) => `${x(i)},${y(v)}`).join(' ')}"/>${vs.map((v, i) => `<circle cx="${x(i)}" cy="${y(v)}" r="4.5" fill="${c}" stroke="#F6F2EA" stroke-width="2"/>`).join('')}<text x="${x(last) + 12}" y="${y(vs[last]) + 4 + (dy || 0)}" font-size="12.5" font-weight="600" fill="#0A0A0A">${n} · ${unit(vs[last])}</text>`).join('');
  return `<div class="c"><div class="k">${kicker}</div><div class="t">${title}</div><div class="s">${sub}</div>
  <svg width="${W}" height="${H}" style="font-family:Poppins,sans-serif;display:block">${grid}${xl}${paths}</svg><div class="src">${src || SRC}</div></div>`;
}
function stacked({ kicker, title, sub, rows, max, parts, valFmt, src, lw, top }) {
  return `<div class="c" style="--lw:${lw || 70}px"><div class="k">${kicker}</div><div class="t">${title}</div><div class="s">${sub}</div>${legend(parts)}${top || ''}
  ${rows.map(([l, vals]) => `<div class="row"><div class="lab">${l}</div><div class="track" style="display:flex;gap:2px">${vals.map((v, i) => v ? `<div style="height:14px;width:${(v / max) * 100}%;background:${parts[i][0]};border-radius:${i === 0 ? '4px 0 0 4px' : '0'}${i === vals.length - 1 ? ';border-radius:0 4px 4px 0' : ''}"></div>` : '').join('')}</div><div class="val">${valFmt(vals)}</div></div>`).join('')}
  <div class="src">${src || SRC}</div></div>`;
}

var pages = {
  'gm-2018-industries.png': groups({
    kicker: 'Regeneration', title: 'Gaming and casinos fell, then came back', sub: 'Share of all billionaires by source industry, 2000, 2010 and 2018 (%)',
    series: [['#D9D0C1', '2000'], ['var(--stone)', '2010'], ['var(--ink)', '2018']],
    data: [['Gaming &amp; casinos', [3.6, 1.2, 1.9]], ['Technology', [11.0, 8.0, 10.9]], ['Real estate', [5.5, 9.0, 9.0]], ['Manufacturing', [0.7, 0.6, 1.2]]],
    max: 12, valFmt: (v) => `<b>${v.toFixed(1)}%</b>`, hiGroup: 'Gaming &amp; casinos', src: SRCA,
  }),
  'gm-2018-countries.png': (() => {
    const rows = [['United States', 1, 9, 1], ['South Korea', 0, 7], ['Japan', 6, 6], ['Hong Kong', 1, 4], ['China', 0, 3], ['Malaysia', 1, 2], ['Australia', 0, 2], ['United Kingdom', 0, 2], ['Greece', 1, 0], ['Eight other countries', 0, 8]];
    const w = (v) => (v ? Math.max(1, (v / 10) * 100) : 0);
    return `<div class="c" style="--lw:160px"><div class="k">Geography</div><div class="t">From Japan to the United States and Korea</div><div class="s">Gaming and casino billionaires by country, 2000 and 2018</div>${legend([['var(--stone)', '2000'], ['var(--ink)', '2018']])}
    ${rows.map(([l, a, b, hi]) => `<div class="row"><div class="lab">${l}</div><div class="track" style="height:20px"><div class="bar" style="top:0;bottom:auto;height:8px;width:${w(a)}%;background:var(--stone)"></div><div class="bar${hi ? ' hi' : ''}" style="top:11px;bottom:auto;height:9px;width:${w(b)}%"></div></div><div class="val"><span>${a} →</span> <b>${b}</b></div></div>`).join('')}
    <div class="src">${SRC} Eight other countries in 2018: Austria, Canada, France, Germany, Israel, Singapore, Spain and Sweden, one billionaire each.</div></div>`;
  })(),
  'gm-2018-online.png': stacked({
    kicker: 'The rise of online gaming', title: 'Online and tech now hold two-fifths of the wealth', sub: 'Wealth of gaming and casino billionaires, $bn, split into casinos and online gaming, games and technology (approx.)',
    parts: [['var(--ink)', 'Casinos'], ['var(--red)', 'Online gaming, games &amp; tech']],
    rows: [['1996', [9, 6]], ['2000', [11, 18]], ['2005', [34, 11]], ['2010', [19, 15]], ['2015', [75, 38]], ['2016', [58, 39]], ['2017', [72, 55]], ['2018', [100, 71]]],
    max: 175, valFmt: ([a, b]) => `<b>$${a + b}bn</b>`, src: SRCA, lw: 60,
  }),
  'gm-2018-entry.png': lineChart({
    kicker: 'Wealth concentration', title: 'The richest is far ahead of the rest', sub: 'Net worth of the richest, the second-richest, and the threshold for the top 3 and top 10, $bn (approx.)',
    years: [2005, 2010, 2015, 2016, 2017, 2018],
    lines: [['The richest', [15.5, 9.2, 31.3, 25.1, 30.3, 38.3], '#C42F33'], ['Second', [8.8, 5.3, 13.5, 7.9, 12.1, 20.0], '#0A0A0A'], ['Top 3', [4.7, 4.2, 6.6, 7.6, 7.1, 8.1], '#5E5A54', -2], ['Top 10', [1.3, 1.4, 3.3, 3.2, 3.5, 4.7], '#9C968D', 6]],
    max: 40, step: 10, unit: (v) => `$${v}bn`, src: SRCA,
  }),
  'gm-2018-source.png': stacked({
    kicker: 'Demographics', title: 'One in five is now part of a family business', sub: 'Gaming and casino billionaires by source of wealth, and their average age',
    parts: [['var(--red)', 'Family business'], ['var(--ink)', 'Self-made']],
    rows: [['2010', [0, 12]], ['2015', [4, 26]], ['2016', [5, 24]], ['2017', [7, 30]], ['2018', [8, 35]]],
    max: 45, valFmt: ([a, b]) => `<b>${a + b}</b> <span>· ${a} family</span>`, lw: 60,
    top: `<div style="display:flex;justify-content:space-between;gap:6px;margin:0 0 16px;padding:12px 14px;background:#fff;border-radius:4px">${[['1996', 69], ['2000', 68], ['2005', 74], ['2010', 74], ['2015', 61], ['2016', 57], ['2017', 60], ['2018', 61]].map(([y, a]) => `<div style="text-align:center"><div style="font-family:'Space Grotesk',sans-serif;font-size:18px;font-weight:500;color:#0A0A0A">${a}</div><div style="font-size:10.5px;color:#5E5A54">${y}</div></div>`).join('')}</div><div style="font-size:11px;color:#5E5A54;margin:-10px 0 14px">Average age, years</div>`,
  }),
  'gm-2018-politics.png': bars({
    kicker: 'Political connectivity', title: 'Casino owners are the political ones', sub: 'Gaming and casino billionaires by political affinity',
    rows: [['Not active in politics', 91, '<b>91%</b>'], ['Highly connected with politicians', 5, '<b>5%</b>', 1], ['Holds a political position', 4, '<b>4%</b>', 1]], lw: 230,
  }),
  'gm-2018-marriage.png': groups({
    kicker: 'Family and business', title: 'Divorce is three times more common', sub: 'Marriage life-cycle of billionaires: gaming and casino industry versus all industries (%)',
    series: [['var(--stone)', 'All'], ['var(--ink)', 'Gaming']],
    data: [['Married once', [82, 68]], ['Divorced once', [5, 16]], ['Married twice or more', [9, 8]], ['Never married', [3, 5]], ['Divorced twice or more', [1, 3]]],
    max: 85, valFmt: (v) => `<b>${v}%</b>`, hiGroup: 'Divorced once',
  }),
};
(async () => {
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 720, height: 600 }, deviceScaleFactor: 2 });
  for (const [file, html] of Object.entries(pages)) {
    await p.setContent(`<html><head>${FONTS}<style>${CSS}</style></head><body>${html}</body></html>`, { waitUntil: 'networkidle' });
    await p.evaluate(() => document.fonts.ready);
    const el = await p.$('.c');
    await el.screenshot({ path: OUT + file });
    console.log('wrote', file);
  }
  await b.close();
})();
