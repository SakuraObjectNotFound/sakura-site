---
title: "The missing 21 in a Java Vector API dot product"
description: "Test a vector loop at the lane boundary on JDK 21. A single nonzero pair exposes a missing scalar tail on any supported vector width."
pubDate: "2026-12-20"
firstPublished: "2026-12-20"
tags: ["Engineering","Java","Vector API","SIMD"]
featured: false
draft: false
summaryZh: "用 JDK 21 的孵化模块写一个随机器宽度变化的点积测试，让最后一个元素承担全部得分。"
---

A search service scores two arrays of integer features. Its all-zero test passes. Set the final pair to 3 and 7 and the score stays at zero. On another machine, the same loop returns 21.

[Inside Java reported on 4 December](https://inside.java/2026/12/04/jep548-target-jdk28/) that a thirteenth incubation of the Vector API was targeted for JDK 28. You can explore this boundary with the incubator module already in JDK 21. The example uses the JDK 21 API.

## Let the machine choose the array sizes

Call the number of integer lanes W. The program reads it from `SPECIES_PREFERRED`. As the [VectorSpecies documentation for loopBound](https://docs.oracle.com/en/java/javase/21/docs/api/jdk.incubator.vector/jdk/incubator/vector/VectorSpecies.html) explains, for length W + 1 the last full block ends just before index W. Our only useful pair sits in the remainder.

Save `VectorScore.java` and run `java --add-modules jdk.incubator.vector VectorScore.java`. Expect an incubator module warning at startup.

```java
import jdk.incubator.vector.IntVector;
import jdk.incubator.vector.VectorOperators;

public class VectorScore {
    static int dot(int[] a, int[] b) {
        if (a.length != b.length) throw new IllegalArgumentException();
        var s = IntVector.SPECIES_PREFERRED;
        int stop = s.loopBound(a.length);
        int sum = 0;
        int i = 0;
        for (; i < stop; i += s.length()) {
            var x = IntVector.fromArray(s, a, i);
            var y = IntVector.fromArray(s, b, i);
            sum += x.mul(y).reduceLanes(VectorOperators.ADD);
        }
        for (; i < a.length; i++) sum += a[i] * b[i];
        return sum;
    }

    public static void main(String[] args) {
        int w = IntVector.SPECIES_PREFERRED.length();
        for (int n : new int[]{0, w - 1, w, w + 1, 2 * w + 1}) {
            int[] x = new int[n], y = new int[n];
            if (n > 0) { x[n - 1] = 3; y[n - 1] = 7; }
            int value = dot(x, y);
            if (value != (n == 0 ? 0 : 21)) throw new AssertionError(n);
            System.out.println(n + " -> " + value);
        }
    }
}
```

To compute a dot product, the program multiplies each pair of matching entries and adds the products. With W equal to 8, the array lengths on the left are 0, 7, 8, 9 and 17. On the right, the empty arrays score zero and every other case scores `3 × 7 = 21`. The line `9 -> 21` tells us that the program reached the pair at index 8 after processing eight pairs of zeroes.

## Remove the last loop deliberately

Comment out the second `for` in `dot`. With W equal to 8, you get `0 -> 0` followed by `AssertionError: 7`. The 7 is the failing array length. Seven pairs fall short of one block, so the first loop never runs and the score stays at zero. The check comes before the print statement. You will never see `7 -> 0`. Try W first and W + 1 next to see a full block pass and one extra pair break the test.

Restore the loop. Only when `n == w + 1`, set the first pair to 2 and 5, keeping 3 and 7 at the end. Update the expected score for that case from 21 to `10 + 21 = 31` as well. A result of 21 now suggests the tail may have overwritten the 10 from the first block.

## Reflection

I like putting 3 and 7 at the very end with zeroes everywhere else. If the only contribution of 21 goes missing, I know which loop boundary to inspect. Overflow in real products and sums needs its own check, and speed needs a separate benchmark.

## A question to consider

Try using a mask for the last vector. Each array has W elements, but only the first W − 1 count, and those are all zero. Put 3 and 7 in the spare slot of the respective arrays. What dot product do you expect? If you get 21, which bit of the mask would you check first?
