import { api, element, errorText, RequestError, updateAccount, type Copy, type Member } from './account';
import { editBuffer } from './edit-buffer';
import { updateWarning } from './leave-guard';

export type Entry = Member & {
  reasons?: string; through?: number; first_revision?: number;
  id: number; author_id?: number; revision: number; key?: string; title?: string;
  name: string; body?: string; created: number; reply_to?: string;
  board?: string; thread?: string; deleted?: number; is_topic?: number;
  parent?: number; parent_removed?: number; excerpt?: string; replies?: number; last_at?: number;
  reported?: boolean; answer?: number | null; last_id?: number;
  thread_closed?: number; parent_changed?: number; edited?: number; match?: {id:number; excerpt:string};
  answer_preview?: {post:number; name:string; excerpt:string};
};

export function validatePost(title: HTMLInputElement | undefined, body: HTMLTextAreaElement, zh: boolean, feedback: HTMLElement) {
  const problems: [HTMLInputElement | HTMLTextAreaElement, string][] = [];
  if (title && !title.disabled && (Array.from(title.value.trim()).length < 2 || title.value.trim().length > 100)) {
    problems.push([title, zh ? '标题请填写 2 到 100 个字，首尾空白不计。' : 'Enter a title of 2–100 characters, excluding outer spaces.']);
  }
  if (!body.value.trim() || body.value.trim().length > 3000) {
    problems.push([body, zh ? '正文请填写 1 到 3000 个字，不能只有空格。' : 'Write 1–3,000 characters in the message. Spaces alone do not count.']);
  }
  if (!problems.length) return true;
  for (const [input] of problems) {
    input.setAttribute('aria-invalid','true');
    input.addEventListener('input',()=>input.removeAttribute('aria-invalid'),{once:true});
  }
  feedback.textContent = problems.map(p=>p[1]).join(' ');
  problems[0][0].focus();
  return false;
}

export function entryActions(entry: Entry, t: Copy, changed: (removed: boolean) => Promise<void>, removeOnly = false, thread?: string, member?: number) {
  const zh = document.documentElement.lang.startsWith('zh');
  const controls = element('div', undefined, 'community-entry-actions');
  const edit = document.createElement('button');
  const remove = document.createElement('button');
  edit.type = remove.type = 'button';
  edit.textContent = t.edit;
  remove.textContent = t.remove;
  const feedback = element('p', undefined, 'community-status');
  feedback.setAttribute('role', 'status');
  if (!removeOnly) controls.append(edit);
  controls.append(remove, feedback);
  const original = { id: entry.id, revision: entry.revision, member };
  const buffer = member && !removeOnly ? editBuffer(member) : undefined;
  edit.dataset.editEntry = String(entry.id);
  // The moderation queue and the discussion can both show the same message.
  const activeEditor=()=>document.querySelector<HTMLFormElement>('form[data-edit-for="'+entry.id+'"]');
  function alreadyEditing() {
    const active = activeEditor();
    if (!active) return false;
    const details = active.closest('details');
    if (details) details.open = true;
    active.querySelector('textarea')?.focus();
    return true;
  }

  remove.addEventListener('click', async () => {
    if (alreadyEditing() || !window.confirm(t.confirmDelete)) return;
    edit.disabled = remove.disabled = true;
    const pending=buffer?.get(entry.id);
    try {
      await api('entry/delete', original);
      if (pending===buffer?.get(entry.id)) buffer?.delete(entry.id);
      updateWarning();
      if (!controls.isConnected) return;
      await changed(true);
    } catch (error) {
      feedback.textContent = errorText(error, t);
    } finally {
      edit.disabled = remove.disabled = false;
    }
  });

  edit.addEventListener('click', () => {
    if (controls.isConnected && alreadyEditing()) return;
    // Accepting a newer base applies only to this edit, never to delete or a later edit.
    const version = { ...original };
    edit.hidden = remove.hidden = true;
    feedback.textContent = '';
    const form = document.createElement('form');
    form.dataset.editFor = String(entry.id);
    form.noValidate = true;
    const title = document.createElement('input');
    if (entry.is_topic) {
      const label = element('label', t.title);
      title.value = entry.title || '';
      title.required = true;
      title.minLength = 2;
      title.maxLength = 100;
      label.append(title);
      form.append(label);
    }
    const label = element('label', t.message);
    const body = document.createElement('textarea');
    body.rows = 4;
    body.maxLength = 3000;
    body.required = true;
    body.value = entry.body || '';
    label.append(body);
    const save = document.createElement('button');
    save.type = 'submit';
    save.textContent = t.save;
    const cancel = document.createElement('button');
    cancel.type = 'button';
    cancel.textContent = t.cancel;
    function capture() {
      form.dataset.editDirty = String(body.value !== (entry.body || '') || title.value !== (entry.title || ''));
      if (form.dataset.editDirty === 'true') {
        buffer?.set(entry.id,{ title:title.value,body:body.value,revision:version.revision,cursor:body.selectionStart });
      } else buffer?.delete(entry.id);
      updateWarning();
    }
    form.addEventListener('input',capture);
    function finish() {
      buffer?.delete(entry.id);
      form.remove();
      updateWarning();
      feedback.textContent = '';
      edit.hidden = remove.hidden = false;
      edit.focus();
    }
    cancel.addEventListener('click', () => {
      if (form.dataset.editDirty==='true' && !confirm(zh ? '放弃这次修改？' : 'Discard these edits?')) return;
      finish();
    });
    form.append(label, save, cancel);
    controls.insertBefore(form, feedback);
    const previous=buffer?.get(entry.id);
    if(previous) {
      title.value=previous.title;
      body.value=previous.body;
      version.revision=previous.revision;
      body.setSelectionRange(previous.cursor,previous.cursor);
      capture();
      feedback.textContent=zh?'已恢复本页修改，请核对再保存。':'Edits restored on this page. Review before saving.';
    } else (entry.is_topic ? title : body).focus();
    form.addEventListener('submit', async (event) => {
      event.preventDefault();
      if (save.disabled || !validatePost(entry.is_topic ? title : undefined, body, zh, feedback)) return;
      if (version.revision===entry.revision && body.value.trim()===entry.body &&
          (!entry.is_topic || title.value.trim()===entry.title)) {
        finish();
        return;
      }
      save.disabled = cancel.disabled = true;
      title.readOnly = body.readOnly = true;
      const pending=buffer?.get(entry.id);
      try {
        const result=await api<{edited:number}>('entry/edit', { ...version, title: title.value, body: body.value });
        if (pending===buffer?.get(entry.id)) buffer?.delete(entry.id);
        if (!form.isConnected) { updateWarning();return }
        entry.edited=result.edited;
        form.dataset.editDirty = 'false';
        updateWarning();
        entry.body = body.value.trim();
        if (entry.is_topic) entry.title = title.value.trim();
        entry.revision = version.revision + 1;
        entry.reported = false;
        await changed(false);
      } catch (error) {
        feedback.textContent = errorText(error, t);
        if(error instanceof RequestError && error.code==='login' && form.isConnected){
          updateAccount(null);
          return;
        }
        if (error instanceof RequestError && error.code==='stale' && thread) {
          try {
            const {focus} = await api<{focus?:Entry}>('posts/'+encodeURIComponent(thread)+'?single=1&focus='+entry.id);
            if (!focus) {feedback.textContent=t.missing;return}
            const compare = element('span', undefined, 'edit-compare');
            const use = document.createElement('button');
            use.type='button';
            use.textContent = zh ? '以此版本为基础，保留我的修改' : 'Keep my edits against this version';
            use.onclick = () => {
              version.revision=focus.revision;
              capture();
              feedback.textContent = zh ? '已核对最新版本。请合并后再保存。' : 'Review and merge your changes before saving.';
              body.focus();
            };
            compare.append(element('strong',zh?'最新版本 · 你的修改仍在上方':'Latest version · your edits are above'),
              element('span',[focus.title,focus.body].filter(Boolean).join('\n'),'community-body'),use);
            feedback.replaceChildren(compare);
          } catch { feedback.textContent=zh?'无法获取新版。修改已留在输入框，请重试。':'Could not load the new version. Your edits are still here. Retry.' }
        }
      } finally {
        title.readOnly = body.readOnly = false;
        save.disabled = cancel.disabled = false;
      }
    });
  });
  if(buffer?.has(entry.id) && (!entry.thread || !activeEditor())) edit.click();
  return controls;
}
