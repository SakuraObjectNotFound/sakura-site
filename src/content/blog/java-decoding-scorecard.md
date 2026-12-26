---
title: "Shorter generations can fool a decoding benchmark"
description: "Follow candidate scores to the last useful token and compare two timing conventions."
pubDate: "2026-12-22"
updatedDate: "2026-12-26"
firstPublished: "2026-12-22"
tags: ["Java", "AI Engineering"]
draft: false
summaryZh: "从候选概率追到最后一个有效词元，用两条长度不同的输出检验计时方式。"
---
The old setup takes two seconds to deliver 40 tokens. The new one finishes in a second with only 15. Suppose you asked, “Can I return it on the weekend?” If the short answer simply says yes, the value of that saved second depends on the condition that followed in the original.

Label the clocks before comparing rates. From request to final token, the two runs deliver 20 and 15 tokens per second. To measure the pace once text appears, the next exercise fixes the output at 21 tokens and counts the 20 intervals between them. The numerator and the start of the clock have both changed. Give those two figures of 20 separate columns.

Why did the answer get shorter? Keep the prompt and stopping rules fixed. Find the first point where the outputs diverge. Suppose both have written “Yes” and one continues with a period while the other chooses “but”. At that shared prefix, compare the scores of both candidates, the actual choice and the eventual stop reason. A few sentences later, the two models may already be reading different histories.

[Download the Java 17 labs](/downloads/sakura-java-labs-20261215.zip). Open `java-ai-workshop-decode-tps` for timing or `java-ai-workshop-log-proba` for scores. In either directory, run `java Demo.java` and compare the result with `expected.txt`. Each section names its file. The full program supplies the setup for excerpts.

<span id="case-java-ai-workshop-decode-tps"></span>

## Equal decode rates, five extra seconds of waiting

I measure milliseconds from dispatch. Two responses contain twenty-one tokens spaced over one second from first to last. A third returns just one. Which part of the wait disappears from a single speed metric?

```java
for (int[] r : new int[][]{{100,1100,21},{5100,6100,21},{300,300,1}}) {
    int gaps = r[2] - 1;
    String rate = r[1] > r[0] && gaps > 0
        ? Double.toString(1000.0 * gaps / (r[1] - r[0])) : "n/a";
    System.out.println(r[0] + " " + rate + " " + r[1]);
}
```

**Lines 4–6 of the full output**

```text
100 20.0 1100
5100 20.0 6100
300 n/a 300
```

After the first token there are twenty gaps. Counting twenty-one overstates speed by five percent. All five extra seconds in row two precede the first token. Row three has no observable interval, so entering zero would distort the average.

I report time to first output, completion time and the count of usable rate samples. If several tokens arrive together, label timestamps as network chunks or model emissions before comparing intervals.

Complete example · `java-ai-workshop-decode-tps/Demo.java`

<span id="case-java-ai-workshop-log-proba"></span>

## Pooling two perplexities

Ask a model to predict a known passage one token at a time. The lower the probability it assigns to the token that actually comes next, the higher the loss at that step. Average these negative log losses and apply `Math.exp` to get perplexity. We use natural logs here.

One passage has one scored token and perplexity 8. Another has three and perplexity 2. Averaging gives 5, or 3.5 if we weight by length. Why does the program offer a third answer?

```java
import java.util.*;

class Demo {
    public static void main(String[] args) {
        for (String s : new String[]{"0","0.69314718056","1.38629436112"}) {
            System.out.println(String.format(Locale.ROOT,"%.2f",Math.exp(Double.parseDouble(s))));
        }

        double nll = Math.log(8) + 3 * Math.log(2);
        double mean = nll / 4;
        System.out.printf(Locale.ROOT, "%.4f %.4f %.4f%n",
            (8 + 2) / 2.0, (8 + 3 * 2) / 4.0, Math.exp(mean));
        System.out.printf(Locale.ROOT, "%.4f%n", Math.pow(2, mean / Math.log(2)));
    }
}
```

```text
1.00
2.00
4.00
5.0000 3.5000 2.8284
2.8284
```

Read the first three lines as a conversion table. Losses of 0, roughly 0.693 and roughly 1.386 give perplexities of 1, 2 and 4. To combine reports, go backwards. Use `Math.log` to recover each passage’s average loss. Multiply by 1 and 3 respectively, add, divide by 4 and only then apply `exp`. That gives the fourth root of 8 × 2 × 2 × 2, about 2.8284. The final line converts mean loss to bits and uses base 2 to get back to the same result.

I save total loss, scored token count, tokenizer revision and masking policy. Rounded perplexity alone makes precise aggregation difficult and hides whether the two runs scored comparable units.

Complete example · `java-ai-workshop-log-proba/Demo.java`

<span id="case-java-ai-workshop-temperature-gap"></span>

## Same odds, different chance of winning

Candidates A and B score three and one at temperature one. Shift both scores by ten, then introduce C with the same score as A. What change would a display of A versus B odds hide?

```java
for (double[] scores : new double[][]{{3,1}, {13,11}, {13,11,13}}) {
    double sum = 0;
    for (double x : scores) sum += Math.exp(x - scores[0]);
    double odds = Math.exp(scores[0] - scores[1]);
    System.out.printf(Locale.ROOT, "%.3f %.3f%n", odds, 1 / sum);
}
```

**Lines 4–6 of the full output**

```text
7.389 0.881
7.389 0.881
7.389 0.468
```

Work through the last row. Subtract the top score of 13 from each score to get 0, −2 and 0. Apply `Math.exp` to get weights of about 1, 0.1353 and 1. Column one compares A with B alone, a ratio of about 7.389 using unrounded weights. Column two asks for A’s share of the total, about 1 ÷ (1 + 0.1353 + 1) or 0.468. Adding C changes only the second denominator.

The first score is deliberately maximal here. Find the maximum explicitly for arbitrary input. To reproduce the denominator across runs record both temperature and the set of candidates left after filtering.

Complete example · `java-ai-workshop-temperature-gap/Demo.java`

<span id="case-java-ai-workshop-beam-size"></span>

## Twelve expansions for three surviving paths

One of four paths has finished. Three active parents each propose four children. I set completed paths aside and keep the global top three. What happens if each parent gets a guaranteed seat first?

```java
int[][] scores = {{98,97,96,20},{90,70,30,10},{85,80,50,40}};
var all = new java.util.ArrayList<Integer>();
for (var row : scores) {
    for (int x : row) all.add(x);
    System.out.println("local " + row[0]);
}
all.sort(java.util.Comparator.reverseOrder());
System.out.println(all.size() + " " + all.subList(0,3));
```

**Lines 4–7 of the full output**

```text
local 98
local 90
local 85
12 [98, 97, 96]
```

The scores already include parent contributions and each row is sorted. Reserving seats drops 97 and 96. Global ranking keeps them but chooses three siblings. The example exposes a concrete tension between parent diversity and cumulative score.

I trace parent IDs, expansions, completions and winning IDs. For near-identical answers I first locate the step at which diversity vanished, then decide whether to widen the search or change selection.

Complete example · `java-ai-workshop-beam-size/Demo.java`

<span id="case-java-ai-workshop-mask-ignore"></span>

## Should an empty batch vote for zero loss?

Three batches contain two, zero and one valid labels. I use precomputed individual losses of one and three in the first batch and eight in the last. What should the middle batch contribute?

```java
double total = 0;
int count = 0;
for (double[] values : new double[][]{{1,3},{},{8}}) {
    double sum = Arrays.stream(values).sum();
    System.out.println(values.length == 0 ? "empty" : sum / values.length);
    total += sum;
    count += values.length;
}
System.out.println(total / count);
```

**Lines 4–7 of the full output**

```text
2.0
empty
8.0
4.0
```

Averaging the two nonempty batch means gives five. Inserting a zero gives about 3.33. Equal weight per valid label gives twelve divided by three, or four. An empty batch contributes no observations and earns no vote in the denominator.

If the entire window is empty I report missing scored labels and inspect splitting and masking. For weighted examples I accumulate the appropriate sum of weights in the denominator instead.

Complete example · `java-ai-workshop-mask-ignore/Demo.java`

## Sources

- [Transformers · Perplexity](https://huggingface.co/docs/transformers/en/perplexity)
- [Java 17 · Math.exp](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Math.html)
- [Java 17 · JLS 15.17.1](https://docs.oracle.com/javase/specs/jls/se17/html/jls-15.html#jls-15.17.1)
- [PyTorch 2.10 · CrossEntropyLoss](https://docs.pytorch.org/docs/2.10/generated/torch.nn.CrossEntropyLoss.html)
- [Java 17 · Arrays.stream](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/util/Arrays.html)
- [Java 17 · JLS 15.17.2](https://docs.oracle.com/javase/specs/jls/se17/html/jls-15.html#jls-15.17.2)

## Reflection

A stopwatch is remarkably forgiving about unfinished sentences. I’d turn to the ends of the replies and read what came after “but”. If the shorter answer moved the condition to the opening line, I’d give it credit for that.

## A question to consider

Both runs produce 21 tokens with one second between the first and last. The first token arrives after 100 milliseconds in one run and 5,100 in the other. To help someone who wants to start reading early, what would you put beside the rate of 20 tokens per second?
