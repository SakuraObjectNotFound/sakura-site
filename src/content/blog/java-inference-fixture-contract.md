---
title: "Test a Java inference adapter with two labels before switching backends"
description: "Use four small outputs to check label order, array length, numerical tolerance and NaN."
pubDate: "2026-12-21"
firstPublished: "2026-12-21"
tags: ["Engineering","Java","Inference","Testing"]
featured: false
draft: false
summaryZh: "构造四份小输出，分别检查标签顺序、数组长度、浮点误差和 NaN。"
---

A team moves inference to different hardware. Both services return `[0.75, 0.25]`. The application starts sending previously accepted items for review. The label list beside the array is a good place to look.

[Transformers Model Integration Contracts](https://huggingface.co/blog/transformers-mic) use small fixtures to protect specific usage paths. [The Trainium catalogue](https://huggingface.co/blog/torch-neuronx-model-support) records tested software combinations and scripts. We can build a tiny acceptance fixture at the boundary consumed by a Java client.

## Make each failure identify itself

Use one fixed ticket. Column one, `keep`, means retain the item. Column two, `review`, sends it for review. The reference scores are 0.75 and 0.25 with an absolute tolerance of 0.001 each. The adapter is the code that hands those columns from the service to the application.

We’ll give it four hand-written responses. You can run this without a model. Follow `check` down to the first problem. If an early check fails, the method never compares the scores.

Save as `FixtureCheck.java` and run `java FixtureCheck.java` with JDK 17.

```java
import java.util.*;

public class FixtureCheck {
    record Output(List<String> labels, double[] scores) {}
    static String check(Output o) {
        if (!o.labels().equals(List.of("keep","review"))) return "labels";
        double[] ref = {0.75, 0.25};
        if (o.scores().length != ref.length) return "shape";
        for (int i=0; i<ref.length; i++) {
            double v = o.scores()[i];
            if (!Double.isFinite(v) || Math.abs(v-ref[i]) > 0.001) return "value";
        }
        return "pass";
    }
    public static void main(String[] args) {
        var labels = List.of("keep","review");
        System.out.println(check(new Output(labels, new double[]{.7501,.2499})));
        System.out.println(check(new Output(List.of("review","keep"), new double[]{.75,.25})));
        System.out.println(check(new Output(labels, new double[]{.75})));
        System.out.println(check(new Output(labels, new double[]{Double.NaN,.25})));
    }
}
```

Both scores in the first response differ by 0.0001, within tolerance, so it prints `pass`. The second keeps the reference numbers in place but swaps the names, giving `labels`. The third has both names but only one score. That count mismatch gives `shape`. The last puts NaN (Not a Number) in the first slot. It clears the first two checks and stops at `value`.

## Take the last condition apart

Remove `!Double.isFinite(v) ||` temporarily. The final line becomes pass. Subtracting from NaN and taking the absolute value still gives NaN. Comparing it with the threshold using greater-than returns false. Restore the finite check to catch it.

For a live service keep the input, model revision, label file revision, device and raw output together. Run the same input on both systems with reviewed reference values. Choose tolerances using repeated measurements and business thresholds. When scores frequently differ by a ten-thousandth, add a case that checks the resulting decision.

[Download the practice files](/downloads/java-ai-practice-20261221.zip) · `FixtureCheck.java`

## Reflection

A score of 0.75 can go from “keep” to “review” with a change of nameplate. Put two identical arrays side by side and I could stare at them till lunch. Could we widen that screenshot by one column and get the labels in?

## A question to consider

The new service returns `review=0.25, keep=0.75`, swapping both names and scores. Under this article’s contract, which check stops the test? Which clause would need to change to let the client reorder the scores by name?
