import { basicSetup } from 'codemirror';
import type { Mode } from './problems';
import { Compartment, EditorState, Prec } from '@codemirror/state';
import { EditorView, keymap } from '@codemirror/view';
import { javascript, scopeCompletionSource } from '@codemirror/lang-javascript';
import { startCompletion, acceptCompletion, completeFromList, completeAnyWord } from '@codemirror/autocomplete';

export function enhance(parent: HTMLElement, label: string, onEdit: () => void) {
  const editor = new EditorView({parent});
  const extension = new Compartment();
  let version = 0;
  let ready = Promise.resolve();
  function load(source: string, mode: Mode, anchor = 0, head = anchor) {
    const current = ++version;
    const js = mode === 'js' || mode === 'ts' ? javascript({typescript:mode==='ts'}) : null;
    editor.setState(EditorState.create({
      doc:source, selection:{anchor, head},
      extensions:[
        basicSetup, extension.of(js ? [js,
        js.language.data.of({autocomplete:scopeCompletionSource({
          Math, JSON, Array, Number, String, Object, Set, Map, Date, RegExp, Boolean, parseFloat, parseInt,
          console: Object.assign(Object.create(null), {log:console.log, warn:console.warn, error:console.error, info:console.info})
        })})] : []),
        Prec.highest(keymap.of([{key:'Tab',run:acceptCompletion}])),
        EditorView.contentAttributes.of({'aria-label': label,autocapitalize:'off',spellcheck:'false'}),
        EditorView.lineWrapping,
        EditorView.updateListener.of(change => { if (change.docChanged) onEdit(); })
      ]
    }));
    // A fresh state shares the scroller with the last exercise.
    if (!anchor && !head) {
      editor.scrollDOM.scrollTo(0,0);
      editor.requestMeasure({
        read:()=>version===current && editor.state.selection.main.head===0,
        write:reset=>{ if (reset) editor.scrollDOM.scrollTo(0,0); }
      });
    }
    ready = (async () => {
      if (js) return;
      const language = mode === 'java' ? (await import('@codemirror/lang-java')).java() :
        (await import('@codemirror/lang-python')).python();
      if (version !== current) return;
      const words = mode === 'java'
        ? 'String System out println print Math Arrays ArrayList Integer HashMap HashSet Deque Map List Set Comparator Collections int double boolean static return public class if else for while'
        : 'print input range len enumerate zip list set dict tuple sorted min max sum def return if else for while import';
      editor.dispatch({ effects: extension.reconfigure([
        language, language.language.data.of({autocomplete:completeAnyWord}),
        language.language.data.of({autocomplete:completeFromList(words.split(' '))})
      ]) });
    })().catch(() => { /* Editing and execution stay available if highlighting fails to load. */ });
  }
  return {
    load,
    read: () => editor.state.doc.toString(),
    complete: async () => { await ready; editor.focus(); startCompletion(editor); }
  };
}
