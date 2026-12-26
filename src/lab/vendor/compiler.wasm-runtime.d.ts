type Diagnostic = {severity:string, type:string, message:string, lineNumber:number, columnNumber:number};
interface Compiler {
  setSdk(data:Int8Array):void;
  setTeaVMClasslib(data:Int8Array):void;
  onDiagnostic(callback:(d:Diagnostic)=>void):void;
  addSourceFile(name:string, source:string):void;
  compile():boolean;
  detectMainClasses():string[];
  generateWebAssembly(options: {
    outputName:string, mainClass:string, strictMode:boolean, asyncEnabled:boolean
  }):Promise<boolean>;
  getWebAssemblyOutputFile(file:string):Int8Array;
}
export function load(data: Uint8Array | Int8Array, options: {
  noAutoImports: true;
  installImports?: (imports: {teavmConsole: Record<string, (code: number) => void>}) => void;
}): Promise<{exports: {createCompiler():Compiler, main(args:string[]):Promise<void>}}>;
