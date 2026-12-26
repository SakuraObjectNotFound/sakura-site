import test from 'node:test';
import assert from 'node:assert/strict';
import { tools } from '../src/toolkit/writing.mjs';

const en = tools(false);
const zh = tools(true);
async function run(id, values, group = en) {
  const tool = group.find(item => item.id === id);
  const defaults = Object.fromEntries(tool.fields.map(field => [field.key, field.value]));
  return tool.run({ ...defaults, ...values });
}

test('writing tools have unique IDs, bilingual labels and 24 working browser examples', async () => {
  assert.equal(en.length, 12);
  assert.equal(new Set(en.map(item => item.id)).size, 12);
  for (const [i, tool] of en.entries()) {
    assert.equal(tool.id, zh[i].id);
    assert.notEqual(tool.title, zh[i].title);
    const shape = item => item.fields.map(f => [f.key, f.type, f.value, f.options?.map(o => o[0])]);
    assert.deepEqual(shape(tool), shape(zh[i]));
    assert.equal(new Set(tool.fields.map(f => f.key)).size, tool.fields.length);
    for (const item of [tool, zh[i]]) {
      const result = await item.run(item.sample);
      assert.ok(result.name && result.text.trim(), item.id);
      for (const field of item.fields) {
        if (field.type === 'textarea') {
          const tooLarge = { ...item.sample, [field.key]: 'a'.repeat(field.maxLength + 1) };
          await assert.rejects(async () => item.run(tooLarge), item === tool ? /Shorten/ : /缩短/);
        }
      }
    }
  }
});

test('OpenCC changes regional vocabulary only when selected, without sharing a stale converter', async () => {
  for (const [direction, text, expected] of [
    ['cn-twp', '软件，鼠标', '軟體，滑鼠'],
    ['cn-tw', '软件，鼠标', '軟件，鼠標'],
    ['twp-cn', '軟體，滑鼠', '软件，鼠标'],
    ['cn-hk', '汉字', '漢字'], ['hk-cn', '漢字', '汉字'], ['tw-cn', '漢字', '汉字']
  ]) assert.equal((await run('chinese-convert', { direction, text })).text, expected);
  await assert.rejects(run('chinese-convert', { direction:'xx', text:'汉字' }), /option/);
});

test('pinyin keeps word context, line breaks and non-Han text', async () => {
  const text = '重庆银行。OK!\r\n长沙';
  for (const [mode, first] of [
    ['symbol', 'chóng qìng yín háng'], ['num', 'chong2 qing4 yin2 hang2'],
    ['none', 'chong qing yin hang'], ['initials', 'cqyh']
  ]) {
    const output = (await run('pinyin', { text, mode })).text;
    assert.equal(output.split('\n')[0], first + '。OK!');
  }
  await assert.rejects(run('pinyin', { text:'ABC' }, zh), /汉字/);
});

test('spacing keeps indentation, links, code and the other side of a code fence', async () => {
  const text = '  我  用Java读第  2章\tA股\n\x60中A\x60 https://example.org/文A。中文ABC\n~~~java\n示例1\n~~~\n第2章';
  const spaced = '  我  用 Java 读第 2 章\tA 股\n\x60中A\x60 https://example.org/文A。中文 ABC\n~~~java\n示例1\n~~~\n第 2 章';
  assert.equal((await run('cjk-spacing', { text })).text, spaced);
  assert.equal((await run('cjk-spacing', { text:spaced })).text, spaced);
  assert.equal((await run('cjk-spacing', { text:'  中文  A B  中文\n1  章', mode:'join' })).text, '  中文A B中文\n1章');
});

test('redaction covers overlaps without leaking suffixes or interpreting literal terms', async () => {
  const value = await run('redact', {
    text:'a+b@example.org, +86 138-0000-0000, 00000000000000000X, ABABA, a+b*, 123',
    custom:'ABA\nBAB\na+b*'
  });
  assert.equal(value.text, '[REDACTED], [REDACTED], [REDACTED], [REDACTED], [REDACTED], 123');
  assert.match(value.summary, /5 masked/);
  await assert.rejects(run('redact', { text:'a', email:false, phone:false, identity:false }), /Select/);
  await assert.rejects(run('redact', { text:'a'.repeat(50_000), custom:'a'.repeat(90) }), /overlapping/);
});

test('Markdown tables preserve quoted CSV, escape HTML and reject broken rows', async () => {
  const output = await run('markdown-table', {
    text:'\uFEFFID,Title\r\n007,"a,b | c\r\n<x> & [y]"\r\n', delimiter:'comma', align:'center'
  });
  assert.equal(output.text, '| ID | Title |\n| :---: | :---: |\n| 007 | a,b \\| c<br>&lt;x&gt; &amp; \\[y\\] |');
  await assert.rejects(run('markdown-table', { text:'id\titem\n1' }), /Record 1/);
  await assert.rejects(run('markdown-table', { text:'id\titem\n1\t"oops' }), /quotation/);
  await assert.rejects(run('markdown-table', { text:'id\titem\n'+'1\tabc\n'.repeat(1001) }), /1,000/);
});

test('list operations keep the first spelling, ignore blank lines and handle disjoint input', async () => {
  const lists = { left:'B\n a \na\nC\n', right:'A\nb\n\nD', fold:true };
  for (const [operation, expected] of [
    ['union','B\na\nC\nD'], ['left','C'], ['right','D'], ['intersection','B\na'], ['exclusive','C\nD']
  ]) assert.equal((await run('line-sets', { ...lists, operation })).text, expected);
  const none = await run('line-sets', { left:'ab', right:'cd' });
  assert.equal(none.text, '');
  assert.match(none.summary, /Result 0/);
  await assert.rejects(run('line-sets', { left:'abc\n'.repeat(5001), right:'x' }), /5000/);
});

test('batch replacement uses literal terms, including dollars and regex syntax, without cascading', async () => {
  const r = await run('batch-replace', {
    text:'A AA B a+b [.*] {a} x', rules:'A => B\nAA => C\nB => A\na+b => $1\n[.*] => .\n{a} => $&\nx =>'
  });
  assert.equal(r.text, 'B C A $1 . $& ');
  await assert.rejects(run('batch-replace', { text:'a', rules:'a=>x\na=>y' }), /Line 2/);
  await assert.rejects(run('batch-replace', { text:'a'.repeat(90_000), rules:'a=>123456' }), /too large/);
});

test('row templates number only nonblank records and never expand inserted placeholders', async () => {
  const r = await run('line-template', {
    text:'Jane\t{n}\n\nSam\t$1', template:'{n} {2}:{1} [{line}]', pad:3, start:0
  });
  assert.equal(r.text, '000 {n}:Jane [Jane\t{n}]\n001 $1:Sam [Sam\t$1]');
  await assert.rejects(run('line-template', { text:'x\ty\nz', template:'{2}' }), /line 2 has no column 2/);
  await assert.rejects(run('line-template', { text:'x', template:'{0}' }), /Include/);
  await assert.rejects(run('line-template', { text:'x'.repeat(99_000), template:'{line}'.repeat(30) }), /too large/);
});

test('frequency computes shares before taking top N and after removing ignored terms', async () => {
  const words = await run('word-frequency', { text:'The Cat and CAT and dog.', ignore:'AND\nthe', limit:1 });
  assert.deepEqual(words.table.rows, [['cat', 2, '66.67%']]);
  const chars = await run('word-frequency', { text:'云山山，云山。ABC', mode:'han' });
  assert.deepEqual(chars.table.rows, [['山', 3, '60.00%'], ['云', 2, '40.00%']]);
  await assert.rejects(run('word-frequency', { text:'abc', mode:'han' }), /No terms/);
});

test('subtitle conversion carries millisecond offsets across minutes and keeps multiline text', async () => {
  const input = '\uFEFFWEBVTT\r\n\r\n00:59.980 --> 01:00.470\r\nLine one\r\nLine two\r\n\r\n01:00.500 --> 01:01.000\r\nEnd';
  const srt = await run('subtitle', { text:input, offset:0.02 });
  assert.equal(srt.text, '1\n00:01:00,000 --> 00:01:00,490\nLine one\nLine two\n\n2\n00:01:00,520 --> 00:01:01,020\nEnd\n');
  const vtt = await run('subtitle', { text:srt.text, format:'vtt', offset:-0.02 });
  assert.equal(vtt.text, 'WEBVTT\n\n00:00:59.980 --> 00:01:00.470\nLine one\nLine two\n\n00:01:00.500 --> 00:01:01.000\nEnd\n');
});

test('subtitle refuses negative times, broken cues, settings, custom IDs and invalid precision', async () => {
  const cue = '00:00:00,000 --> 00:00:00,700\nHello';
  for (const text of [
    'WEBVTT\n\n00:00.000 --> 00:00.500 align:start\nHello',
    'WEBVTT\n\nmy-id\n00:00.000 --> 00:00.500\nHello',
    '00:00:80,000 --> 00:00:90,000\nNo', '00:00:01,000 --> 00:00:00,000\nNo',
    cue + '\n' + cue, cue + '\n\n2\n00:00:01,300 --> 00:00:02,000'
  ]) await assert.rejects(run('subtitle', { text }), /Cue/);
  await assert.rejects(run('subtitle', { text:cue, offset:-0.001 }), /range/);
  await assert.rejects(run('subtitle', { text:cue, offset:0.0001 }), /decimals/);
});

test('split text respects grapheme clusters, punctuation and download limits', async () => {
  const text = '👩🏽‍💻A🇨🇳e\u0301';
  const out = await run('split-text', { text, width:1, mode:'fixed', files:true });
  assert.deepEqual(await Promise.all(out.files.map(f=>f.blob.text())), ['👩🏽‍💻','A','🇨🇳','e\u0301']);
  const natural = await run('split-text', { text:'先读。再写字。', width:4 });
  assert.equal(natural.text, '先读。\n\n再写字。');
  await assert.rejects(run('split-text', { text:'x'.repeat(201), width:1 }), /200/);
  await assert.rejects(run('split-text', { text:'x'.repeat(21), width:1, files:true }), /20/);
});

test('outline skips fenced examples, tracks source line numbers and respects depth', async () => {
  const md = await run('outline', { text:'# A ###\n~~~\n# hidden\n~~~\n## B\n### C\n#NoSpace', depth:2 });
  assert.deepEqual(md.table.rows, [[1,1,'A'],[5,2,'B']]);
  const numbered = await run('outline', { mode:'numbered', text:'第一章 说明\n第一节 简介\n一般段落\n2.3 标题\nChapter 3' });
  assert.deepEqual(numbered.table.rows, [[1,1,'第一章 说明'],[2,2,'第一节 简介'],[4,2,'2.3 标题'],[5,1,'Chapter 3']]);
  await assert.rejects(run('outline', { text:'foo' }), /No matching/);
  await assert.rejects(run('outline', { text:'# Example\n'.repeat(501) }), /500/);
});
