// Share titles, keywords and stable bookmark IDs between the toolbox and discovery.
export const workbenches = [
  {
    id:'pdf', article:'ai-visual-document-evidence', short:['PDF 处理','PDF'], categories:'files', group:['文档','Documents'],
    title:['PDF 合并、拆分与旋转','Merge, split and rotate PDFs'],
    description:['按页码提取内容，调整文件顺序和方向，合并成一份或分段下载。','Pick page ranges, reorder files and rotate pages. Download one PDF or separate sections.'],
    keywords:'PDF 文档 合并 拆分 分割 旋转 提取 页码 merge combine split extract rotate pages document',
    symbol:'M6 3h9l4 4v14H6z M14 3v5h5 M9 12h7 M9 16h4',
  },
  {
    id:'diff', article:'ai-field-presence-audit', short:['文本对比','Diff'], categories:'files text dev', group:['文本 · 开发','Text · Developer'],
    title:['文本与 JSON 对比','Text and JSON diff'],
    description:['粘贴两版内容或打开文件，逐行查找增删。JSON 模式可以忽略对象键顺序。','Paste two versions or open files to see added and removed lines. Compare JSON independently of object key order.'],
    keywords:'diff compare differences text json changes files 文本 差异 对比 比较 比对 增删 文件 版本',
    symbol:'M3 3h18v18H3z M12 3v18 M5.5 12h4 M14.5 12h4 M16.5 10v4',
  },
  {
    id:'csv', article:'java-text-import', short:['CSV 互转','CSV'], categories:'files convert dev', group:['表格 · 转换','Tables · Conversion'],
    title:['CSV 与 JSON 互转','CSV ↔ JSON converter'],
    description:['在表格和 JSON 对象数组间转换，处理引号、换行和制表符。','Convert tables and JSON object arrays in either direction, including quotes, multiline fields and tabs.'],
    keywords:'csv json tsv excel table spreadsheet separator tab convert array 互转 转换 表格 数组 制表符 分隔符',
    symbol:'M3 4h18v16H3z M3 9h18 M3 14h18 M9 9v11 M15 9v11',
  },
  {
    id:'qr', article:'qr-error-correction', short:['二维码','QR code'], categories:'media convert', group:['图片 · 转换','Images · Conversion'],
    title:['二维码生成','QR code generator'],
    description:['把网址或文字制成二维码，复制图片或下载 PNG 和 SVG。','Turn a link or text into a QR code. Copy the image or download a PNG or SVG.'],
    keywords:'QR QRCode QR code PNG SVG encode generator image 二维码 生成 网址 链接 转图片 扫码',
    symbol:'M3 3h7v7H3z M14 3h7v7h-7z M3 14h7v7H3z M14 14h3v3h4v4h-3 M14 19v2 M21 14h.01 M6.5 6.5h.01 M17.5 6.5h.01 M6.5 17.5h.01',
  },
] as const;
export type Workbench = typeof workbenches[number];
