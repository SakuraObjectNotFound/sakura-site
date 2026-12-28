// A draft written by an earlier release may have no revision or incomplete entries.
export function mergeWorksheet(base,entries,latest,choice){
  const merged={...latest?.entries};
  const conflicts=[];
  const reset=!!base&&!latest;
  for(const [key,local] of Object.entries(entries)){
    const previous=base?.entries?.[key]??'';
    const remote=latest?.entries?.[key]??'';
    if((reset&&local!=='')||(!reset&&local!==previous&&remote!==previous&&local!==remote)){
      conflicts.push({key,local,remote});
      merged[key]=choice==='remote'?remote:local;
    }else merged[key]=local!==previous?local:remote;
  }
  return {entries:merged,conflicts,reset};
}
