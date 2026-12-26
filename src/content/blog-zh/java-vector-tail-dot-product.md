---
title: "Java 向量点积最后少了 21，漏算的是哪一项？"
description: "用 JDK 21 的孵化模块写一个随机器宽度变化的点积测试，让最后一个元素承担全部得分。"
pubDate: "2026-12-20"
firstPublished: "2026-12-20"
tags: ["技术长文","Java","Vector API","SIMD"]
featured: false
draft: false
---

一个检索程序给两组整数特征打分。用全零数组，测试通过。把最后两个对应位置分别改成 3 和 7，得分还是 0。换一台电脑，同一段代码却算出了 21。

[Inside Java 在 12 月 4 日的消息](https://inside.java/2026/12/04/jep548-target-jdk28/)把 Vector API 第十三轮孵化列为 JDK 28 的目标。自己动手看这个边界，用 JDK 21 自带的孵化模块就够了。下面的代码按 JDK 21 接口编写。

## 数组长度由机器出题

向量一次容纳的整数个数记为 W。程序从 `SPECIES_PREFERRED` 读取本次运行的宽度。按 [VectorSpecies 的 loopBound 说明](https://docs.oracle.com/en/java/javase/21/docs/api/jdk.incubator.vector/jdk/incubator/vector/VectorSpecies.html)，当长度为 W + 1 时，能整组读取的部分到索引 W 之前为止。最后一个数正好落在剩余区间。

把文件存为 `VectorScore.java`，执行 `java --add-modules jdk.incubator.vector VectorScore.java`。启动时会看到孵化模块提示。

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

程序把相同位置的两个数相乘，再把所有乘积加起来，这就是点积。若 W 为 8，输出左边的数组长度依次是 0、7、8、9、17。右边空数组得 0，其余都得 `3 × 7 = 21`。看见 `9 -> 21`，就知道前八对零算完以后，程序还去取了下标 8 上的那一对。

## 故意删掉最后一个循环

暂时注释掉 `dot` 里的第二个 `for`。若 W 为 8，这回只来得及打印 `0 -> 0`，接着就报 `AssertionError: 7`。这个 7 是失败的数组长度。七对数凑不够一组，第一段循环压根没进，结果还是 0。检查写在打印前面，别等着看 `7 -> 0` 了。把顺序改成先试 W、再试 W + 1，还能看见整组通过，多一项就失败。

恢复循环。只在 `n == w + 1` 时，把首对数字设成 2 和 5，末对仍是 3 和 7。这一项的预期值也要从 21 改成 `10 + 21 = 31`。若这次算出 21，就去看看处理尾项时有没有把前面攒下的 10 覆盖掉。

## 读后有感

我喜欢让 3 和 7 排在最后，前面全留零。唯一一笔 21 要是没到账，顺着循环边界找就行。这组样本只管查漏算，真实数据的乘法与累加会不会溢出、向量化究竟快多少，都得另外测。

## 思考

试着用掩码控制最后一组运算。两个数组都长 W，只有前 W − 1 项参与计算，值全是 0。最后一格分别放 3 和 7。点积应该是多少？如果算出 21，你先查掩码的哪一位？
