/** Language-specific data. Runners load locally on demand. */
export type Field = {
  key:string
  label:string
  type:'text'|'textarea'|'select'|'number'|'file'|'checkbox'|'date'|'datetime-local'|'time'|'color'|'range'|'url'
  value?:string|number|boolean
  options?:[string,string][]
  placeholder?:string
  help?:string
  optional?:boolean
  min?:number
  max?:number
  step?:number|string
  accept?:string
  multiple?:boolean
  rows?:number
  maxLength?:number
  wide?:boolean
}
export type Values = Record<string,any>
export type Result = {
  text?:string
  name?:string
  summary?:string
  table?:{headers:string[],rows:(string|number)[][]}
  files?:{name:string,blob:Blob}[]
  colors?:string[]
  preview?:{kind:"gradient";angle:number;colors:string[]} | {kind:"shadow";x:number;y:number;blur:number;spread:number;alpha:number;color:string;inset:boolean} | {kind:"contrast";fg:string;bg:string}
}
export type Tool = {
  id:string
  category:'files'|'dev'|'text'|'convert'|'time'|'media'|'life'|'math'|'office'
  icon:string
  title:string
  description:string
  keywords:string
  action:string
  note?:string
  fields:Field[]
  sample:Values|(()=>Values|Promise<Values>)
  run:(input:Values)=>Result|Promise<Result>
}
