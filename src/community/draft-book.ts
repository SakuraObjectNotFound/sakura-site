export type Draft = {
  board: string; title: string; body: string; parent?: number; parent_revision?: number; submission: string; saved?: number;
};

export function freshDraft(board: string): Draft {
  return { board, title: '', body: '', submission: crypto.randomUUID() };
}

// Existing single drafts keep their original key. A concurrent writer gets its own copy.
export class DraftBook {
  private slot: string;
  private previous: string | null = null;
  private receipt?: string;
  private pointer: string;
  private branch: string;
  private initial: string;
  unavailable = false;
  disabled = false;

  constructor(key: string, private board: string) {
    this.initial = key;
    this.slot = key;
    this.pointer = 'forum-slot:' + key;
    this.branch = key + ':version:';
  }

  private valid(name: string) {
    return name === this.initial || name.startsWith(this.branch);
  }

  get selected() { return this.slot; }

  // Tabs can share a slot until one edits it. A matching key alone no longer
  // guarantees that reloading this tab will restore its current submission.
  status(submission: string) {
    try {
      this.disabled = localStorage.getItem('community-drafts-disabled') === '1';
      if (this.disabled) return 'unsaved';
      const current = localStorage.getItem(this.slot);
      if (current === null) return this.previous === null ? 'unsaved' : 'cleared';
      if (current !== this.previous) return 'changed';
      return submission === this.receipt ? 'saved' : 'unsaved';
    } catch {
      this.unavailable = true;
      return 'unsaved';
    }
  }

  private remember() {
    try { sessionStorage.setItem(this.pointer, this.slot); } catch { /* The most recent version is still available. */ }
  }

  versions() {
    const versions: { slot: string; draft: Draft; raw: string }[] = [];
    try {
      this.disabled = localStorage.getItem('community-drafts-disabled') === '1';
      if (this.disabled) return versions;
      for (const slot of Object.keys(localStorage).filter(name => this.valid(name))) {
        const raw = localStorage.getItem(slot);
        if (!raw) continue;
        try {
          const d = JSON.parse(raw);
          if (typeof d?.body !== 'string' || typeof d?.title !== 'string') continue;
          const draft = freshDraft(this.board);
          draft.body = d.body.slice(0, 3000);
          draft.title = d.title.slice(0, 100);
          if (typeof d.board === 'string') draft.board = d.board;
          if (Number.isSafeInteger(d.parent) && d.parent > 0) draft.parent = d.parent;
          if (draft.parent && Number.isSafeInteger(d.parent_revision) && d.parent_revision >= 0) {
            draft.parent_revision = d.parent_revision;
          }
          if (/^[\da-f]{8}(?:-[\da-f]{4}){3}-[\da-f]{12}$/.test(d.submission)) draft.submission = d.submission;
          if (Number.isFinite(d.saved)) draft.saved = d.saved;
          versions.push({ slot, draft, raw });
        } catch { /* A damaged copy must not hide other versions. */ }
      }
    } catch { this.unavailable = true; }
    return versions.sort((a, b) => (b.draft.saved || 0) - (a.draft.saved || 0));
  }

  restore(slot?: string) {
    const versions = this.versions();
    let last = slot;
    if (!slot) try { last = sessionStorage.getItem(this.pointer) || ''; } catch {}
    const selected = versions.find(v => v.slot === last) || (slot ? undefined : versions[0]);
    if (slot && !selected) return;
    this.slot = selected?.slot || this.initial;
    this.previous = selected?.raw || null;
    this.receipt = selected?.draft.submission;
    this.remember();
    return selected?.draft;
  }

  alternatives() {
    return this.versions().filter(v => v.slot !== this.slot || v.raw !== this.previous);
  }

  save(draft: Draft, separate = false, select = true) {
    this.unavailable = false;
    try {
      this.disabled = localStorage.getItem('community-drafts-disabled') === '1';
      if (this.disabled) return false;
      const current = localStorage.getItem(this.slot);
      if (!draft.body && !draft.title) {
        if (current && current === this.previous) localStorage.removeItem(this.slot);
        this.previous = null;
        this.slot = this.initial;
        this.remember();
        return true;
      }
      if (separate || (current !== null && current !== this.previous)) {
        this.slot = this.branch + crypto.randomUUID();
        this.previous = null;
      }
      const raw = JSON.stringify({ ...draft, saved: Date.now() });
      localStorage.setItem(this.slot, raw);
      this.previous = raw;
      this.receipt = draft.submission;
      if (select) this.remember();
      return true;
    } catch {
      this.unavailable = true;
      return false;
    }
  }
}
