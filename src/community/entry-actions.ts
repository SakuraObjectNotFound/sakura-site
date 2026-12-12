import { api, element, errorText, type Copy, type Member } from './account';

export type Entry = Member & {
  reasons?: string; through?: number; first_revision?: number;
  id: number; author_id?: number; revision: number; key?: string; title?: string;
  name: string; body?: string; created: number; reply_to?: string;
  board?: string; thread?: string; deleted?: number; is_topic?: number;
};

export function entryActions(entry: Entry, t: Copy, changed: (removed: boolean) => Promise<void>, removeOnly = false) {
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
  const version = { id: entry.id, revision: entry.revision };

  remove.addEventListener('click', async () => {
    if (!window.confirm(t.confirmDelete)) return;
    edit.disabled = remove.disabled = true;
    try {
      await api('entry/delete', version);
      await changed(true);
    } catch (error) {
      feedback.textContent = errorText(error, t);
    } finally {
      edit.disabled = remove.disabled = false;
    }
  });

  edit.addEventListener('click', () => {
    edit.hidden = remove.hidden = true;
    feedback.textContent = '';
    const form = document.createElement('form');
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
    cancel.addEventListener('click', () => {
      form.remove();
      feedback.textContent = '';
      edit.hidden = remove.hidden = false;
      edit.focus();
    });
    form.append(label, save, cancel);
    controls.insertBefore(form, feedback);
    (entry.is_topic ? title : body).focus();
    form.addEventListener('submit', async (event) => {
      event.preventDefault();
      if (save.disabled) return;
      save.disabled = cancel.disabled = true;
      try {
        await api('entry/edit', { ...version, title: title.value, body: body.value });
        await changed(false);
      } catch (error) {
        feedback.textContent = errorText(error, t);
      } finally {
        save.disabled = cancel.disabled = false;
      }
    });
  });
  return controls;
}
