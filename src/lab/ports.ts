// Counterparts for the AI exercises. All four modes share the same target.
type PickCode = (starter:string, answer:string) => string;
const python = (pick:PickCode): Record<string,string> => ({
  scratch:`def square(n):
    return n * n

print([square(i) for i in range(1, 4)])`,
  cosine:`from math import hypot

a = [6, 8]
b = ${pick('[4, 3]', '[3, 4]')}
dot = sum(x * y for x, y in zip(a, b))
score = dot / (hypot(*a) * hypot(*b))
print(f"{score:.3f}")`,
  topk:`docs = {"A": 0.66, "B": 0.91, "C": 0.82}
best = sorted(docs, key=docs.get, reverse=${pick('False','True')})
print(", ".join(best[:2]))`,
  softmax:`from math import exp

logits = [3, 2, 1]
temperature = ${pick('1','0.5')}
weights = [exp((x - max(logits)) / temperature)
           for x in logits]
total = sum(weights)
print(", ".join(f"{w / total:.3f}" for w in weights))`,
  recall:`expected = {"A", "B", "C", "D"}
retrieved = ["A", "F", "D"]
hits = sum(x in expected for x in retrieved)
recall = hits / len(${pick('retrieved', 'expected')})
print(f"{100 * recall:.1f}%")`,
  'context-fit':`available = 4096 - 512 - 384
example = 160
for size in [2800, 3040, 3041, 3200]:
    excess = ${pick('size', 'size + example')} - available
    print(max(0, excess))`,
  budget:`input_tokens = 4000
output_tokens = 500
calls = ${pick('1','100')}
usd = calls * (input_tokens * 2 + output_tokens * 8) / 1_000_000
print(f"{usd:.2f}")`,
  throughput:`tokens = [5, 2]
ms = [25, 75]
rate = 1000 * ${pick('(tokens[0] / ms[0] + tokens[1] / ms[1]) / 2','sum(tokens) / sum(ms)')}
print(f"{rate:.1f} tok/s")`,
  'token-time':`output = 120
for n in [100, 1000, 2000]:
    a = n / 400${pick('', ' + output / 80')}
    b = n / 1000${pick('', ' + output / 40')}
    print("TIE" if a == b else "A" if a < b else "B")`,
  'unique-hits':`required = {"A", "B"}
ranking = ["X", "A", "A", "B"]
for k in [1, 3, 4]:
    hits = [doc for doc in ranking[:k] if doc in required]
    print(len(${pick('hits', 'set(hits)')}))`,
  'reciprocal-rank':`rankings = [
    ["X", "A", "A"],
    ["A", "Y", "X"],
    ["X", "Y", "Z", "A"],
]
total = 0
for row in rankings:
    top = row[:3]
    score = ${pick('1', '1 / (top.index("A") + 1)')} if "A" in top else 0
    print(f"{score:.3f}")
    total += score
print(f"{total / len(rankings):.3f}")`,
  'rank-fusion':`ranks = [[1, 0], [2, 2], [0, 1]]
for row in ranks:
    score = 0
    for rank in row:
        ${pick('', 'if rank > 0:\n            ')}score += 1 / (60 + rank)
    print(f"{score:.5f}")`,
  'threshold-cost':`scores = [0.8, 0.5, 0.4, 0.1]
actual = [True, False, True, False]
for threshold in [0.5, 0.4]:
    cost = 0
    for score, truth in zip(scores, actual):
        predicted = score ${pick('>', '>=')} threshold
        if predicted != truth:
            cost += 1 if predicted else 4
    print(cost)`,
  'paired-pass':`zh = [1, 1, 0, 1, 0]
en = [1, 1, 1, 0, 0]
both = one = neither = 0
for left, right in zip(zh, en):
    if left == 1 ${pick('or', 'and')} right == 1:
        both += 1
    elif left != right:
        one += 1
    else:
        neither += 1
print(both)
print(one)
print(neither)`,
  'field-check':`rows = [
    {}, {"owner": None}, {"owner": ""}, {"owner": "Lin"}
]
for row in rows:
    if ${pick('row.get("owner") is None','"owner" not in row')}:
        print("MISSING")
    elif row["owner"] is None:
        print("PENDING")
    elif row["owner"] == "":
        print("REVIEW")
    else:
        print("OK")`,
  receipt:`receipts = [
    {"result": {"isError": True}},
    {"result": {}},
    {"result": None},
]
for receipt in receipts:
    result = receipt["result"]
    ${pick('print("INSPECT")','if result is None:\n        print("CHECK")\n    elif result.get("isError") is True:\n        print("TOOL_ERROR")\n    else:\n        print("INSPECT")')}`,
  catalog:`entries = [
    {"id": "intro"},
    {"id": "sample", "record": True},
    {"id": "guide", "record": False}
]
pages = [row["id"] for row in entries
         if row.get("record") ${pick('is False', 'is not True')}]
print(", ".join(pages))`,
  retry:`orders = 40

def max_calls(workflow, client):
    return orders * ${pick('(workflow + client)', '(workflow + 1) * (client + 1)')}

print(max_calls(2, 2))
print(max_calls(2, 0))`
});

const java = (pick:PickCode): Record<string,string> => ({
  scratch:`int[] data = {1, 2, 3};
for (int n : data) {
    System.out.println(n * n);
}`,
  cosine:`double[] a = {6, 8};
double[] b = ${pick('{4, 3}', '{3, 4}')};
double dot = a[0] * b[0] + a[1] * b[1];
double score = dot / (Math.hypot(a[0], a[1])
                    * Math.hypot(b[0], b[1]));
System.out.println(fixed(score, 3));`,
  topk:`String[] names = {"A", "B", "C"};
double[] scores = {0.66, 0.91, 0.82};
Integer[] ids = {0, 1, 2};
Arrays.sort(ids, (a, b) ->
    Double.compare(${pick('scores[a], scores[b]', 'scores[b], scores[a]')}));
System.out.println(names[ids[0]] + ", " + names[ids[1]]);`,
  softmax:`double[] logits = {3, 2, 1};
double temperature = ${pick('1', '0.5')};
double[] weights = new double[3];
double sum = 0;
for (int i = 0; i < 3; i++) {
    weights[i] = Math.exp((logits[i] - 3) / temperature);
    sum += weights[i];
}
for (int i = 0; i < 3; i++) {
    if (i > 0) System.out.print(", ");
    System.out.print(fixed(weights[i] / sum, 3));
}`,
  recall:`List<String> expected = Arrays.asList("A","B","C","D");
List<String> retrieved = Arrays.asList("A","F","D");
int hits = 0;
for (String id : retrieved) {
    if (expected.contains(id)) hits++;
}
double recall = (double) hits / ${pick('retrieved', 'expected')}.size();
System.out.println(fixed(100 * recall, 1) + "%");`,
  'context-fit':`int available = 4096 - 512 - 384;
int example = 160;
for (int size : new int[]{2800, 3040, 3041, 3200}) {
    int excess = ${pick('size', 'size + example')} - available;
    System.out.println(Math.max(0, excess));
}`,
  budget:`int inputTokens = 4000;
int outputTokens = 500;
int calls = ${pick('1', '100')};
double usd = calls * (inputTokens * 2 + outputTokens * 8)
             / 1_000_000.0;
System.out.println(fixed(usd, 2));`,
  throughput:`double[] tokens = {5, 2};
double[] ms = {25, 75};
double rate = 1000 * ${pick('(tokens[0] / ms[0]\n                    + tokens[1] / ms[1]) / 2','(tokens[0] + tokens[1])\n                    / (ms[0] + ms[1])')};
System.out.println(fixed(rate, 1) + " tok/s");`,
  'token-time':`double output = 120;
for (int n : new int[]{100, 1000, 2000}) {
    double a = n / 400.0${pick('', ' + output / 80')};
    double b = n / 1000.0${pick('', ' + output / 40')};
    System.out.println(a == b ? "TIE" : a < b ? "A" : "B");
}`,
  'unique-hits':`List<String> required = Arrays.asList("A", "B");
String[] ranking = {"X", "A", "A", "B"};
for (int k : new int[]{1, 3, 4}) {
    ${pick('List<String> hits = new ArrayList<>();', 'Set<String> hits = new HashSet<>();')}
    for (int i = 0; i < k; i++) {
        if (required.contains(ranking[i])) hits.add(ranking[i]);
    }
    System.out.println(hits.size());
}`,
  'reciprocal-rank':`String[][] rankings = {
    {"X", "A", "A"},
    {"A", "Y", "X"},
    {"X", "Y", "Z", "A"}
};
double sum = 0;
for (String[] row : rankings) {
    double score = 0;
    for (int i = 0; i < Math.min(3, row.length); i++) {
        if ("A".equals(row[i])) {
            score = ${pick('1', '1.0 / (i + 1)')};
            break;
        }
    }
    System.out.println(fixed(score, 3));
    sum += score;
}
System.out.println(fixed(sum / rankings.length, 3));`,
  'rank-fusion':`int[][] ranks = {{1, 0}, {2, 2}, {0, 1}};
for (int[] row : ranks) {
    double score = 0;
    for (int rank : row) {
        ${pick('', 'if (rank > 0) ')}score += 1.0 / (60 + rank);
    }
    System.out.println(fixed(score, 5));
}`,
  'threshold-cost':`double[] scores = {0.8, 0.5, 0.4, 0.1};
boolean[] actual = {true, false, true, false};
for (double threshold : new double[]{0.5, 0.4}) {
    int cost = 0;
    for (int i = 0; i < scores.length; i++) {
        boolean predicted = scores[i] ${pick('>', '>=')} threshold;
        if (predicted != actual[i]) cost += predicted ? 1 : 4;
    }
    System.out.println(cost);
}`,
  'paired-pass':`int[] zh = {1, 1, 0, 1, 0};
int[] en = {1, 1, 1, 0, 0};
int both = 0, one = 0, neither = 0;
for (int i = 0; i < zh.length; i++) {
    if (zh[i] == 1 ${pick('||', '&&')} en[i] == 1) both++;
    else if (zh[i] != en[i]) one++;
    else neither++;
}
System.out.println(both);
System.out.println(one);
System.out.println(neither);`,
  'field-check':`boolean[] present = {false, true, true, true};
String[] owner = {null, null, "", "Lin"};
for (int i = 0; i < present.length; i++) {
    if (${pick('owner[i] == null','!present[i]')}) System.out.println("MISSING");
    else if (owner[i] == null) System.out.println("PENDING");
    else if (owner[i].isEmpty()) System.out.println("REVIEW");
    else System.out.println("OK");
}`,
  receipt:`boolean[] present = {true, true, false};
boolean[] isError = {true, false, false};
for (int i = 0; i < present.length; i++) {
    ${pick('System.out.println("INSPECT");','if (!present[i]) System.out.println("CHECK");\n    else if (isError[i]) System.out.println("TOOL_ERROR");\n    else System.out.println("INSPECT");')}
}`,
  catalog:`String[] ids = {"intro", "sample", "guide"};
Boolean[] record = {null, true, false};
List<String> pages = new ArrayList<>();
for (int i = 0; i < ids.length; i++) {
    if (${pick('Boolean.FALSE', '!Boolean.TRUE')}.equals(record[i])) {
        pages.add(ids[i]);
    }
}
System.out.println(String.join(", ", pages));`,
  retry:`System.out.println(maxCalls(2, 2));
System.out.println(maxCalls(2, 0));`
});

export function port(id: string, mode: 'py'|'java', zh: boolean, reference=false) {
  const py = mode === 'py';
  const pick:PickCode = (starter,answer) => reference ? answer : starter;
  const source = (py ? python : java)(pick)[id];
  const t = (a:string,b:string) => zh ? a : b;
  const hints: Record<string, string> = {
    topk: py ? t('给 sorted 传入 reverse=True，让高分排在前面。','Pass reverse=True to sorted to put high scores first.') :
      t('交换 Double.compare 里两项的顺序。','Swap the two scores passed to Double.compare.'),
    recall:t('分母取标准集合的大小。','Divide by the size of the reference set.') + (py ? ' len(expected)' : ' expected.size()'),
    throughput:t('两轮共交付 7 个词元，合计 100 毫秒。将总交付量除以总用时，再乘以 1000。','The rounds delivered 7 tokens in 100 ms. Divide total tokens by total time in milliseconds, then multiply by 1000.'),
    receipt:py ? t('先用 result is None 判断缺失并返回 CHECK，再用 result.get("isError") 判断 TOOL_ERROR。空字典也有结果。',
      'Use result is None for CHECK, then test result.get("isError") for TOOL_ERROR. An empty dictionary still counts as a result.') :
      t('先用 !present[i] 判断 CHECK，再看 isError[i] 是否应输出 TOOL_ERROR。','Use !present[i] for CHECK, then test isError[i] for TOOL_ERROR.'),
    catalog:py ? t('缺失字段会返回 None。试试 is not True。','The missing flag gives None. Try is not True.') :
      t('比较 Boolean.TRUE.equals(record[i])，保留比较结果为假的行。','Keep the row if Boolean.TRUE.equals(record[i]) returns false.')
  };
  if (py) return {code:source, hint:hints[id]};
  const helper = source.includes('fixed(') ? `
    static String fixed(double n, int digits) {
        long scale = (long) Math.pow(10, digits);
        long x = Math.round(Math.abs(n) * scale);
        String fraction = Long.toString(scale + x % scale);
        return (n < 0 ? "-" : "") + x / scale + "." + fraction.substring(1);
    }
` : id === 'retry' ? `
    static int maxCalls(int workflow, int client) {
        return 40 * ${pick('(workflow + client)', '(workflow + 1) * (client + 1)')};
    }
` : '';
  const code = 'import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n' +
    source.split('\n').map(line=>'        '+line).join('\n') + '\n    }\n' + helper + '}';
  return {code, hint:hints[id]};
}
