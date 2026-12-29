import { languageLink, passStudyState, takeStudyState } from './study-switch';

// Only the translated copy of this page can consume its exercise controls.
export function inlineState<T>(name: string, snapshot: () => T) {
  const path = location.pathname.replace(/^\/zh\//, '/');
  const other = location.pathname === path ? '/zh' + path : path;
  const slot = 'inline:' + path + ':' + name;
  document.addEventListener('click', event => {
    if (languageLink(event)?.pathname === other) passStudyState(slot, snapshot());
  });
  return takeStudyState<T>(slot);
}

export function keepRanges(inputs: HTMLInputElement[]) {
  const values = inlineState('ranges', () => inputs.map(input => input.valueAsNumber));
  if (Array.isArray(values) && values.length === inputs.length && inputs.every((input, i) =>
    Number.isInteger(values[i]) && values[i] >= Number(input.min) && values[i] <= Number(input.max)
  )) {
    inputs.forEach((input, i) => input.valueAsNumber = values[i]);
  }
}
