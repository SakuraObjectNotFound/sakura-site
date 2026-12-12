import type { ReaderItem, ReaderProfile } from '../data/reader';

type Settings = Pick<ReaderProfile, 'tracking' | 'topics' | 'epoch'>;
export type ReadingCheckpoint = { article: string; visit: string; seconds: number; started: number; epoch: number };
export type ReaderChange =
  | { action: 'bookmark'; article: string; enabled: boolean }
  | { action: 'topic'; topic: string; enabled: boolean }
  | { action: 'tracking'; enabled: boolean }
  | { action: 'clear' };

const defaults = (): Settings => ({ tracking: true, topics: [], epoch: 0 });
const blank = (article: string): ReaderItem => ({ article, saved: 0, seconds: 0, last_read: 0 });
const now = () => Math.floor(Date.now() / 1000);
const pendingPrefix = 'sakura-guest-checkpoint:';
let restored: Promise<void> | undefined;
let opening: Promise<IDBDatabase> | undefined;

function request<T>(op: IDBRequest<T>): Promise<T> {
  return new Promise((resolve, reject) => {
    op.onsuccess = () => resolve(op.result);
    op.onerror = () => reject(op.error);
  });
}

function database() {
  opening ??= new Promise<IDBDatabase>((resolve, reject) => {
    const op = indexedDB.open('sakura-guest-reading', 1);
    op.onupgradeneeded = () => {
      const db = op.result;
      db.createObjectStore('settings');
      db.createObjectStore('items', { keyPath: 'article' });
      db.createObjectStore('visits', { keyPath: 'visit' }).createIndex('started', 'started');
    };
    op.onsuccess = () => {
      const db = op.result;
      db.onversionchange = () => { db.close(); opening = undefined; };
      db.onclose = () => { opening = undefined; };
      const visits = db.transaction('visits', 'readwrite').objectStore('visits');
      const expired = visits.index('started').openKeyCursor(IDBKeyRange.upperBound(now() - 172800));
      expired.onsuccess = () => {
        const row = expired.result;
        if (row) { visits.delete(row.primaryKey); row.continue(); }
      };
      resolve(db);
    };
    op.onerror = () => reject(op.error);
  }).catch(error => { opening = undefined; throw error; });
  return opening;
}

function committed(tx: IDBTransaction) {
  return new Promise<void>((resolve, reject) => {
    tx.oncomplete = () => resolve();
    tx.onabort = () => reject(tx.error || new Error('Local storage unavailable'));
  });
}

export async function guestProfile(article?: string): Promise<ReaderProfile> {
  await restoreCheckpoints();
  const db = await database();
  const tx = db.transaction(['settings','items']);
  const store = tx.objectStore('items');
  const [settings, rows] = await Promise.all([
    request<Settings | undefined>(tx.objectStore('settings').get('reading')),
    article ? request<ReaderItem | undefined>(store.get(article)).then(item => item ? [item] : [])
      : request<ReaderItem[]>(store.getAll()),
  ]);
  return { ...(settings || defaults()), items: rows, member: 0, now: now() };
}

export async function changeGuest(change: ReaderChange) {
  const db = await database();
  const tx = db.transaction(['settings','items','visits'], 'readwrite');
  const done = committed(tx);
  const settingsStore = tx.objectStore('settings');
  const items = tx.objectStore('items');
  const work = async () => {
    if (change.action === 'bookmark') {
      const item: ReaderItem = await request(items.get(change.article)) || blank(change.article);
      item.saved = change.enabled ? item.saved || now() : 0;
      if (item.saved || item.seconds) items.put(item);
      else items.delete(item.article);
      return;
    }
    const settings: Settings = await request(settingsStore.get('reading')) || defaults();
    if (change.action === 'topic') {
      const topics = new Set(settings.topics);
      if (change.enabled) topics.add(change.topic);
      else topics.delete(change.topic);
      settings.topics = [...topics];
    } else if (change.action === 'clear' || change.enabled !== settings.tracking) {
      settings.epoch++;
      tx.objectStore('visits').clear();
      if (change.action === 'tracking') settings.tracking = change.enabled;
      else {
        const rows: ReaderItem[] = await request(items.getAll());
        for (const item of rows) {
          if (item.saved) items.put({ ...item, seconds: 0, last_read: 0 });
          else items.delete(item.article);
        }
      }
    }
    settingsStore.put(settings, 'reading');
  };
  await Promise.all([done, work()]);
}

// A document can close before its final IndexedDB transaction commits.
function rememberCheckpoint(point: ReadingCheckpoint) {
  try {
    localStorage.setItem(pendingPrefix + point.visit, JSON.stringify(point));
  } catch {}
}

function forgetCheckpoint(point: ReadingCheckpoint) {
  try {
    const key = pendingPrefix + point.visit;
    const raw = localStorage.getItem(key);
    if (raw && JSON.parse(raw).seconds <= point.seconds) localStorage.removeItem(key);
  } catch {}
}

function restoreCheckpoints() {
  if (restored) return restored;
  const recover = async () => {
    const pending: ReadingCheckpoint[] = [];
    try {
      for (const key of Object.keys(localStorage)) {
        if (!key.startsWith(pendingPrefix)) continue;
        try {
          const point: ReadingCheckpoint = JSON.parse(localStorage.getItem(key) || 'null');
          if (point && key === pendingPrefix + point.visit && /^[0-9a-f]{32}$/.test(point.visit)
              && /^(?:blog|reading):[a-z0-9-]{1,160}$/.test(point.article)
              && Number.isSafeInteger(point.epoch) && Number.isSafeInteger(point.started)
              && Number.isSafeInteger(point.seconds) && point.seconds > 0 && point.seconds <= 172800
              && point.started > now() - 172800) pending.push(point);
          else localStorage.removeItem(key);
        } catch { localStorage.removeItem(key); }
      }
    } catch {}
    await Promise.all(pending.map(point => saveGuestTime(point)));
  };
  restored = recover().finally(() => { restored = undefined; });
  return restored;
}

export async function saveGuestTime(point: ReadingCheckpoint, leaving = false) {
  if (leaving) rememberCheckpoint(point);
  const db = await database();
  const tx = db.transaction(['settings','items','visits'], 'readwrite');
  const visits = tx.objectStore('visits');
  const items = tx.objectStore('items');
  const work = async () => {
    const [settings, previous, item] = await Promise.all([
      request<Settings | undefined>(tx.objectStore('settings').get('reading')),
      request<ReadingCheckpoint | undefined>(visits.get(point.visit)),
      request<ReaderItem | undefined>(items.get(point.article)),
    ]);
    const state = settings || defaults();
    if (!state.tracking || state.epoch !== point.epoch) return false;
    const delta = point.seconds - (previous?.seconds || 0);
    if (delta > 0) {
      const row = item || blank(point.article);
      items.put({ ...row, seconds: row.seconds + delta, last_read: now() });
      visits.put(point);
    }
    return true;
  };
  const [, accepted] = await Promise.all([committed(tx), work()]);
  forgetCheckpoint(point);
  return accepted;
}
