// مشترك بين دالتي الحافة: قراءة وثائق Firestore العامة (الرابط، الإعدادات، الهوية) عبر REST — بدون تسجيل دخول
const PROJ = 'hudaalshaer', KEY = 'AIzaSyBUMQnbWFBuKyWbhUY-GkN90hUds-1JIsg';
const API = `https://firestore.googleapis.com/v1/projects/${PROJ}/databases/(default)/documents/`;
const CACHE = new Map();
const val = x => 'stringValue' in x ? x.stringValue : 'booleanValue' in x ? x.booleanValue : 'integerValue' in x ? Number(x.integerValue)
  : 'doubleValue' in x ? x.doubleValue : 'mapValue' in x ? dec(x.mapValue.fields || {}) : 'arrayValue' in x ? (x.arrayValue.values || []).map(val)
  : 'timestampValue' in x ? x.timestampValue : null;
const dec = f => Object.fromEntries(Object.entries(f).map(([k, v]) => [k, val(v)]));
export const prefixFor = host => /(^|[-.])dev([-.]|$)|--|^localhost$|^127\.0\.0\.1$/.test(host) ? 'sevdev_' : 'sev_';
export async function getDoc(path, fields) {
  const k = path + '|' + (fields || ''), c = CACHE.get(k);
  if (c && Date.now() - c.t < 60000) return c.v;
  let v = null;
  try {
    const q = (fields || []).map(f => 'mask.fieldPaths=' + encodeURIComponent(f)).join('&');
    const r = await fetch(API + path + '?' + (q ? q + '&' : '') + 'key=' + KEY, { signal: AbortSignal.timeout(2500) });
    if (r.ok) v = dec((await r.json()).fields || {});
  } catch (e) { return c ? c.v : null; }
  CACHE.set(k, { t: Date.now(), v });
  return v;
}
export async function themeFor(host, token) {
  const P = prefixFor(host);
  const [sch, st] = await Promise.all([getDoc(P + 'schools/' + token, ['theme']), getDoc(P + 'settings/app', ['themeDef'])]);
  const id = (sch && sch.theme) || (st && st.themeDef) || '';
  if (!id || id === 'base') return { id: '', t: null };
  const t = await getDoc(P + 'settings/theme_' + id);
  return { id, t: t ? Object.assign(t, { id }) : null };
}
