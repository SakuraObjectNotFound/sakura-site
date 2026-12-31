import { api, element, errorText, type Copy } from './account';
import type { Entry } from './entry-actions';

const reasons = {
  spam: ['垃圾广告或诈骗', 'Spam or scams'],
  harassment: ['侮辱或骚扰', 'Harassment'],
  rights: ['侵权或盗版', 'Copyright'],
  unsafe: ['色情或暴力内容', 'Explicit or violent content'],
  privacy: ['泄露个人信息', 'Personal information'],
  other: ['其他', 'Other'],
};

export function reportTools(entry: Entry, zh: boolean, text: Copy) {
  if (entry.reported) return element('span', zh ? '已提交举报' : 'Report submitted', 'community-note');
  const details = document.createElement('details');
  details.className = 'report-tools';
  const form = document.createElement('form');
  const label = element('label', zh ? '举报原因' : 'Reason');
  const select = document.createElement('select');
  for (const [key, labels] of Object.entries(reasons)) {
    select.add(new Option(labels[zh ? 0 : 1], key));
  }
  label.append(select);
  const submit = document.createElement('button');
  submit.type = 'submit';
  submit.textContent = zh ? '提交举报' : 'Send report';
  const status = element('span');
  status.setAttribute('role', 'status');
  form.append(label, submit);
  details.append(element('summary', zh ? '举报' : 'Report'),
    element('p', zh ? '站长收到发言和原因。其他读者看不到你的举报。' : 'The site owner can review the post and reason. Reports are private.'), form, status);
  form.addEventListener('submit', async event => {
    event.preventDefault();
    submit.disabled = true;
    try {
      await api('entry/report', {id: entry.id, revision: entry.revision, reason: select.value});
      entry.reported = true;
      details.querySelector('summary')!.textContent = zh ? '已提交举报' : 'Report submitted';
      form.remove();
      status.textContent = zh ? '已通知站长，感谢反馈。' : 'Report sent to the site owner. Thank you.';
    } catch (error) {
      status.textContent = errorText(error, text);
      submit.disabled = false;
    }
  });
  return details;
}

export function reviewReport(entry: Entry, zh: boolean, text: Copy, reload: () => Promise<void>) {
  const labels = (entry.reasons || '').split(',').map(id => reasons[id as keyof typeof reasons]?.[zh ? 0 : 1]);
  const row = element('div', undefined, 'reported-reasons');
  const changed = entry.first_revision !== entry.revision;
  const label = (zh ? '举报原因 · ' : 'Reported for ') + labels.join(' / ');
  row.append(element('strong', label));
  if (changed) row.append(element('p', zh ? '收到举报后，发言有过修改。' : 'This post has been edited since the report.'));
  const resolve = document.createElement('button');
  resolve.type = 'button';
  resolve.textContent = zh ? '保留发言，结束处理' : 'Keep post and close reports';
  const feedback = element('span');
  feedback.setAttribute('role', 'status');
  resolve.addEventListener('click', async () => {
    resolve.disabled = true;
    try {
      await api('entry/resolve', {id:entry.id, revision:entry.revision, through:entry.through});
      await reload();
    } catch (error) {
      resolve.disabled = false;
      feedback.textContent = errorText(error, text);
    }
  });
  row.append(resolve, feedback);
  return row;
}
