import { build } from 'esbuild';

// A self-contained module lets the lab start a worker inside an opaque-origin frame.
// The site fetches static assets. The frame and its worker need no network access.
export function labWorker() {
  const id = 'virtual:lab-worker';
  return {
    name: 'lab-worker',
    resolveId(source) { if (source === id) return '\0' + id; },
    async load(source) {
      if (source !== '\0' + id) return;
      const result = await build({
        entryPoints: ['src/lab/native-worker.ts'], bundle: true, write: false,
        platform: 'browser', target: 'es2022', format: 'esm', minify: true,
        metafile: true, legalComments: 'inline'
      });
      for (const input of Object.keys(result.metafile.inputs)) this.addWatchFile(input);
      return 'export default ' + JSON.stringify(result.outputFiles[0].text);
    }
  };
}
