// صفحة التسجيل: عنوان ووصف وصورة معاينة الرابط (واتساب وغيره) حسب هوية الرابط، والهوية نفسها تصل مع الصفحة فتظهر بدون تأخير
import { themeFor } from '../lib/thm.js';
const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
export default async (request, context) => {
  const res = await context.next();
  if (request.method !== 'GET' || !(res.headers.get('content-type') || '').includes('text/html')) return res;
  const u = new URL(request.url), token = (u.searchParams.get('s') || '').replace(/[^A-Za-z0-9]/g, '') || 'GENERAL';
  let th;
  try { th = await themeFor(u.hostname, token); } catch (e) { return res; }
  let h = await res.text();
  const t = th.t;
  if (t) {
    const img = !t.ogImg ? '' : /^data:/.test(t.ogImg) ? `${u.origin}/_thm/${th.id}/${encodeURIComponent(t.updatedAt || '0')}/og.jpg` : /^https?:/.test(t.ogImg) ? t.ogImg : u.origin + '/' + t.ogImg.replace(/^\//, '');
    const meta = (attr, name, v) => { if (v) h = h.replace(new RegExp(`(<meta ${attr}="${name}" content=")[^"]*(")`), `$1${esc(v)}$2`); };
    if (t.ogTitle) h = h.replace(/<title>[^<]*<\/title>/, `<title>${esc(t.ogTitle)}</title>`);
    meta('property', 'og:title', t.ogTitle); meta('name', 'twitter:title', t.ogTitle);
    meta('property', 'og:description', t.ogDesc); meta('name', 'description', t.ogDesc); meta('name', 'twitter:description', t.ogDesc);
    meta('property', 'og:site_name', t.name); meta('property', 'og:url', u.href); meta('property', 'og:image:alt', t.ogTitle || t.name);
    meta('property', 'og:image', img); meta('property', 'og:image:secure_url', img); meta('name', 'twitter:image', img);
    if (img && /^data:/.test(t.ogImg)) { meta('property', 'og:image:width', '1200'); meta('property', 'og:image:height', '630'); meta('property', 'og:image:type', 'image/jpeg'); }
    meta('name', 'theme-color', t.c && t.c.pri);
  }
  // عنوان الصفحة الصحيح من أول لحظة (بدل «مواكب النجاح» إلى أن يتحمّل Firebase)
  if (th.title) {
    h = h.replace('<h1 id="ph1">' + 'مواكب النجاح لعام 2026' + '</h1>', `<h1 id="ph1">${esc(th.title)}</h1>`);
    if (!(t && t.ogTitle)) h = h.replace(/<title>[^<]*<\/title>/, `<title>${esc(th.title)}</title>`);
  }
  const lite = t && Object.assign({}, t, { ogImg: undefined });
  h = h.replace('<head>', `<head>\n<script>window.__THM=${JSON.stringify(lite || null).replace(/</g, '\\u003c')};window.__TTL=${JSON.stringify(th.title || '').replace(/</g, '\\u003c')};</script>`);
  const headers = new Headers(res.headers); headers.delete('content-length'); headers.delete('etag');
  return new Response(h, { status: res.status, headers });
};
export const config = { path: ['/', '/index.html'] };
