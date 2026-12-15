type Quote = {
  ticket:string; expires:number; model:string; vendor:string; input:number; output:number;
  asOf?:string; maxOutput:number; sources:number;
};
type Reply = {available:boolean; quote?:Quote; error?:string; answer?:string; provider?:string; limited?:boolean};

export function personalSettings(zh:boolean, member:()=>number|undefined, changed:()=>void) {
  const t=(a:string,b:string)=>zh?a:b;
  const panel=document.querySelector<HTMLDetailsElement>('[data-sakura-personal]')!;
  const vendor=panel.querySelector<HTMLSelectElement>('[data-key-vendor]')!;
  const key=panel.querySelector<HTMLInputElement>('[data-key-input]')!;
  const paid=panel.querySelector<HTMLInputElement>('[data-key-paid]')!;
  const model=panel.querySelector<HTMLSelectElement>('[data-key-model]')!;
  const note=panel.querySelector<HTMLElement>('[data-key-note]')!;
  const dialog=document.querySelector<HTMLDialogElement>('[data-key-confirm]')!;
  const endpoint='/api/community/assistant?personal=';
  let revision=0;
  const personal=()=>vendor.value!=='site';
  const media=(site:boolean)=>personal() ? vendor.value==='silicon' && !paid.checked : site;
  const name=()=>vendor.value==='silicon' ? t('硅基流动','SiliconFlow') : 'DeepSeek';
  function display() {
    panel.querySelector<HTMLElement>('[data-key-options]')!.hidden=!personal();
    panel.querySelector<HTMLElement>('[data-key-model-row]')!.hidden=!paid.checked;
    panel.querySelector<HTMLElement>('[data-key-free]')!.hidden=vendor.value!=='silicon';
    panel.querySelector<HTMLElement>('[data-key-paid-only]')!.hidden=vendor.value!=='deepseek';
    panel.querySelector<HTMLElement>('[data-key-status]')!.textContent=!personal()
      ? t('网站默认','Site default') : name()+' · '+(paid.checked ? t('付费待确认','Paid, pending confirmation') :
        vendor.value==='silicon' ? t('个人免费自动','Personal, free auto') : t('付费已关闭','Paid off'));
  }
  function disablePaid() {
    revision++;
    paid.checked=false;
    model.replaceChildren();
    note.textContent='';
    display();
  }
  function clear() {
    key.value='';
    vendor.value='site';
    panel.open=false;
    disablePaid();
    if (dialog.open) dialog.close();
  }
  function enable(on:boolean) {
    if (!on) clear();
    panel.hidden=!on;
  }
  clear();
  vendor.onchange=()=>{ key.value=''; disablePaid(); changed(); };
  panel.querySelector<HTMLButtonElement>('[data-key-clear]')!.onclick=()=>{ clear(); changed(); };
  key.oninput=()=>{changed();};
  model.onchange=changed;
  paid.onchange=async()=>{
    if (!paid.checked) { disablePaid(); changed(); return; }
    changed();
    const id=++revision;
    display();
    model.disabled=true;
    model.replaceChildren(new Option(t('正在核对模型…','Checking models…'),''));
    note.textContent=t('费用由个人账号承担，发送前会再次确认。','Your account pays. You will confirm before sending.');
    try {
      // Fetch public model names only, without submitting the API key or question.
      const response=await fetch(endpoint+vendor.value,{cache:'no-store',credentials:'same-origin',
        redirect:'error',referrerPolicy:'no-referrer',signal:AbortSignal.timeout(16000)});
      const result=await response.json();
      if (revision!==id) return;
      if (!response.ok || result.member!==member() || !result.models?.length) throw Error();
      model.replaceChildren(new Option(t('请选择付费模型','Select a paid model'),''),
        ...result.models.map((m:string)=>new Option(m,m)));
      model.disabled=false;
    } catch {
      if (revision!==id) return;
      disablePaid();
      changed();
      note.textContent=t('无法核对价格，付费已关闭。','Pricing unavailable. Paid access disabled.');
    }
  };

  function confirmOnce(q:Quote,question:string,signal:AbortSignal):Promise<boolean> {
    const deep=q.vendor==='deepseek';
    dialog.querySelector('strong')!.textContent=name()+' · '+q.model+' · Key …'+key.value.trim().slice(-4);
    const excerpt=dialog.querySelector('blockquote')!;
    excerpt.textContent=question;
    dialog.querySelector<HTMLElement>('[data-key-rate]')!.textContent=
      (q.asOf ? q.asOf+t(' 高峰参考价。',' peak reference. ') : '')+
      t('每百万 tokens，输入（未命中缓存）¥'+q.input+'，输出 ¥'+q.output+'。本次最多输出 '+q.maxOutput+' tokens，随附 '+q.sources+' 条资料。确认两分钟内有效。',
        'Per million tokens, ¥'+q.input+' for uncached input and ¥'+q.output+' for output. Up to '+q.maxOutput+' output tokens, '+q.sources+' sources included. Expires in two minutes.');
    dialog.querySelector('a')!.href=deep ? 'https://api-docs.deepseek.com/zh-cn/quick_start/pricing/' : 'https://www.siliconflow.cn/pricing';
    return new Promise(resolve=>{
      const cancel=()=>dialog.close('cancel');
      const timer=window.setTimeout(cancel,Math.min(120000,Math.max(0,q.expires-Date.now())));
      signal.addEventListener('abort',cancel,{once:true});
      dialog.onclose=()=>{
        window.clearTimeout(timer);
        signal.removeEventListener('abort',cancel);
        dialog.querySelector('strong')!.textContent=excerpt.textContent='';
        resolve(!signal.aborted && dialog.returnValue==='approve' && Date.now()<q.expires);
      };
      dialog.querySelector<HTMLButtonElement>('[data-key-approve]')!.onclick=()=>dialog.close('approve');
      dialog.querySelector<HTMLButtonElement>('[data-key-cancel]')!.onclick=cancel;
      dialog.returnValue='cancel';
      dialog.showModal();
    });
  }

  async function send(payload:{question:string;attachment?:unknown},signal:AbortSignal):Promise<Reply> {
    const deny=(answer:string)=>({available:true,provider:'notice',answer});
    const secret=key.value.trim();
    const selected=vendor.value;
    const id=revision;
    const charge=paid.checked;
    const details={member:member(),vendor:selected,mode:charge?'paid':'free',model:charge ? model.value : undefined};
    if (!/^[A-Za-z0-9_.~-]{12,256}$/.test(secret) || (charge && !details.model) || (!charge && selected!=='silicon')) {
      panel.open=true;
      return deny(t('请检查个人 Key 和模型选择。DeepSeek 需要开启单次付费。','Check your key and model. Direct DeepSeek requires one-time paid access.'));
    }
    async function submit(ticket?:string):Promise<Reply> {
      const response=await fetch(endpoint+selected,{
        method:'POST',credentials:'same-origin',cache:'no-store',redirect:'error',referrerPolicy:'no-referrer',signal,
        headers:{'Content-Type':'application/json',Authorization:'Bearer '+secret,...(payload.attachment?{'X-Sakura-Media':'1'}:{})},
        body:JSON.stringify({...payload,personal:{...details,ticket}}),
      });
      const result=await response.json();
      return response.ok || result.error ? result : {error:'provider',available:false};
    }
    let sent=false;
    try {
      let result=await submit();
      if (result.quote) {
        const q=result.quote;
        if (!charge || q.model!==details.model || q.vendor!==selected || !q.ticket ||
            signal.aborted || revision!==id || !await confirmOnce(q,payload.question,signal))
          return deny(t('已取消或确认过期，未调用付费模型。','Cancelled or expired. No paid call made.'));
        sent=true;
        result=await submit(q.ticket);
      }
      if (result.error || !result.available) {
        const messages:Record<string,string>={
          credential:t('个人 Key 无效或无权访问此模型。','Your key is invalid or lacks access.'),
          prices:t('未能确认可用价格，已停止。','Could not verify pricing. Request stopped.'),
          limited:t('个人账号已达限流，请稍后再试。','Personal account rate limited. Try later.'),
          evidence:t('未找到足够资料，未调用付费模型。','Insufficient sources. No paid call.'),
          text:t('付费模型仅支持文字问答。','Paid models support text questions only.'),
          model:t('此模型的价格或状态已变动，请重新选择。','Model price or availability changed. Choose again.'),
          forbidden:t('账号或权限已变动，请重新打开提问框。','Account or access changed. Reopen the composer.'),
          expired:t('确认已过期或内容发生变化，请重新提问。','Confirmation expired or content changed. Ask again.'),
        };
        return deny(messages[result.error || ''] || t('个人调用失败，未切换到网站账号。','Personal call failed without switching to the site account.')+
          (sent ? t('请先核对厂商账单。',' Check provider billing before retrying.') : ''));
      }
      return result;
    } catch {
      return deny(sent ? t('未收到结果，可能已计费。请先查看个人账单。','No result. Check your provider bill before retrying.') :
        t('个人请求中断，未切换账号。','Personal request interrupted. No account switch.'));
    } finally {
      if (charge && revision===id) disablePaid();
    }
  }
  return {enable,clear,media,personal,send,paid:()=>paid.checked};
}
