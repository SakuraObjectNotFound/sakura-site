"""Build the bilingual catalog and per-language snippets. Run from any directory."""
import inspect
import json
from pathlib import Path
from random import Random

import emit
import queries
import stages
from witness import check
from stage_checks import reference

BASE = Path(__file__).resolve().parent
DEST = BASE.parents[1] / 'src/lab'
MATRICES = ('directed', 'dag', 'weighted', 'binary', 'square', 'cost')
STRINGS = ('text', 'brackets')


def read(name, width):
    result = {}
    for line in (BASE / (name + '.txt')).read_text('utf-8').splitlines():
        key, *fields = line.split('|')
        assert key not in result and len(fields) == width and all(fields), line
        result[key] = fields
    return result


def inputs(kind, r, size, trial):
    if kind in STRINGS:
        alphabet = '()' if kind == 'brackets' else ('ab', 'abc', 'azby', 'abac')[trial % 4]
        return ''.join(r.choice(alphabet) for _ in range(size))
    if kind == 'parents':
        return [r.randrange(i) if i else 0 for i in range(size)]
    if kind == 'links':
        route = [0] + r.sample(range(1, size), size - 1) if size else []
        links = [-1] * size
        for i, j in zip(route, route[1:]):
            links[i] = j
        if size:
            links[route[-1]] = r.randrange(-1, size)
            if trial % 3 == 1:
                links[r.randrange(size)] = r.randrange(-1, size)
        return links
    if kind == 'permutation':
        return r.sample(range(size), size)
    if kind in MATRICES:
        result = []
        for i in range(size):
            for j in range(size):
                edge = r.random() < (0.22, 0.45, 0.65)[trial % 3]
                if kind == 'square':
                    x = r.randint(-5, 5)
                elif kind == 'cost':
                    x = r.randint(0, 9)
                elif kind == 'weighted':
                    x = r.randint(1, 12) if i != j and edge else 0
                else:
                    allowed = kind == 'binary' or (i < j if kind == 'dag' else i != j)
                    x = int(edge and allowed)
                result.append(x)
        return result
    if kind == 'runs':
        return [r.randrange(2 + trial % 4) for _ in range(size)]
    if kind in ('nonnegative', 'orders', 'positive'):
        limit = {'nonnegative': 20, 'orders': 9, 'positive': 100}[kind]
        return [r.randint(int(kind == 'positive'), limit) for _ in range(size)]
    scale = (1, 3, 5, 8, 20)[trial % 5]
    return [0 if kind == 'actions' and r.random() < 0.28 else r.randint(-scale, scale)
            for _ in range(size)]


def examples(key, kind, query, prepare):
    r = Random(key)
    param = len(inspect.signature(query).parameters) == 2
    cases = []

    def add(raw, k):
        series = prepare(raw)
        args = [k] if param else []
        answer = query(series, *args)
        assert type(answer) is int and abs(answer) < 2**31
        cases.append(([raw, answer, *args], series))

    add(inputs(kind, r, 0, 0), 1)
    add(inputs(kind, r, 1, 1), 12)
    if kind == 'ints':
        for v in ([0] * 6, [-3, -3, -1, -2, -2], [1, -1, 0, 1, -1, 0],
                  [1, 2, 3, 4, 5], [20, 0, -20, -20, 0, 20]):
            add(v, 2)
    if kind == 'actions':
        add([1, 7, 0, -1, 1, -1, -1, 1], 2)
    for t in range(230):
        size = r.randint(2, 6 if kind in MATRICES else 13)
        add(inputs(kind, r, size, t), 1 + t % (5 if t < 180 else 12))

    # Prefer a compact worked example that actually exercises both steps.
    def score(entry):
        (raw, answer, *params), series = entry
        return (answer not in (0, -1), raw != series, len(set(series)) >= 3,
                1 not in params, 4 <= len(series) <= 8, len(raw) <= 16,
                abs(6 - len(series)) * -1, -len(raw))

    first = max(cases, key=score)
    chosen = [first, cases[0], cases[1]]
    if kind == 'ints':
        chosen.extend(c for c in cases[2:4] if c != first)
    while len(chosen) < 10:
        answers = {c[0][1] for c in chosen}
        parameters = {tuple(c[0][2:]) for c in chosen}
        raw_used = [c[0][0] for c in chosen]
        eligible = [c for c in cases if c[0][0] not in raw_used]
        chosen.append(max(eligible, key=lambda c: (
            c[0][1] not in answers, tuple(c[0][2:]) not in parameters,
            len(c[0][0]) > 10, len(set(c[1])) < len(c[1]))))
    assert len({c[0][1] for c in chosen}) >= 3, key
    return [c[0] for c in chosen], first[1] if '-' in key else []


def save(file, data):
    out = json.dumps(data, ensure_ascii=False, separators=(',', ':'))
    (DEST / (file + '.json')).write_bytes((out + '\n').encode('utf-8'))


def main():
    subjects = read('queries', 9)
    steps = read('stages', 11)
    costs = read('costs', 4)
    inputs_meta = read('inputs', 2)
    titles = read('titles', 2)
    snippets = {}
    records = []

    def exercise(qid, stage='', kind='ints'):
        key = stage + '-' + qid if stage else qid
        fn = getattr(queries, qid)
        prep = getattr(stages, stage) if stage else lambda x: x
        tests, trace = examples(key, kind, fn, prep)
        witnesses = []
        for original, expected, *params in tests:
            series = reference(stage, original) if stage else original
            if series != prep(original):
                raise ValueError((key, original, series, prep(original)))
            actual, proof = check(qid, series, *params)
            if actual != expected:
                raise ValueError((key, original, params, actual, expected))
            witnesses.append(proof)
        name = titles.pop(key) if stage else subjects[qid][3:5]
        records.append([qid, stage, tests, trace, witnesses[0], name])

    for qid, row in subjects.items():
        assert row[2] in costs
        snippets[qid] = emit.versions(getattr(queries, qid), 'solve')
        exercise(qid)
    for sid, row in steps.items():
        choices = row.pop().split()
        kind = row[3]
        assert row[2] in costs and kind in inputs_meta and len(set(choices)) == len(choices) == 8
        snippets[sid] = emit.versions(getattr(stages, sid), 'prepare', kind in STRINGS)
        for query in choices:
            assert query in subjects, query
            exercise(query, sid, kind)

    assert not titles, list(titles)
    save('catalog', dict(queries=subjects, stages=steps, inputs=inputs_meta, costs=costs,
                         matrices=MATRICES, strings=STRINGS, exercises=records))
    save('references', snippets)
    print(f'Built {len(records)} exercises, {sum(len(row[2]) for row in records)} cases.')


if __name__ == '__main__':
    main()
