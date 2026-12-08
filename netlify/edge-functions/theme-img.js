// صورة معاينة الهوية المرفوعة من اللوحة: /_thm/<الهوية>/<نسخة>/og.jpg — تُحفظ في ذاكرة Netlify يوماً (النسخة تتغيّر مع كل تعديل)
import { getDoc, prefixFor } from '../lib/thm.js';
export default async request => {
  const u = new URL(request.url), m = /^\/_thm\/([A-Za-z0-9]{1,40})\/[^/]+\/og\.jpg$/.exec(u.pathname);
  if (!m) return new Response('Not found', { status: 404 });
  const t = await getDoc(prefixFor(u.hostname) + 'settings/theme_' + m[1], ['ogImg']);
  const d = t && /^data:(image\/[a-z+]+);base64,(.+)$/.exec(t.ogImg || '');
  if (!d) return new Response('Not found', { status: 404 });
  const bin = Uint8Array.from(atob(d[2]), c => c.charCodeAt(0));
  return new Response(bin, { headers: { 'content-type': d[1], 'cache-control': 'public, max-age=86400', 'netlify-cdn-cache-control': 'public, s-maxage=86400' } });
};
export const config = { path: '/_thm/*', cache: 'manual' };
