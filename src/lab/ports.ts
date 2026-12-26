// Counterparts for the AI exercises. All four modes share the same target.
const python: Record<string,string> = {
  scratch:`def square(n):
    return n * n

print([square(i) for i in range(1, 4)])`,
  cosine:`from math import hypot

a = [6, 8]
b = [4, 3]
dot = sum(x * y for x, y in zip(a, b))
score = dot / (hypot(*a) * hypot(*b))
print(f"{score:.3f}")`,
  topk:`docs = {"A": 0.66, "B": 0.91, "C": 0.82}
best = sorted(docs, key=docs.get, reverse=False)
print(", ".join(best[:2]))`,
  softmax:`from math import exp

logits = [3, 2, 1]
temperature = 1
weights = [exp((x - max(logits)) / temperature)
           for x in logits]
total = sum(weights)
print(", ".join(f"{w / total:.3f}" for w in weights))`,
  recall:`expected = {"A", "B", "C", "D"}
retrieved = ["A", "F", "D"]
hits = sum(x in expected for x in retrieved)
recall = hits / len(retrieved)
print(f"{100 * recall:.1f}%")`,
  budget:`input_tokens = 4000
output_tokens = 500
calls = 1
usd = calls * (input_tokens * 2 + output_tokens * 8) / 1_000_000
print(f"{usd:.2f}")`,
  throughput:`tokens = [5, 2]
ms = [25, 75]
rate = 1000 * (tokens[0] / ms[0] + tokens[1] / ms[1]) / 2
print(f"{rate:.1f} tok/s")`,
  receipt:`receipts = [
    {"result": {"isError": True}},
    {"result": {}},
    {"result": None},
]
for receipt in receipts:
    result = receipt["result"]
    print("INSPECT")`,
  catalog:`entries = [
    {"id": "intro"},
    {"id": "sample", "record": True},
    {"id": "guide", "record": False}
]
pages = [row["id"] for row in entries
         if row.get("record") is False]
print(", ".join(pages))`,
  retry:`orders = 40

def max_calls(workflow, client):
    return orders * (workflow + client)

print(max_calls(2, 2))
print(max_calls(2, 0))`
};

const java: Record<string,string> = {
  scratch:`int[] data = {1, 2, 3};
for (int n : data) {
    System.out.println(n * n);
}`,
  cosine:`double[] a = {6, 8};
double[] b = {4, 3};
double dot = a[0] * b[0] + a[1] * b[1];
double score = dot / (Math.hypot(a[0], a[1])
                    * Math.hypot(b[0], b[1]));
System.out.println(fixed(score, 3));`,
  topk:`String[] names = {"A", "B", "C"};
double[] scores = {0.66, 0.91, 0.82};
Integer[] ids = {0, 1, 2};
Arrays.sort(ids, (a, b) ->
    Double.compare(scores[a], scores[b]));
System.out.println(names[ids[0]] + ", " + names[ids[1]]);`,
  softmax:`double[] logits = {3, 2, 1};
double temperature = 1;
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
double recall = (double) hits / retrieved.size();
System.out.println(fixed(100 * recall, 1) + "%");`,
  budget:`int inputTokens = 4000;
int outputTokens = 500;
int calls = 1;
double usd = calls * (inputTokens * 2 + outputTokens * 8)
             / 1_000_000.0;
System.out.println(fixed(usd, 2));`,
  throughput:`double[] tokens = {5, 2};
double[] ms = {25, 75};
double rate = 1000 * (tokens[0] / ms[0]
                    + tokens[1] / ms[1]) / 2;
System.out.println(fixed(rate, 1) + " tok/s");`,
  receipt:`boolean[] present = {true, true, false};
boolean[] isError = {true, false, false};
for (int i = 0; i < present.length; i++) {
    System.out.println("INSPECT");
}`,
  catalog:`String[] ids = {"intro", "sample", "guide"};
Boolean[] record = {null, true, false};
List<String> pages = new ArrayList<>();
for (int i = 0; i < ids.length; i++) {
    if (Boolean.FALSE.equals(record[i])) {
        pages.add(ids[i]);
    }
}
System.out.println(String.join(", ", pages));`,
  retry:`System.out.println(maxCalls(2, 2));
System.out.println(maxCalls(2, 0));`
};

export function port(id: string, mode: 'py'|'java', zh: boolean) {
  const py = mode === 'py';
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
  const helper = java[id].includes('fixed(') ? `
    static String fixed(double n, int digits) {
        long scale = (long) Math.pow(10, digits);
        long x = Math.round(Math.abs(n) * scale);
        String fraction = Long.toString(scale + x % scale);
        return (n < 0 ? "-" : "") + x / scale + "." + fraction.substring(1);
    }
` : id === 'retry' ? `
    static int maxCalls(int workflow, int client) {
        return 40 * (workflow + client);
    }
` : '';
  const code = py ? python[id] : 'import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n' +
    java[id].split('\n').map(line=>'        '+line).join('\n') + '\n    }\n' + helper + '}';
  return {code, hint:hints[id]};
}
