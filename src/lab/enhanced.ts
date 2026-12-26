import { basicSetup } from 'codemirror';
import { EditorState, Prec } from '@codemirror/state';
import { EditorView, keymap } from '@codemirror/view';
import { javascript, scopeCompletionSource } from '@codemirror/lang-javascript';
import { startCompletion, acceptCompletion } from '@codemirror/autocomplete';

export function enhance(parent: HTMLElement, label: string, onEdit: () => void) {
  const editor = new EditorView({parent});
  function load(source: string, typescript: boolean, anchor = 0, head = anchor) {
    const js = javascript({typescript});
    editor.setState(EditorState.create({
      doc:source, selection:{anchor, head},
      extensions:[
        basicSetup, js,
        js.language.data.of({autocomplete:scopeCompletionSource({
          Math, JSON, Array, Number, String, Object, Set, Map, Date, RegExp, Boolean, parseFloat, parseInt,
          console: Object.assign(Object.create(null), {log:console.log, warn:console.warn, error:console.error, info:console.info})
        })}),
        Prec.highest(keymap.of([{key:'Tab',run:acceptCompletion}])),
        EditorView.contentAttributes.of({'aria-label': label,autocapitalize:'off',spellcheck:'false'}),
        EditorView.lineWrapping,
        EditorView.updateListener.of(change => { if (change.docChanged) onEdit(); })
      ]
    }));
  }
  return {
    load,
    read: () => editor.state.doc.toString(),
    complete: () => { editor.focus(); startCompletion(editor); }
  };
}
