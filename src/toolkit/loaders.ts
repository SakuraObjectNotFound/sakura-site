type Module = {tools(zh:boolean):import('./types').Tool[], previewImage?:(files:File[],zh:boolean)=>Promise<{blob:Blob,width:number,height:number}>};
export const loaders: Record<string,()=>Promise<Module>> = {
  developer:()=>import('./developer.mjs'),
  daily:()=>import('./daily.mjs'),
};
