// مشترك بين دالتي الحافة: قراءة وثائق Firestore العامة (الرابط، الإعدادات، الهوية) عبر REST — بدون تسجيل دخول
const PROJ = 'hudaalshaer', KEY = 'AIzaSyBUMQnbWFBuKyWbhUY-GkN90hUds-1JIsg';
const API = `https://firestore.googleapis.com/v1/projects/${PROJ}/databases/(default)/documents/`;
const CACHE = new Map();
const val = x => 'stringValue' in x ? x.stringValue : 'booleanValue' in x ? x.booleanValue : 'integerValue' in x ? Number(x.integerValue)
  : 'doubleValue' in x ? x.doubleValue : 'mapValue' in x ? dec(x.mapValue.fields || {}) : 'arrayValue' in x ? (x.arrayValue.values || []).map(val)
  : 'timestampValue' in x ? x.timestampValue : null;
const dec = f => Object.fromEntries(Object.entries(f).map(([k, v]) => [k, val(v)]));
export const prefixFor = host => /(^|[-.])dev([-.]|$)|--|^localhost$|^127\.0\.0\.1$/.test(host) ? 'sevdev_' : 'sev_';
// null = الوثيقة غير موجودة، undefined = تعذّرت القراءة (فلا نعتبرها «بدون هوية» حتى لا تظهر الهوية الافتراضية خطأً)
// الذاكرة ٨ ثوانٍ فقط: تعديل الهوية أو الرابط من اللوحة يظهر فوراً تقريباً لكل من يفتح الرابط
export async function getDoc(path, fields) {
  const k = path + '|' + (fields || ''), c = CACHE.get(k);
  if (c && Date.now() - c.t < 8000) return c.v;
  let v = null;
  try {
    const q = (fields || []).map(f => 'mask.fieldPaths=' + encodeURIComponent(f)).join('&');
    const r = await fetch(API + path + '?' + (q ? q + '&' : '') + 'key=' + KEY, { signal: AbortSignal.timeout(2500) });
    if (r.ok) v = dec((await r.json()).fields || {});
    else if (r.status !== 404) throw new Error('http ' + r.status);
  } catch (e) { return c && Date.now() - c.t < 120000 ? c.v : undefined; }
  CACHE.set(k, { t: Date.now(), v });
  return v;
}
const DEF_TITLE = 'مواكب النجاح لعام 2026';
export async function themeFor(host, token) {
  const P = prefixFor(host);
  const [sch, st] = await Promise.all([getDoc(P + 'schools/' + token, ['theme', 'title', 'custom', 'general']), getDoc(P + 'settings/app', ['themeDef', 'title', 'genTitle'])]);
  if (sch === undefined || st === undefined) throw new Error('read failed');
  // نفس pageTitle() في الصفحة
  const gen = token === 'GENERAL' || (sch && sch.general === true);
  const title = (gen && sch && (sch.title || (!sch.custom && st && st.genTitle))) || (st && st.title) || DEF_TITLE;
  const id = (sch && sch.theme) || (st && st.themeDef) || '';
  if (!id || id === 'base') return { id: '', t: null, title };
  const t = await getDoc(P + 'settings/theme_' + id);
  if (t === undefined) throw new Error('read failed');
  return { id, t: t ? Object.assign(t, { id }) : null, title };
}
