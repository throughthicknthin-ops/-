// 카드뉴스 렌더러: posts.json → output/<id>/<lang>/slide_N.png + caption.txt
// 사용법: node render.mjs [posts.json]
import { createRequire } from 'node:module';
const { chromium } = createRequire(import.meta.url)('playwright'); // 사전 설치된 전역 playwright 사용
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const ROOT = path.dirname(new URL(import.meta.url).pathname);
const postsFile = path.resolve(process.argv[2] || path.join(ROOT, 'posts.json'));
const cfg = JSON.parse(fs.readFileSync(postsFile, 'utf8'));
const W = 1080, H = 1350; // 인스타 4:5 세로형

const FONT = {
  ko: { title: "'Black Han Sans'", body: "'Noto Sans KR'" },
  ja: { title: "'Dela Gothic One'", body: "'Noto Sans JP'" },
};
const fontCss = ['black-han-sans', 'dela-gothic-one', 'noto-sans-kr/400.css', 'noto-sans-kr/700.css', 'noto-sans-jp/400.css', 'noto-sans-jp/700.css']
  .map(p => pathToFileURL(path.join(ROOT, 'node_modules/@fontsource', p.endsWith('.css') ? p : p + '/index.css')).href)
  .map(h => `<link rel="stylesheet" href="${h}">`).join('');

const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const fileUrl = p => pathToFileURL(path.resolve(ROOT, p)).href;
const brand = lang => cfg.accounts?.[lang] || {};

function logoHtml(lang) {
  const b = brand(lang);
  if (b.logo && fs.existsSync(path.resolve(ROOT, b.logo))) return `<img class="logo" src="${fileUrl(b.logo)}"><div class="handle withlogo">${esc(b.handle || '')}</div>`;
  return `<div class="handle">${esc(b.handle || '')}</div>`;
}

const baseCss = (lang) => `
  *{margin:0;padding:0;box-sizing:border-box}
  body{width:${W}px;height:${H}px;background:#0b0b0b;color:#fff;overflow:hidden;font-family:${FONT[lang].body},sans-serif}
  .logo{position:absolute;top:44px;left:48px;height:72px;border-radius:50%;border:3px solid #555}
  .handle.withlogo{left:136px;top:62px}
  .handle{position:absolute;top:48px;left:52px;font-weight:700;font-size:30px;opacity:.9;letter-spacing:.5px}
  .tag{display:inline-block;background:#e11d2a;color:#fff;font-family:${FONT[lang].title};font-size:40px;padding:6px 22px;margin-bottom:26px}
  .accent{color:#ffd400}
`;

function coverHtml(post, lang) {
  const c = post[lang];
  if (!post.image) return typoCoverHtml(post, lang);
  return `<!doctype html><html><head><meta charset="utf-8">${fontCss}<style>${baseCss(lang)}
    .bg{position:absolute;inset:0 0 auto 0;height:${H * 0.66}px;background:url('${fileUrl(post.image)}') center/cover;filter:saturate(.9)}
    .fade{position:absolute;inset:0;background:linear-gradient(180deg,rgba(0,0,0,.25) 0%,rgba(0,0,0,0) 20%,rgba(0,0,0,0) 42%,#0b0b0b 66%)}
    .text{position:absolute;left:64px;right:64px;bottom:120px;text-align:center}
    h1{font-family:${FONT[lang].title};font-weight:400;font-size:${c.titleSize || (lang === 'ja' ? 74 : 92)}px;line-height:1.2;word-break:keep-all;text-shadow:0 4px 18px rgba(0,0,0,.6)}
    .swipe{position:absolute;bottom:46px;right:56px;font-size:28px;opacity:.7}
  </style></head><body>
    <div class="bg"></div><div class="fade"></div>${logoHtml(lang)}
    <div class="text">${c.tag ? `<div class="tag">${esc(c.tag)}</div>` : ''}<h1>${c.title}</h1></div>
    <div class="swipe">${lang === 'ja' ? 'スワイプ →' : '넘겨보기 →'}</div>
  </body></html>`;
}


function typoCoverHtml(post, lang) {
  const c = post[lang];
  return `<!doctype html><html><head><meta charset="utf-8">${fontCss}<style>${baseCss(lang)}
    .wrap{position:absolute;left:80px;right:80px;top:50%;transform:translateY(-50%)}
    .kicker{font-size:40px;font-weight:700;opacity:.75;margin-bottom:34px}
    h1{font-family:${FONT[lang].title};font-weight:400;font-size:${c.titleSize || (lang === 'ja' ? 96 : 112)}px;line-height:1.18;word-break:keep-all}
    .sub{margin-top:44px;font-size:44px;font-weight:700;color:#bbb}
    .emoji{font-size:150px;margin-bottom:30px}
    .swipe{position:absolute;bottom:46px;right:56px;font-size:28px;opacity:.7}
  </style></head><body>${logoHtml(lang)}
    <div class="wrap">${c.emoji ? `<div class="emoji">${c.emoji}</div>` : ''}${c.kicker ? `<div class="kicker">${c.kicker}</div>` : ''}
      <h1>${c.title}</h1>${c.sub ? `<div class="sub">${c.sub}</div>` : ''}</div>
    <div class="swipe">${lang === 'ja' ? 'スワイプ →' : '넘겨보기 →'}</div>
  </body></html>`;
}

// 리스트형 본문: { num, head, text, cite }
function listHtml(post, lang, it, idx, total) {
  return `<!doctype html><html><head><meta charset="utf-8">${fontCss}<style>${baseCss(lang)}
    .wrap{position:absolute;left:84px;right:84px;top:230px}
    .num{font-family:${FONT[lang].title};font-size:200px;line-height:1;color:#ffd400}
    h2{font-family:${FONT[lang].title};font-weight:400;font-size:${lang === 'ja' ? 70 : 88}px;line-height:1.25;margin:24px 0 18px;word-break:keep-all}
    .tag{display:inline-block;background:#e11d2a;color:#fff;border-radius:40px;padding:8px 26px;font-family:${FONT[lang].body};font-size:36px;font-weight:700;margin-bottom:40px}
    p{font-size:${lang === 'ja' ? 44 : 48}px;line-height:1.7;font-weight:400;color:#e8e8e8;word-break:keep-all;white-space:pre-line}
    p b{color:#fff;font-weight:700}
    .cite{position:absolute;left:84px;bottom:50px;font-size:26px;color:#777}
    .page{position:absolute;bottom:46px;right:56px;font-size:28px;opacity:.6}
  </style></head><body>${logoHtml(lang)}
    <div class="wrap">${it.num ? `<div class="num">${it.num}</div>` : ''}<h2>${it.head}</h2>${it.tag ? `<div class="tag">${it.tag}</div>` : ''}<p>${it.text}</p></div>
    ${it.cite ? `<div class="cite">${esc(it.cite)}</div>` : ''}<div class="page">${idx}/${total}</div>
  </body></html>`;
}

// 슬라이드 항목: 문자열, 또는 { text, react, bubble } (react = brand/stickers/<이름>.png 수달 리액션)
function stickerPath(name) {
  const p = name && path.resolve(ROOT, 'brand/stickers', name + '.png');
  if (p && fs.existsSync(p)) return p;
  const d = cfg.stickerFallback && path.resolve(ROOT, cfg.stickerFallback);
  return d && fs.existsSync(d) ? d : null;
}

function bodyHtml(post, lang, item, idx, total) {
  const it = typeof item === 'string' ? { text: item } : item;
  if (it.head) return listHtml(post, lang, it, idx, total);
  const st = it.react ? stickerPath(it.react) : null;
  const bg = st || !post.image ? '' : `<div class="thumb"></div>`;
  const sticker = st ? `<img class="sticker" src="${pathToFileURL(st).href}">` +
    (it.bubble ? `<div class="bubble">${esc(it.bubble)}</div>` : '') : '';
  return `<!doctype html><html><head><meta charset="utf-8">${fontCss}<style>${baseCss(lang)}
    .thumb{position:absolute;inset:0;background:url('${post.image ? fileUrl(post.image) : ''}') center/cover;filter:blur(28px) brightness(.28)}
    .box{position:absolute;left:84px;right:84px;${st ? 'top:190px' : 'top:50%;transform:translateY(-50%)'}}
    p{font-size:${lang === 'ja' ? 46 : 50}px;line-height:1.65;font-weight:700;word-break:keep-all;white-space:pre-line}
    .sticker{position:absolute;left:50%;bottom:70px;transform:translateX(-50%);width:600px;height:600px;object-fit:contain;
      -webkit-mask-image:radial-gradient(circle at 50% 50%,#000 60%,transparent 72%)}
    .bubble{position:absolute;right:90px;bottom:560px;background:#fff;color:#111;font-family:${FONT[lang].title};font-size:56px;
      padding:18px 34px;border-radius:60px;box-shadow:0 6px 24px rgba(0,0,0,.4)}
    .bubble:after{content:'';position:absolute;left:46px;bottom:-26px;border:16px solid transparent;border-top:22px solid #fff;border-right:0}
    .page{position:absolute;bottom:46px;right:56px;font-size:28px;opacity:.6}
  </style></head><body>
    ${bg}${logoHtml(lang)}
    <div class="box"><p>${it.text}</p></div>${sticker}
    <div class="page">${idx}/${total}</div>
  </body></html>`;
}

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: W, height: H }, deviceScaleFactor: 1 });
const langs = cfg.languages || ['ko', 'ja'];
for (const post of cfg.posts) {
  for (const lang of langs) {
    if (!post[lang]) continue;
    const dir = path.join(ROOT, 'output', post.id, lang);
    fs.mkdirSync(dir, { recursive: true });
    const slides = [coverHtml(post, lang), ...post[lang].slides.map((t, i, a) => bodyHtml(post, lang, t, i + 2, a.length + 1))];
    for (let i = 0; i < slides.length; i++) {
      const tmp = path.join(dir, `_slide.html`);
      fs.writeFileSync(tmp, slides[i]);
      await page.goto(pathToFileURL(tmp).href);
      await page.evaluate(() => document.fonts.ready);
      await page.screenshot({ path: path.join(dir, `slide_${i + 1}.png`) });
      fs.unlinkSync(tmp);
    }
    const c = post[lang];
    fs.writeFileSync(path.join(dir, 'caption.txt'), `${c.caption}\n\n${(c.hashtags || []).join(' ')}\n`);
    console.log(`✔ ${post.id}/${lang}: ${slides.length}장`);
  }
}
await browser.close();
