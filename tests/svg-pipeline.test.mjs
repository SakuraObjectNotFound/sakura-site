import test from 'node:test';
import assert from 'node:assert/strict';
import { optimize } from 'svgo';

test('SVG inlining preserves child and attribute selector scope', () => {
  const source = `<svg xmlns="http://www.w3.org/2000/svg">
    <style>g > rect.accent { fill: #ff0000 } g path[data-role="bar"] { stroke: blue }</style>
    <g><rect class="accent" width="12" height="12"/><path data-role="bar" d="M0 0h2"/></g>
    <rect width="10" height="10"/>
  </svg>`;
  const { data } = optimize(source, { plugins: ['inlineStyles'] });
  assert.match(data, /<rect [^>]*style="fill:#ff0000"/);
  assert.match(data, /<path [^>]*style="stroke:blue"/);
  assert.equal(data.match(/style="/g)?.length, 2);
});
