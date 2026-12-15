import { api, element, errorText, RequestError, refreshAccount } from './account';
import type { Entry } from './entry-actions';
import { sakuraLabels, type SakuraRoute } from './sakura-labels';
import { communityCopy } from './copy';

type Suggestion = SakuraRoute & { available: boolean; busy?: boolean; limited?: boolean; suggestion?: string; excerpt?: boolean };

export function staffAssistant(entry: Entry, lang: 'zh' | 'en', useDraft?: (draft: string) => void) {
  const t = (zh: string, en: string) => lang === 'zh' ? zh : en;
  const panel = document.createElement('details');
  panel.className = 'sakura-staff';
  panel.append(element('summary', t('Sakura · 审核与回复', 'Sakura · Review and reply')));
  const status = element('p');
  status.setAttribute('role', 'status');
  const result = element('div');
  const buttons = (['review', 'reply'] as const).map(mode => {
    const button = document.createElement('button');
    button.type = 'button';
    button.textContent = mode === 'review' ? t('审核建议', 'Review comment') : t('拟写回复', 'Draft reply');
    button.onclick = async () => {
      buttons.forEach(b => b.disabled = true);
      result.replaceChildren();
      status.textContent = t('Sakura 正在阅读评论…', 'Sakura is reading the comment…');
      try {
        const answer = await api<Suggestion>('assistant', { mode, lang, id: entry.id, revision: entry.revision }, 49000);
        if (!panel.isConnected) return;
        if (!answer.available) { panel.remove(); return; }
        if (!answer.suggestion) {
          status.textContent = answer.limited ? t('已达到提问上限，请稍后再试。', 'Request limit reached. Try again later.') : answer.busy ? t('暂时忙碌，请稍后再试。', 'Busy. Try again shortly.')
            : t('无法生成可靠建议，请人工核对。', 'Please check this comment manually.');
          return;
        }
        const route = sakuraLabels(lang === 'zh').describe(answer);
        status.textContent = (route ? route + ' · ' : '') + (answer.excerpt ? t('仅分析了评论首尾。', 'Only the beginning and end were used. ') : '')
          + t('仅供参考，未执行任何操作。', 'For review only. No action taken.');
        if (mode === 'review') {
          result.append(element('p', answer.suggestion));
          return;
        }
        const draft = document.createElement('textarea');
        draft.setAttribute('aria-label', t('回复草稿', 'Reply draft'));
        draft.maxLength = 3000;
        draft.rows = 3;
        draft.value = answer.suggestion;
        const use = document.createElement('button');
        use.type = 'button';
        use.textContent = useDraft ? t('填入回复框', 'Insert draft') : t('复制草稿', 'Copy draft');
        use.onclick = async () => {
          const value = draft.value.trim();
          if (!value || !panel.isConnected) return;
          if (useDraft) { useDraft(value); return; }
          try {
            await navigator.clipboard.writeText(value);
            status.textContent = t('已复制，打开上方原帖后可粘贴回复。', 'Copied. Open the original thread to reply.');
          } catch { draft.select(); }
        };
        result.append(draft, use);
      } catch (error) {
        status.textContent = errorText(error, communityCopy[lang]);
        if (error instanceof RequestError && ['login', 'forbidden'].includes(error.code)) {
          panel.remove();
          void refreshAccount(true);
        }
      } finally {
        buttons.forEach(b => b.disabled = false);
      }
    };
    return button;
  });
  panel.append(element('p', t('仅在点击后分析公开评论，可能使用云端模型。', 'Only submitted public comments are analyzed. Cloud AI may be used.')), ...buttons, status, result);
  return panel;
}
