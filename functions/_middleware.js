// The site is not shown to anyone yet (Rami, 2026-11-28: "disable nomad.ax website frontend, I don't
// want anyone to see it yet"). Every page answers with an empty holding page; the working addresses
// stay: app updates (/update), the installer and manifest endpoints (/dl, themselves closed), a
// locked file's viewer (/locked), guest links (/g), and the files those need (/assets, /brand, /_s,
// icons). Whoever opens any page once with ?peek=<PEEK> keeps seeing the real site in that browser
// for a month (a cookie); ?peek=off ends it. To open the site to everyone, set SITE_ON to true.
const SITE_ON = false;
const PEEK = 'qju7sAlGrPGR';
const OPEN = /^\/(update|dl|locked|g|assets|brand|_s)(\/|$|\.)|^\/(favicon[^/]*|apple-touch-icon\.png|icon-\d+\.png|site\.webmanifest|robots\.txt)$/;

const HOLD = '<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="robots" content="noindex, nofollow"><title>Nomad</title><link rel="icon" href="/favicon.svg"><style>html,body{height:100%;margin:0;background:#fff}@media (prefers-color-scheme:dark){html,body{background:#111214}}</style></head><body></body></html>';

export async function onRequest({ request, next }) {
  if (SITE_ON) return next();
  const url = new URL(request.url);
  if (OPEN.test(url.pathname)) return next();
  const peek = url.searchParams.get('peek');
  if (peek === PEEK) {
    url.searchParams.delete('peek');
    return new Response(null, { status: 302, headers: { Location: url.toString(), 'Set-Cookie': 'peek=' + PEEK + '; Path=/; Max-Age=2592000; Secure; HttpOnly; SameSite=Lax', 'Cache-Control': 'no-store' } });
  }
  if (peek === 'off') {
    url.searchParams.delete('peek');
    return new Response(null, { status: 302, headers: { Location: url.toString(), 'Set-Cookie': 'peek=; Path=/; Max-Age=0; Secure; HttpOnly; SameSite=Lax', 'Cache-Control': 'no-store' } });
  }
  const cookie = request.headers.get('Cookie') || '';
  if (cookie.split(/;\s*/).includes('peek=' + PEEK)) return next();
  return new Response(HOLD, { status: 503, headers: { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store', 'X-Robots-Tag': 'noindex, nofollow', 'Retry-After': '86400' } });
}
