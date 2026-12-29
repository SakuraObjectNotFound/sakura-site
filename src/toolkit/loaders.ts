type Module = {tools(zh:boolean):import('./types').Tool[], validateImages?:(files:File[],zh:boolean)=>Promise<void>, previewImage?:(files:File[],zh:boolean)=>Promise<{blob:Blob,width:number,height:number}>};
export const loaders: Record<string,()=>Promise<Module>> = {
  media:()=>import('./media.mjs'),
  writing:()=>import('./writing.mjs'),
  developer:()=>import('./developer.mjs'),
  daily:()=>import('./daily.mjs'),
};
