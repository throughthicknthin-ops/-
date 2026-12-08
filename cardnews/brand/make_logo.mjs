// 프로필 사진(정사각) 생성: node brand/make_logo.mjs
import { createRequire } from 'node:module';
import path from 'node:path';
import fs from 'node:fs';
import { pathToFileURL } from 'node:url';
const { chromium } = createRequire(import.meta.url)('playwright');
const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const css = ['black-han-sans/index.css', 'dela-gothic-one/index.css']
  .map(p => `<link rel="stylesheet" href="${pathToFileURL(path.join(ROOT, 'node_modules/@fontsource', p)).href}">`).join('');
const logos = {
  ko: { top: '1분', bottom: '심리학', font: "'Black Han Sans'" },
  ja: { top: '1分', bottom: '心理学', font: "'Dela Gothic One'" },
};
const b = await chromium.launch();
const pg = await b.newPage({ viewport: { width: 1080, height: 1080 } });
for (const [k, l] of Object.entries(logos)) {
  const html = `<!doctype html><meta charset="utf-8">${css}<style>
    body{margin:0;width:1080px;height:1080px;background:#ffd400;display:flex;align-items:center;justify-content:center}
    .c{width:820px;height:820px;border-radius:50%;background:#ffd400;display:flex;flex-direction:column;align-items:center;justify-content:center;font-family:${l.font};color:#0b0b0b}
    .t{font-size:300px;line-height:1}.b{font-size:180px;line-height:1.15}
  </style><div class="c"><div class="t">${l.top}</div><div class="b">${l.bottom}</div></div>`;
  const f = path.join(ROOT, 'brand', `_tmp.html`);
  fs.writeFileSync(f, html);
  await pg.goto(pathToFileURL(f).href);
  await pg.evaluate(() => document.fonts.ready);
  await pg.screenshot({ path: path.join(ROOT, 'brand', `profile_${k}.png`) });
  fs.unlinkSync(f);
}
await b.close();
console.log('done');
